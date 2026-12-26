import { Type, type Schema } from '@google/genai';
import type { IELTSModule } from '../types/ielts.ts';

const optionItemSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    key: { type: Type.STRING, description: 'Option identifier like A, B, C, D or i, ii, iii' },
    text: { type: Type.STRING, description: 'Option text' },
  },
  required: ['key', 'text'],
};

const questionGroupSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    type: {
      type: Type.STRING,
      description:
        'Must be one of: true_false_not_given, yes_no_not_given, multiple_choice_single, matching_headings, matching_information, matching_features, matching_sentence_endings, sentence_completion, summary_completion, note_completion, flow_chart_completion, short_answer',
    },
    title: { type: Type.STRING, description: 'e.g., Questions 1–6' },
    instructions: { type: Type.STRING, description: 'Full IELTS instruction text' },
    wordLimit: {
      type: Type.OBJECT,
      properties: {
        maxWords: { type: Type.INTEGER },
        allowNumbers: { type: Type.BOOLEAN },
        instructionText: { type: Type.STRING },
      },
      required: ['maxWords', 'allowNumbers', 'instructionText'],
    },
    sharedOptions: {
      type: Type.ARRAY,
      items: optionItemSchema,
      description: 'Shared list of headings, people, or sentence endings when applicable',
    },
    structuredTemplate: {
      type: Type.OBJECT,
      description:
        'Required for sentence_completion, summary_completion, note_completion, and flow_chart_completion. Use {{q:N}} placeholders where blanks appear.',
      properties: {
        heading: { type: Type.STRING },
        layout: {
          type: Type.STRING,
          description: 'prose, bullet_notes, or flow_chart',
        },
        blocks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              subheading: { type: Type.STRING },
              lines: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                  description: 'Text line containing {{q:7}} style tokens for blanks',
                },
              },
            },
            required: ['lines'],
          },
        },
      },
      required: ['heading', 'layout', 'blocks'],
    },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.INTEGER },
          prompt: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: optionItemSchema,
            description: 'Per-question choices A, B, C, D for multiple_choice_single',
          },
          acceptedAnswers: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exact answer key(s), e.g., ["TRUE"] or ["vellum", "parchment"]',
          },
          evidenceParagraph: {
            type: Type.STRING,
            description: 'Paragraph label (e.g., A, B, C) where evidence is found',
          },
          explanation: {
            type: Type.STRING,
            description: 'Concise justification referencing the passage evidence',
          },
        },
        required: ['number', 'prompt', 'acceptedAnswers'],
      },
    },
  },
  required: ['type', 'title', 'instructions', 'questions'],
};

const readingSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    variant: { type: Type.STRING, description: 'academic or general' },
    sourceLabel: { type: Type.STRING },
    durationMinutes: { type: Type.INTEGER },
    passages: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          partNumber: { type: Type.INTEGER, description: '1, 2, or 3' },
          title: { type: Type.STRING },
          rubric: { type: Type.STRING },
          paragraphs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING, description: 'Paragraph label A, B, C...' },
                text: { type: Type.STRING },
              },
              required: ['label', 'text'],
            },
          },
          questionGroups: {
            type: Type.ARRAY,
            items: questionGroupSchema,
          },
        },
        required: ['partNumber', 'title', 'rubric', 'paragraphs', 'questionGroups'],
      },
    },
  },
  required: ['title', 'variant', 'durationMinutes', 'passages'],
};

const listeningSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    variant: { type: Type.STRING, description: 'academic or general' },
    sourceLabel: { type: Type.STRING },
    durationMinutes: { type: Type.INTEGER },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          partNumber: { type: Type.INTEGER, description: '1, 2, 3, or 4' },
          title: { type: Type.STRING },
          contextDescription: { type: Type.STRING },
          transcript: { type: Type.STRING },
          questionGroups: {
            type: Type.ARRAY,
            items: questionGroupSchema,
          },
        },
        required: ['partNumber', 'title', 'contextDescription', 'questionGroups'],
      },
    },
  },
  required: ['title', 'variant', 'durationMinutes', 'sections'],
};

const writingSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    variant: { type: Type.STRING, description: 'academic or general' },
    sourceLabel: { type: Type.STRING },
    durationMinutes: { type: Type.INTEGER },
    tasks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          taskNumber: { type: Type.INTEGER, description: '1 or 2' },
          recommendedMinutes: { type: Type.INTEGER },
          minimumWords: { type: Type.INTEGER },
          prompt: { type: Type.STRING },
          visualStimulusCaption: { type: Type.STRING },
          sampleResponse: { type: Type.STRING },
          bandDescriptors: { type: Type.STRING },
        },
        required: ['taskNumber', 'recommendedMinutes', 'minimumWords', 'prompt'],
      },
    },
  },
  required: ['title', 'variant', 'durationMinutes', 'tasks'],
};

const speakingQuestionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING },
    text: { type: Type.STRING },
    sampleAnswer: { type: Type.STRING },
    sampleAnswerSource: {
      type: Type.STRING,
      description: 'Use "pdf_v3" if copied from a provided model PDF, otherwise "ai_band9".',
    },
  },
  required: ['text'],
};

const speakingSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    variant: { type: Type.STRING, description: 'academic or general' },
    sourceLabel: { type: Type.STRING },
    durationMinutes: { type: Type.INTEGER },
    rubricNotes: { type: Type.STRING },
    part1: {
      type: Type.OBJECT,
      properties: {
        topic: { type: Type.STRING },
        questions: { type: Type.ARRAY, items: speakingQuestionSchema },
      },
      required: ['topic', 'questions'],
    },
    part2: {
      type: Type.OBJECT,
      properties: {
        cueCardTitle: { type: Type.STRING },
        prompts: { type: Type.ARRAY, items: { type: Type.STRING } },
        closingInstruction: { type: Type.STRING },
        prepSeconds: { type: Type.INTEGER },
        speakSeconds: { type: Type.INTEGER },
        sampleResponse: { type: Type.STRING },
        sampleAnswerSource: { type: Type.STRING },
      },
      required: ['cueCardTitle', 'prompts', 'closingInstruction', 'prepSeconds', 'speakSeconds'],
    },
    part3: {
      type: Type.OBJECT,
      properties: {
        topic: { type: Type.STRING },
        questions: { type: Type.ARRAY, items: speakingQuestionSchema },
      },
      required: ['topic', 'questions'],
    },
  },
  required: ['title', 'variant', 'durationMinutes', 'part1', 'part2', 'part3'],
};

export function getSchemaForModule(module: IELTSModule): Schema {
  switch (module) {
    case 'reading':
      return readingSchema;
    case 'listening':
      return listeningSchema;
    case 'writing':
      return writingSchema;
    case 'speaking':
      return speakingSchema;
  }
}

export function getExtractionPromptForModule(module: IELTSModule): string {
  if (module === 'reading') {
    return [
      'Extract the complete IELTS Reading test pack from the provided document/text into the strict JSON schema.',
      'Rules:',
      '1. Preserve every paragraph completely in order, assigning labels A, B, C... if not explicitly labeled.',
      '2. Group questions accurately by section (true_false_not_given, yes_no_not_given, multiple_choice_single, matching_headings, matching_information, matching_features, matching_sentence_endings, sentence_completion, summary_completion, note_completion, flow_chart_completion).',
      '3. For completion questions (sentence, summary, note, flow_chart), populate structuredTemplate.blocks[].lines using {{q:N}} placeholders matching each question number N.',
      '4. Extract every exact answer key (splitting slash variants like "vellum / parchment" into ["vellum", "parchment"]), paragraph evidence reference, and brief explanation.',
      '5. If the document contains multiple passages, extract up to 3 passages (partNumber 1, 2, 3) with continuous or preserved question numbers.',
    ].join('\n');
  }
  if (module === 'listening') {
    return [
      'Extract the complete IELTS Listening test pack from the provided transcript/question sheet into the strict JSON schema.',
      'Organize into sections (partNumber 1–4), include contextDescription, transcript if present, questionGroups with {{q:N}} placeholders for completion questions, and exact acceptedAnswers.',
    ].join('\n');
  }
  if (module === 'writing') {
    return [
      'Extract the IELTS Writing test pack (Task 1 and/or Task 2) from the provided document/text into the strict JSON schema.',
      'Preserve the full task prompts, recommendedMinutes (20 for Task 1, 40 for Task 2), minimumWords (150 / 250), any visual chart/diagram description in visualStimulusCaption, and any sampleResponse or bandDescriptors.',
    ].join('\n');
  }
  return [
    'Extract the IELTS Speaking test pack (Part 1 interview questions, Part 2 cue card with bullet prompts, Part 3 discussion questions) plus any model sample answers and rubricNotes into the strict JSON schema.',
  ].join('\n');
}
