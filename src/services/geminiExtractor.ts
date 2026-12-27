import mammoth from 'mammoth';
import type {
  AnyIELTSTest,
  ExtractionModelOption,
  ExtractionRequestPayload,
} from '../types/ielts';
import { getAdminSessionToken } from '../utils/adminAuth';
import { normalizeExtractedTest } from '../utils/testNormalizer';

export interface ParsedUploadFile {
  fileName: string;
  mimeType: string;
  base64Data?: string;
  textContent?: string;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  const chunks: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    chunks.push(String.fromCharCode(...bytes.subarray(i, i + chunkSize)));
  }
  return btoa(chunks.join(''));
}

export async function readDocumentFile(file: File): Promise<ParsedUploadFile> {
  const lowerName = file.name.toLowerCase();

  if (file.type === 'application/pdf' || lowerName.endsWith('.pdf')) {
    const buf = await file.arrayBuffer();
    return {
      fileName: file.name,
      mimeType: 'application/pdf',
      base64Data: arrayBufferToBase64(buf),
    };
  }

  if (
    lowerName.endsWith('.docx') ||
    file.type ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const buf = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer: buf });
    if (!result.value.trim()) {
      throw new Error(`No readable text was found inside ${file.name}.`);
    }
    return {
      fileName: file.name,
      mimeType: 'text/plain',
      textContent: result.value,
    };
  }

  const text = await file.text();
  if (!text.trim()) {
    throw new Error(`Uploaded file ${file.name} is empty.`);
  }
  return {
    fileName: file.name,
    mimeType: 'text/plain',
    textContent: text,
  };
}

export async function readAudioFileAsUrl(file: File): Promise<string> {
  // Persist smaller audio files (< 3 MB) as data URLs so they survive reloads,
  // and fall back to an object URL for larger recordings.
  if (file.size <= 3 * 1024 * 1024) {
    const buf = await file.arrayBuffer();
    const mime = file.type || 'audio/mpeg';
    return `data:${mime};base64,${arrayBufferToBase64(buf)}`;
  }
  return URL.createObjectURL(file);
}

export async function extractTestWithGemini(
  payload: ExtractionRequestPayload
): Promise<{ test: AnyIELTSTest; modelUsed: ExtractionModelOption }> {
  const token = getAdminSessionToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch('/api/extract-test', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as {
    extracted?: Record<string, unknown>;
    modelUsed?: ExtractionModelOption;
    error?: string;
  };

  if (!response.ok || !data.extracted) {
    throw new Error(
      data.error ||
        `Extraction failed with status ${response.status}. Please check your document or try a fallback model.`
    );
  }

  const normalized = normalizeExtractedTest(data.extracted, payload.module, {
    audioUrl: payload.audioUrl,
    sourceLabel: payload.sourceLabel,
    status: 'draft',
  });

  return {
    test: normalized,
    modelUsed: data.modelUsed ?? payload.model,
  };
}
