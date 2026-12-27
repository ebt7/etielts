import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  STARTER_PROMPTS,
  createCustomDoc,
  loadCustomDocs,
  queryIeltsKnowledge,
  saveCustomDocs,
} from '../lib/ieltsKnowledgeEngine.js';

const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB local safety limit
const INITIAL_GREETING = {
  id: 'welcome-msg',
  role: 'assistant',
  results: [
    {
      id: 'et-welcome',
      title: 'ET AI Study Assistant',
      source: 'ET IELTS Guide',
      accent: 'cyan',
      isCustom: false,
      docId: null,
      content:
        'Ask anything about **ET IELTS** modules (Reading, Listening, Writing, Speaking), **Band 7–9 strategies**, or **Band Score conversion**. Everything runs locally in your browser — **free forever, zero API keys**.\n\nWant to search your own notes? Open the **Docs** tab to paste text or upload `.txt` / `.md` files.',
    },
  ],
  suggestions: [],
};

// Lightweight safe inline markdown renderer (no dangerouslySetInnerHTML)
function renderInlineTokens(text, keyPrefix) {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-[#F4F7FF]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="px-1 py-0.5 rounded bg-[#07070F] border border-[#2A2C44] text-[#3DE1FF] text-[11px] font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`${keyPrefix}-i-${idx}`} className="italic text-[#D8DCED]">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = match.index + token.length;
    idx += 1;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function FormattedMessageText({ text }) {
  const lines = String(text || '').split('\n');
  return (
    <div className="space-y-1.5 text-[12.5px] leading-[1.58] text-[#D7DBEE]">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={`sp-${i}`} className="h-1" />;

        if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
          return (
            <div key={`li-${i}`} className="flex items-start gap-2 pl-0.5">
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3DE1FF]"
                aria-hidden="true"
              />
              <span className="min-w-0">{renderInlineTokens(trimmed.slice(2), `li-${i}`)}</span>
            </div>
          );
        }

        return (
          <p key={`p-${i}`} className="min-w-0">
            {renderInlineTokens(trimmed, `p-${i}`)}
          </p>
        );
      })}
    </div>
  );
}

function sourceAccentClasses(accent, isCustom) {
  if (isCustom || accent === 'green') {
    return 'text-[#4DF0A6] border-[#4DF0A6]/35 bg-[#4DF0A6]/10 hover:bg-[#4DF0A6]/20';
  }
  if (accent === 'purple') {
    return 'text-[#C58CFF] border-[#C58CFF]/35 bg-[#C58CFF]/10 hover:bg-[#C58CFF]/20';
  }
  return 'text-[#3DE1FF] border-[#3DE1FF]/35 bg-[#3DE1FF]/10 hover:bg-[#3DE1FF]/20';
}

function buildCopyText(message) {
  if (message.fallbackText) {
    return message.fallbackText.replace(/\*\*/g, '');
  }
  if (Array.isArray(message.results) && message.results.length > 0) {
    return message.results
      .map((r) => `${r.title} (${r.source})\n${r.content.replace(/\*\*/g, '')}`)
      .join('\n\n');
  }
  return '';
}

// Inline SVG icons (zero external dependencies)
function ChatSparkIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />
      <path d="M12 7v4" />
      <path d="M10 9h4" />
    </svg>
  );
}

function CloseIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function SendIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function CopyIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function TrashIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
    </svg>
  );
}

function UploadIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </svg>
  );
}

function DocIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" x2="16" y1="13" y2="13" />
      <line x1="8" x2="16" y1="17" y2="17" />
    </svg>
  );
}

export function IeltsLocalChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'docs'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Local custom study notes persisted in localStorage
  const [customDocs, setCustomDocs] = useState(() => loadCustomDocs());
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [docError, setDocError] = useState('');
  const [docNotice, setDocNotice] = useState('');
  const [highlightedDocId, setHighlightedDocId] = useState(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const messagesEndRef = useRef(null);
  const latestAssistantRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const typingTimerRef = useRef(null);

  const totalChunks = useMemo(
    () =>
      customDocs.reduce(
        (sum, doc) => sum + (Array.isArray(doc.chunks) ? doc.chunks.length : 1),
        0
      ),
    [customDocs]
  );

  // Clean up pending typing timer on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  // Scroll smoothly so user sees typing indicator or starts reading new replies from the top
  useEffect(() => {
    if (!isOpen || activeTab !== 'chat') return;
    if (isTyping) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      return;
    }
    const lastMsg = messages[messages.length - 1];
    if (lastMsg?.role === 'assistant' && latestAssistantRef.current) {
      latestAssistantRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (lastMsg?.role === 'user') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isTyping, isOpen, activeTab]);

  // Escape closes chat widget & focuses input when opening Chat tab
  useEffect(() => {
    if (!isOpen) return;
    if (activeTab === 'chat') {
      const id = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(id);
    }
  }, [isOpen, activeTab]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Persist custom docs whenever updated
  const updateDocs = (nextDocs) => {
    setCustomDocs(nextDocs);
    saveCustomDocs(nextDocs);
  };

  const sendQuery = (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || isTyping) return;

    setActiveTab('chat');
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
    }

    // Brief simulated typing indicator (300ms) for a natural feel
    typingTimerRef.current = setTimeout(() => {
      const response = queryIeltsKnowledge(text, customDocs);
      const assistantMsg = {
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'assistant',
        matched: response.matched,
        results: response.results || [],
        fallbackText: response.fallbackText || '',
        suggestions: response.suggestions || [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handleClearChat = () => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
    }
    setIsTyping(false);
    setMessages([]);
    setInput('');
  };

  const handleCopyReply = async (msg) => {
    const text = buildCopyText(msg);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(msg.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === msg.id ? null : prev));
      }, 1800);
    } catch {
      // Fallback textarea copy
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedId(msg.id);
        setTimeout(() => {
          setCopiedId((prev) => (prev === msg.id ? null : prev));
        }, 1800);
      } catch {
        // Ignore clipboard failure silently
      }
    }
  };

  const handleSourceBadgeClick = (result) => {
    if (result.isCustom && result.docId) {
      setActiveTab('docs');
      setHighlightedDocId(result.docId);
      setTimeout(() => {
        setHighlightedDocId((prev) => (prev === result.docId ? null : prev));
      }, 2400);
      return;
    }
    if (result.title) {
      sendQuery(result.title);
    }
  };

  const showTempDocNotice = (msg) => {
    setDocNotice(msg);
    setTimeout(() => {
      setDocNotice((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  const handleSavePastedNote = (e) => {
    e.preventDefault();
    setDocError('');
    const content = noteBody.trim();
    if (!content) {
      setDocError('Please paste some study notes before saving.');
      return;
    }
    const title = noteTitle.trim() || `Study Note ${customDocs.length + 1}`;
    const newDoc = createCustomDoc({ title, content });
    updateDocs([newDoc, ...customDocs]);
    setNoteTitle('');
    setNoteBody('');
    setConfirmClearAll(false);
    showTempDocNotice(`Saved "${newDoc.title}" (${newDoc.chunks.length} section${newDoc.chunks.length === 1 ? '' : 's'})`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setDocError('');

    const nameLower = file.name.toLowerCase();
    if (!nameLower.endsWith('.txt') && !nameLower.endsWith('.md')) {
      setDocError('Only .txt and .md files are supported locally.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setDocError('File is too large. Please upload a text file under 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result.trim() : '';
      if (!text) {
        setDocError('That file appears to be empty.');
        return;
      }
      const cleanTitle = file.name.replace(/\.(txt|md)$/i, '').replace(/[_-]+/g, ' ').trim();
      const newDoc = createCustomDoc({
        title: cleanTitle || file.name,
        content: text,
        fileName: file.name,
      });
      updateDocs([newDoc, ...customDocs]);
      setConfirmClearAll(false);
      showTempDocNotice(`Imported "${file.name}" (${newDoc.chunks.length} section${newDoc.chunks.length === 1 ? '' : 's'})`);
    };
    reader.onerror = () => {
      setDocError('Could not read that file. Please try again.');
    };
    reader.readAsText(file);
  };

  const handleDeleteDoc = (docId) => {
    const next = customDocs.filter((d) => d.id !== docId);
    updateDocs(next);
    setConfirmClearAll(false);
  };

  const handleClearAllDocs = () => {
    updateDocs([]);
    setConfirmClearAll(false);
    showTempDocNotice('Cleared all custom study notes.');
  };

  return (
    <>
      <style>{`
        @keyframes etAiPanelIn {
          from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.98); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        @keyframes etAiBounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.45; }
          40% { transform: translateY(-4px); opacity: 1; }
        }
        .et-ai-panel-enter {
          animation: etAiPanelIn 180ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .et-ai-dot-1 { animation: etAiBounce 1.1s infinite ease-in-out 0ms; }
        .et-ai-dot-2 { animation: etAiBounce 1.1s infinite ease-in-out 160ms; }
        .et-ai-dot-3 { animation: etAiBounce 1.1s infinite ease-in-out 320ms; }
        @media (prefers-reduced-motion: reduce) {
          .et-ai-panel-enter, .et-ai-dot-1, .et-ai-dot-2, .et-ai-dot-3 {
            animation: none !important;
          }
        }
      `}</style>

      {/* Floating Bottom-Right Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close ET AI Study Assistant' : 'Open ET AI Study Assistant'}
        aria-expanded={isOpen}
        data-testid="et-ai-launcher"
        className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-[#3DE1FF]/55 bg-[#11121F] px-3.5 py-2.5 text-[#3DE1FF] shadow-[0_0_22px_rgba(61,225,255,0.28)] transition-all duration-150 hover:bg-[#17192B] hover:border-[#3DE1FF] hover:shadow-[0_0_28px_rgba(61,225,255,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3DE1FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070F] ${
          isOpen ? 'hidden sm:inline-flex' : 'inline-flex'
        }`}
      >
        {isOpen ? (
          <CloseIcon className="w-4 h-4 shrink-0" />
        ) : (
          <ChatSparkIcon className="w-4 h-4 shrink-0" />
        )}
        <span className="text-xs font-bold tracking-wide text-[#F4F7FF] whitespace-nowrap">
          ET AI
        </span>
      </button>

      {/* Responsive Chat Panel (Full-screen drawer on mobile, 380px floating panel on desktop) */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="ET AI Study Assistant"
          data-testid="et-ai-panel"
          className="et-ai-panel-enter fixed inset-0 sm:inset-auto sm:bottom-20 sm:right-5 z-[65] flex flex-col sm:w-[384px] sm:h-[580px] sm:max-h-[calc(100vh-108px)] bg-[#07070F] border-0 sm:border sm:border-[#2A2C44] sm:rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.72),0_0_24px_rgba(61,225,255,0.08)] overflow-hidden text-[#F4F7FF]"
        >
          {/* Header */}
          <header className="shrink-0 bg-[#11121F] border-b border-[#2A2C44] px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 rounded-lg bg-[#07070F] border border-[#3DE1FF]/40 flex items-center justify-center text-[#3DE1FF] shrink-0">
                <ChatSparkIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight text-[#F4F7FF] truncate">
                  ET AI Study Assistant
                </h2>
                <p className="text-[11px] text-[#9BA3C2] leading-tight truncate">
                  Offline · Zero API · Free Forever
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {activeTab === 'chat' && messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  aria-label="Clear chat"
                  title="Clear chat"
                  data-testid="et-ai-clear-chat"
                  className="h-8 px-2 inline-flex items-center gap-1 rounded-lg border border-[#2A2C44] text-[11px] font-medium text-[#A8B0CF] hover:text-[#F4F7FF] hover:border-[#3DE1FF]/50 hover:bg-[#191B2E] transition-colors whitespace-nowrap"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  <span className="hidden min-[360px]:inline">Clear</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat panel"
                data-testid="et-ai-close"
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-transparent text-[#A8B0CF] hover:text-[#F4F7FF] hover:bg-[#191B2E] hover:border-[#2A2C44] transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Segmented Tabs: Chat | Docs */}
          <div className="shrink-0 bg-[#0B0C16] border-b border-[#2A2C44] px-3 py-2 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              data-testid="et-ai-tab-chat"
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'chat'
                  ? 'bg-[#11121F] text-[#3DE1FF] border border-[#3DE1FF]/45'
                  : 'text-[#9BA3C2] border border-transparent hover:text-[#F4F7FF] hover:bg-[#11121F]/60'
              }`}
            >
              Chat
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('docs')}
              data-testid="et-ai-tab-docs"
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                activeTab === 'docs'
                  ? 'bg-[#11121F] text-[#4DF0A6] border border-[#4DF0A6]/45'
                  : 'text-[#9BA3C2] border border-transparent hover:text-[#F4F7FF] hover:bg-[#11121F]/60'
              }`}
            >
              <DocIcon className="w-3.5 h-3.5" />
              <span>Docs</span>
              {customDocs.length > 0 && (
                <span className="text-[10px] font-mono text-[#4DF0A6] tabular-nums">
                  ({customDocs.length})
                </span>
              )}
            </button>
          </div>

          {/* === TAB 1: CHAT === */}
          {activeTab === 'chat' ? (
            <>
              <div className="flex-1 min-h-0 overflow-y-auto px-3.5 py-3.5 space-y-3 cd-scroll">
                {/* Empty State Welcome + Quick Starter Chips */}
                {messages.length === 0 ? (
                  <div className="space-y-4">
                    <div className="rounded-xl bg-[#11121F] border border-[#2A2C44] p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#3DE1FF]">
                          {INITIAL_GREETING.results[0].title}
                        </span>
                        <span className="text-[10px] text-[#9BA3C2]">
                          Local Knowledge Engine
                        </span>
                      </div>
                      <FormattedMessageText text={INITIAL_GREETING.results[0].content} />
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] font-medium text-[#9BA3C2] px-0.5">
                        Quick starter prompts
                      </p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {STARTER_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => sendQuery(prompt)}
                            data-testid={`et-ai-starter-${prompt.slice(0, 12).toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                            className="w-full text-left px-3 py-2.5 rounded-xl bg-[#11121F] border border-[#2A2C44] text-xs font-medium text-[#E5E9FA] hover:border-[#3DE1FF]/60 hover:text-[#3DE1FF] hover:bg-[#151728] transition-colors flex items-center justify-between gap-2"
                          >
                            <span className="truncate">{prompt}</span>
                            <span className="text-[#3DE1FF] text-xs shrink-0" aria-hidden="true">
                              →
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {customDocs.length > 0 && (
                      <p className="text-[11px] text-[#4DF0A6]/90 px-0.5">
                        Searching built-in IELTS guide + {customDocs.length} custom note
                        {customDocs.length === 1 ? '' : 's'} ({totalChunks} section
                        {totalChunks === 1 ? '' : 's'}).
                      </p>
                    )}
                  </div>
                ) : (
                  messages.map((msg, msgIdx) =>
                    msg.role === 'user' ? (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#3DE1FF]/15 border border-[#3DE1FF]/40 px-3.5 py-2 text-[12.5px] leading-relaxed text-[#F4F7FF]">
                          {msg.text}
                        </div>
                      </div>
                    ) : (
                      <div
                        key={msg.id}
                        ref={msgIdx === messages.length - 1 ? latestAssistantRef : null}
                        className="flex justify-start scroll-mt-3"
                      >
                        <div className="w-full max-w-[96%] rounded-2xl rounded-bl-sm bg-[#11121F] border border-[#2A2C44] p-3.5 space-y-3">
                          {msg.results && msg.results.length > 0 ? (
                            <div className="space-y-3">
                              {msg.results.map((item, idx) => (
                                <div
                                  key={`${msg.id}-${item.id}`}
                                  className={idx > 0 ? 'pt-3 border-t border-[#2A2C44]' : ''}
                                >
                                  <div className="flex items-start justify-between gap-2 mb-1.5">
                                    <h3 className="text-[12.5px] font-bold text-[#F4F7FF] leading-snug">
                                      {item.title}
                                    </h3>
                                    <button
                                      type="button"
                                      onClick={() => handleSourceBadgeClick(item)}
                                      title={
                                        item.isCustom
                                          ? `Open "${item.source}" in Docs tab`
                                          : `Ask about ${item.title}`
                                      }
                                      className={`shrink-0 px-2 py-0.5 rounded-md border text-[10px] font-semibold transition-colors whitespace-nowrap max-w-[130px] truncate ${sourceAccentClasses(
                                        item.accent,
                                        item.isCustom
                                      )}`}
                                    >
                                      {item.source}
                                    </button>
                                  </div>
                                  <FormattedMessageText text={item.content} />
                                </div>
                              ))}
                            </div>
                          ) : (
                            <FormattedMessageText text={msg.fallbackText} />
                          )}

                          {/* Related / Fallback clickable topics */}
                          {Array.isArray(msg.suggestions) && msg.suggestions.length > 0 && (
                            <div className="pt-2 border-t border-[#2A2C44]/80 space-y-1.5">
                              <span className="text-[10.5px] font-medium text-[#9BA3C2]">
                                {msg.matched ? 'Related topics' : 'Suggested topics'}
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {msg.suggestions.map((topic) => (
                                  <button
                                    key={`${msg.id}-${topic}`}
                                    type="button"
                                    onClick={() => sendQuery(topic)}
                                    className="px-2.5 py-1 rounded-lg bg-[#07070F] border border-[#2A2C44] text-[11px] text-[#C58CFF] hover:border-[#C58CFF]/60 hover:bg-[#C58CFF]/10 transition-colors whitespace-nowrap"
                                  >
                                    {topic}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Copy button */}
                          <div className="flex items-center justify-end pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleCopyReply(msg)}
                              aria-label="Copy bot reply"
                              data-testid="et-ai-copy-reply"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#2A2C44] bg-[#07070F] text-[10.5px] font-medium text-[#A8B0CF] hover:text-[#3DE1FF] hover:border-[#3DE1FF]/45 transition-colors whitespace-nowrap"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <CheckIcon className="w-3 h-3 text-[#4DF0A6]" />
                                  <span className="text-[#4DF0A6]">Copied</span>
                                </>
                              ) : (
                                <>
                                  <CopyIcon className="w-3 h-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  )
                )}

                {/* Typing Indicator (300ms) */}
                {isTyping && (
                  <div className="flex justify-start" aria-live="polite" aria-label="ET AI is typing">
                    <div className="rounded-2xl rounded-bl-sm bg-[#11121F] border border-[#2A2C44] px-4 py-3 inline-flex items-center gap-1.5">
                      <span className="et-ai-dot-1 h-1.5 w-1.5 rounded-full bg-[#3DE1FF]" />
                      <span className="et-ai-dot-2 h-1.5 w-1.5 rounded-full bg-[#4DF0A6]" />
                      <span className="et-ai-dot-3 h-1.5 w-1.5 rounded-full bg-[#C58CFF]" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Footer */}
              <form
                onSubmit={handleSubmit}
                className="shrink-0 bg-[#11121F] border-t border-[#2A2C44] p-3 flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about IELTS tips, ET IELTS, Band scores..."
                  aria-label="Ask ET AI a question"
                  data-testid="et-ai-input"
                  className="flex-1 min-w-0 rounded-xl bg-[#07070F] border border-[#2A2C44] px-3 py-2 text-xs text-[#F4F7FF] placeholder:text-[#6E7699] outline-none focus:border-[#3DE1FF]/70 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  data-testid="et-ai-send"
                  className="h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-xl bg-[#3DE1FF] text-[#07070F] hover:bg-[#6BE8FF] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <SendIcon className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            /* === TAB 2: LOCAL CUSTOM DOCS === */
            <div className="flex-1 min-h-0 overflow-y-auto px-3.5 py-3.5 space-y-4 cd-scroll">
              <div className="rounded-xl bg-[#11121F] border border-[#2A2C44] p-3.5 space-y-3">
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-[#F4F7FF]">
                    Add Your Own Study Notes
                  </h3>
                  <p className="text-[11px] leading-relaxed text-[#9BA3C2]">
                    Saved privately in <code className="text-[#4DF0A6]">localStorage</code>. Paragraphs are automatically indexed so ET AI answers from both the built-in guide and your notes.
                  </p>
                </div>

                {/* Zero-Package File Upload (.txt / .md) */}
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.md,text/plain,text/markdown"
                    onChange={handleFileUpload}
                    className="sr-only"
                    aria-label="Upload text or markdown study notes file"
                    data-testid="et-ai-file-input"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-2 px-3 rounded-xl border border-dashed border-[#4DF0A6]/45 bg-[#07070F] text-[#4DF0A6] text-xs font-semibold hover:bg-[#4DF0A6]/10 hover:border-[#4DF0A6] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <UploadIcon className="w-3.5 h-3.5" />
                    <span>Upload .txt or .md File</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-[#6E7699]">
                  <span className="flex-1 h-px bg-[#2A2C44]" />
                  <span>or paste text</span>
                  <span className="flex-1 h-px bg-[#2A2C44]" />
                </div>

                {/* Paste Notes Form */}
                <form onSubmit={handleSavePastedNote} className="space-y-2.5">
                  <input
                    type="text"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder="Note title (e.g., Band 9 Essay Checklist)"
                    aria-label="Custom note title"
                    data-testid="et-ai-doc-title"
                    className="w-full rounded-lg bg-[#07070F] border border-[#2A2C44] px-3 py-2 text-xs text-[#F4F7FF] placeholder:text-[#6E7699] outline-none focus:border-[#4DF0A6]/65 transition-colors"
                  />
                  <textarea
                    rows={4}
                    value={noteBody}
                    onChange={(e) => {
                      setNoteBody(e.target.value);
                      if (docError) setDocError('');
                    }}
                    placeholder="Paste vocabulary lists, grammar rules, or personal IELTS tips. Separate paragraphs with blank lines for sharper answers."
                    aria-label="Custom note content"
                    data-testid="et-ai-doc-content"
                    className="w-full rounded-lg bg-[#07070F] border border-[#2A2C44] px-3 py-2 text-xs text-[#F4F7FF] placeholder:text-[#6E7699] outline-none focus:border-[#4DF0A6]/65 transition-colors resize-none leading-relaxed"
                  />

                  {docError && (
                    <p role="alert" className="text-[11px] text-[#FF8A9E]">
                      {docError}
                    </p>
                  )}
                  {docNotice && (
                    <p role="status" className="text-[11px] text-[#4DF0A6]">
                      {docNotice}
                    </p>
                  )}

                  <button
                    type="submit"
                    data-testid="et-ai-save-doc"
                    className="w-full py-2 px-3 rounded-lg bg-[#4DF0A6] text-[#07070F] text-xs font-bold hover:bg-[#6DF5B9] transition-colors"
                  >
                    Save Note to Search Index
                  </button>
                </form>
              </div>

              {/* Saved Custom Notes List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 px-0.5">
                  <span className="text-[11px] font-semibold text-[#C9D0E8]">
                    Saved Notes ({customDocs.length})
                  </span>
                  {customDocs.length > 0 &&
                    (confirmClearAll ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleClearAllDocs}
                          className="text-[11px] font-semibold text-[#FF8A9E] hover:underline"
                        >
                          Confirm clear
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClearAll(false)}
                          className="text-[11px] text-[#9BA3C2] hover:text-[#F4F7FF]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearAll(true)}
                        className="text-[11px] text-[#9BA3C2] hover:text-[#FF8A9E] transition-colors"
                      >
                        Clear all
                      </button>
                    ))}
                </div>

                {customDocs.length === 0 ? (
                  <div className="rounded-xl bg-[#11121F]/60 border border-[#2A2C44] p-4 text-center space-y-1">
                    <p className="text-xs font-medium text-[#A8B0CF]">
                      No custom notes added yet
                    </p>
                    <p className="text-[11px] text-[#6E7699]">
                      Uploaded or pasted notes will appear here and be searchable in Chat.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {customDocs.map((doc) => {
                      const chunkCount = Array.isArray(doc.chunks) ? doc.chunks.length : 1;
                      const isHighlighted = highlightedDocId === doc.id;
                      return (
                        <article
                          key={doc.id}
                          data-testid="et-ai-saved-doc"
                          className={`rounded-xl bg-[#11121F] border p-3 space-y-1.5 transition-colors ${
                            isHighlighted
                              ? 'border-[#4DF0A6] bg-[#142224]'
                              : 'border-[#2A2C44]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold text-[#F4F7FF] truncate">
                                {doc.title}
                              </h4>
                              <p className="text-[10.5px] text-[#9BA3C2] tabular-nums">
                                {doc.fileName ? `${doc.fileName} · ` : ''}
                                {chunkCount} paragraph{chunkCount === 1 ? '' : 's'}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteDoc(doc.id)}
                              aria-label={`Delete note ${doc.title}`}
                              className="h-7 w-7 shrink-0 inline-flex items-center justify-center rounded-lg border border-transparent text-[#9BA3C2] hover:text-[#FF8A9E] hover:bg-[#1C1E33] hover:border-[#2A2C44] transition-colors"
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] leading-relaxed text-[#B9C1DC] line-clamp-2">
                            {doc.content}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
}

export default IeltsLocalChatbot;
