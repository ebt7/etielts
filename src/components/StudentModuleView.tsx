import { useState } from 'react';
import type { ListeningTest, SpeakingTest, WritingTest } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';

interface StudentModuleViewProps {
  test: ListeningTest | WritingTest | SpeakingTest;
  onBackToReading: () => void;
  palette: ThemePalette;
}

export function StudentModuleView({
  test,
  onBackToReading,
  palette,
}: StudentModuleViewProps) {
  const [writingTexts, setWritingTexts] = useState<Record<string, string>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, string>>({});
  const [showModelAnswers, setShowModelAnswers] = useState(false);

  const hasModelNotes =
    (test.module === 'writing' &&
      test.tasks.some((t) => Boolean(t.sampleResponse || t.bandDescriptors))) ||
    (test.module === 'speaking' &&
      Boolean(
        test.part2.sampleResponse ||
          test.rubricNotes ||
          test.part1.questions.some((q) => Boolean(q.sampleAnswer)) ||
          test.part3.questions.some((q) => Boolean(q.sampleAnswer))
      ));

  return (
    <main className={`flex-1 overflow-y-auto cd-scroll px-6 py-6 ${palette.appBg}`}>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className={`border ${palette.border} ${palette.headerBg} p-5 flex flex-wrap items-center justify-between gap-3`}>
          <div>
            <div className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
              IELTS {test.module} Practice Pack
            </div>
            <h1 className="text-xl font-bold mt-1">{test.title}</h1>
            <p className={`text-xs ${palette.textMuted} mt-0.5`}>
              {test.sourceLabel || 'Published Pack'} · {test.durationMinutes} minutes
            </p>
          </div>
          <div className="flex items-center gap-2">
            {hasModelNotes && (
              <button
                type="button"
                onClick={() => setShowModelAnswers((v) => !v)}
                className={`px-3.5 py-1.5 text-xs font-semibold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
              >
                {showModelAnswers
                  ? 'Hide Model Answers & Rubrics'
                  : 'Show Model Answers & Rubrics'}
              </button>
            )}
            <button
              type="button"
              onClick={onBackToReading}
              className={`px-3.5 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              Switch to Reading Test
            </button>
          </div>
        </div>

        {test.module === 'listening' && (
          <div className="space-y-5">
            {test.audioUrl && (
              <div className={`border ${palette.border} ${palette.surfaceBg} p-4 space-y-2`}>
                <div className="text-xs font-bold">Master Listening Audio</div>
                <audio controls src={test.audioUrl} className="w-full" />
              </div>
            )}
            {test.sections.map((sec) => (
              <div key={sec.id} className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-4`}>
                <div>
                  <h2 className="text-base font-bold">
                    Part {sec.partNumber}: {sec.title}
                  </h2>
                  <p className={`text-xs ${palette.textMuted}`}>{sec.contextDescription}</p>
                </div>
                {sec.audioUrl && sec.audioUrl !== test.audioUrl && (
                  <audio controls src={sec.audioUrl} className="w-full" />
                )}
                {sec.questionGroups.map((g) => (
                  <div key={g.id} className={`border ${palette.border} p-4 space-y-3`}>
                    <div className="text-sm font-bold">{g.title}</div>
                    <div className={`text-xs ${palette.textMuted}`}>{g.instructions}</div>
                    {g.questions.map((q) => (
                      <div key={q.number} className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="font-bold min-w-[24px]">{q.number}.</span>
                        <span className="flex-1">{q.prompt}</span>
                        <input
                          type="text"
                          value={listeningAnswers[q.number] ?? ''}
                          onChange={(e) =>
                            setListeningAnswers((prev) => ({
                              ...prev,
                              [q.number]: e.target.value,
                            }))
                          }
                          placeholder="Answer"
                          className={`w-48 px-2.5 py-1 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {test.module === 'writing' && (
          <div className="space-y-5">
            {test.tasks.map((task) => {
              const text = writingTexts[task.id] ?? '';
              const words = text.trim() ? text.trim().split(/\s+/).length : 0;
              return (
                <div key={task.id} className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-3`}>
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold">Task {task.taskNumber}</h2>
                    <span className={`text-xs font-timer ${palette.textMuted}`}>
                      Words: {words} / min {task.minimumWords}
                    </span>
                  </div>
                  <p className="text-sm whitespace-pre-line">{task.prompt}</p>
                  {task.visualStimulusUrl && (
                    <img
                      src={task.visualStimulusUrl}
                      alt={task.visualStimulusCaption || `Writing Task ${task.taskNumber} visual`}
                      referrerPolicy="no-referrer"
                      className="max-h-72 border border-gray-300"
                    />
                  )}
                  <textarea
                    rows={8}
                    value={text}
                    onChange={(e) =>
                      setWritingTexts((prev) => ({ ...prev, [task.id]: e.target.value }))
                    }
                    placeholder={`Write your Task ${task.taskNumber} response here...`}
                    className={`w-full p-3 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                  {showModelAnswers && (task.sampleResponse || task.bandDescriptors) && (
                    <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-2 text-xs`}>
                      {task.sampleResponse && (
                        <div>
                          <div className="font-bold uppercase tracking-wide mb-1">
                            Model Sample Answer
                          </div>
                          <p className="whitespace-pre-line leading-relaxed">
                            {task.sampleResponse}
                          </p>
                        </div>
                      )}
                      {task.bandDescriptors && (
                        <div>
                          <div className="font-bold uppercase tracking-wide mb-1">
                            Band Descriptors / Examiner Notes
                          </div>
                          <p className="whitespace-pre-line">{task.bandDescriptors}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {test.module === 'speaking' && (
          <div className="space-y-5">
            <div className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-2`}>
              <h2 className="text-base font-bold">Part 1: {test.part1.topic}</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                {test.part1.questions.map((q) => (
                  <li key={q.id}>
                    <div>{q.text}</div>
                    {showModelAnswers && q.sampleAnswer && (
                      <div className={`text-xs mt-1 ${palette.textMuted}`}>
                        Sample: {q.sampleAnswer}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-2`}>
              <h2 className="text-base font-bold">Part 2: {test.part2.cueCardTitle}</h2>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {test.part2.prompts.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
              <p className={`text-xs ${palette.textMuted} pt-1`}>
                {test.part2.closingInstruction}
              </p>
              {showModelAnswers && test.part2.sampleResponse && (
                <div className={`border ${palette.border} ${palette.headerBg} p-3 text-xs mt-2`}>
                  <div className="font-bold mb-1">Part 2 Model Response</div>
                  <p className="whitespace-pre-line">{test.part2.sampleResponse}</p>
                </div>
              )}
            </div>
            <div className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-2`}>
              <h2 className="text-base font-bold">Part 3: {test.part3.topic}</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                {test.part3.questions.map((q) => (
                  <li key={q.id}>
                    <div>{q.text}</div>
                    {showModelAnswers && q.sampleAnswer && (
                      <div className={`text-xs mt-1 ${palette.textMuted}`}>
                        Sample: {q.sampleAnswer}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {showModelAnswers && test.rubricNotes && (
              <div className={`border ${palette.border} ${palette.headerBg} p-4 text-xs`}>
                <div className="font-bold uppercase tracking-wide mb-1">
                  Speaking Rubric Notes
                </div>
                <p className="whitespace-pre-line">{test.rubricNotes}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
