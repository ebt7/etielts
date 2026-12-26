import type {
  WritingBarChartData,
  WritingLineGraphData,
  WritingPieChartData,
  WritingTableData,
  WritingTask,
  WritingVisualData,
} from '../../types/ielts';
import type { CoherenceAnalysisResult } from './coherenceAnalyzer';
import { STOP_WORDS, simpleStem, type TextAnalysisResult } from './textAnalyzer';

export type Task2PromptType =
  | 'opinion'
  | 'discussion'
  | 'advantages_disadvantages'
  | 'problem_solution'
  | 'two_part';

export interface VisualExpectations {
  hasStructuredVisual: boolean;
  labels: string[];
  numbers: number[];
  years: string[];
  isPercentChart: boolean;
  isProcessOrMap: boolean;
  processStepLabels: string[];
  mapLandmarks: string[];
}

export interface TaskAnalysisResult {
  taskNumber: 1 | 2;
  minimumWords: number;
  meetsMinimumWords: boolean;
  topicRelevance: number; // [0, 1]
  isOffTopic: boolean;
  hasOverview: boolean;
  hasDataComparison: boolean;
  visualDataMatchCount: number;
  visualLabelMatchCount: number;
  suspiciousDataFigures: string[];
  task2PromptType?: Task2PromptType;
  hasClearPosition?: boolean;
  hasBothSidesOrElements?: boolean;
  hasSupportingExamples: boolean;
  hasDuplicatedParagraphs: boolean;
  hasLetterFormat?: boolean;
  warnings: string[];
  scoreEstimate: number;
}

function collectLabelsAndNumbersFromVisual(
  visual: WritingVisualData,
  labels: Set<string>,
  numbers: Set<number>,
  years: Set<string>,
  processStepLabels: Set<string>,
  mapLandmarks: Set<string>,
  flags: { isPercentChart: boolean; isProcessOrMap: boolean }
): void {
  const pushText = (raw?: string) => {
    if (!raw) return;
    const cleaned = raw.trim();
    if (!cleaned) return;
    labels.add(cleaned);
    for (const y of cleaned.match(/\b(19\d\d|20\d\d)\b/g) ?? []) {
      years.add(y);
    }
    if (cleaned.includes('%') || /percent/i.test(cleaned)) {
      flags.isPercentChart = true;
    }
  };

  const pushNumber = (val: unknown) => {
    if (typeof val === 'number' && Number.isFinite(val)) {
      if (val >= 1900 && val <= 2099 && Number.isInteger(val)) {
        years.add(String(val));
      } else {
        numbers.add(val);
      }
      return;
    }
    if (typeof val === 'string') {
      if (val.includes('%')) flags.isPercentChart = true;
      const nums = val.match(/-?\d+(?:\.\d+)?/g) ?? [];
      for (const n of nums) {
        const parsed = Number(n);
        if (Number.isFinite(parsed)) {
          if (parsed >= 1900 && parsed <= 2099 && Number.isInteger(parsed)) {
            years.add(String(parsed));
          } else {
            numbers.add(parsed);
          }
        }
      }
    }
  };

  switch (visual.kind) {
    case 'bar_chart': {
      const b = visual as WritingBarChartData;
      pushText(b.title);
      pushText(b.subtitle);
      pushText(b.unit);
      b.categories.forEach(pushText);
      b.series.forEach((s) => {
        pushText(s.name);
        s.values.forEach(pushNumber);
      });
      b.panels?.forEach((p) => {
        pushText(p.title);
        pushText(p.unit);
        p.categories.forEach(pushText);
        p.series.forEach((s) => {
          pushText(s.name);
          s.values.forEach(pushNumber);
        });
      });
      break;
    }
    case 'line_graph': {
      const l = visual as WritingLineGraphData;
      pushText(l.title);
      pushText(l.subtitle);
      pushText(l.unit);
      l.xLabels.forEach(pushText);
      l.series.forEach((s) => {
        pushText(s.name);
        s.values.forEach(pushNumber);
      });
      if (l.secondaryAxis) {
        pushText(l.secondaryAxis.unit);
        l.secondaryAxis.series.forEach((s) => {
          pushText(s.name);
          s.values.forEach(pushNumber);
        });
      }
      break;
    }
    case 'table': {
      const t = visual as WritingTableData;
      pushText(t.title);
      for (const block of t.tables) {
        pushText(block.title);
        block.headers.forEach(pushText);
        for (const row of block.rows) {
          row.forEach((cell) => {
            if (typeof cell === 'number') {
              pushNumber(cell);
            } else {
              pushText(String(cell));
              pushNumber(cell);
            }
          });
        }
      }
      break;
    }
    case 'pie_chart': {
      const p = visual as WritingPieChartData;
      flags.isPercentChart = true;
      pushText(p.title);
      for (const chart of p.charts) {
        pushText(chart.title);
        pushText(chart.subtitle);
        for (const slice of chart.slices) {
          pushText(slice.label);
          pushNumber(slice.value);
        }
      }
      break;
    }
    case 'process': {
      flags.isProcessOrMap = true;
      pushText(visual.title);
      pushText(visual.subtitle);
      for (const step of visual.steps) {
        processStepLabels.add(step.label);
        pushText(step.label);
        pushText(step.detail);
      }
      break;
    }
    case 'map': {
      flags.isProcessOrMap = true;
      pushText(visual.title);
      for (const panel of visual.panels) {
        pushText(panel.label);
        pushText(panel.caption);
        panel.landmarks?.forEach((lm) => {
          mapLandmarks.add(lm);
          pushText(lm);
        });
      }
      break;
    }
    case 'mixed': {
      pushText(visual.title);
      for (const item of visual.items) {
        collectLabelsAndNumbersFromVisual(
          item,
          labels,
          numbers,
          years,
          processStepLabels,
          mapLandmarks,
          flags
        );
      }
      break;
    }
  }
}

export function extractVisualExpectations(task: WritingTask): VisualExpectations {
  const labels = new Set<string>();
  const numbers = new Set<number>();
  const years = new Set<string>();
  const processStepLabels = new Set<string>();
  const mapLandmarks = new Set<string>();
  const flags = {
    isPercentChart: /percent|percentage|%/i.test(task.prompt),
    isProcessOrMap:
      task.visualType === 'process' || task.visualType === 'map',
  };

  for (const y of task.prompt.match(/\b(19\d\d|20\d\d)\b/g) ?? []) {
    years.add(y);
  }
  if (task.visualStimulusCaption) {
    for (const y of task.visualStimulusCaption.match(/\b(19\d\d|20\d\d)\b/g) ?? []) {
      years.add(y);
    }
  }

  if (task.visualData) {
    collectLabelsAndNumbersFromVisual(
      task.visualData,
      labels,
      numbers,
      years,
      processStepLabels,
      mapLandmarks,
      flags
    );
  }

  return {
    hasStructuredVisual: Boolean(task.visualData),
    labels: [...labels],
    numbers: [...numbers],
    years: [...years],
    isPercentChart: flags.isPercentChart,
    isProcessOrMap: flags.isProcessOrMap,
    processStepLabels: [...processStepLabels],
    mapLandmarks: [...mapLandmarks],
  };
}

export function detectTask2PromptType(prompt: string): Task2PromptType {
  const lower = prompt.toLowerCase();
  if (
    lower.includes('discuss both') ||
    lower.includes('both these views') ||
    lower.includes('both views')
  ) {
    return 'discussion';
  }
  if (
    lower.includes('advantages and disadvantages') ||
    lower.includes('advantages outweigh') ||
    lower.includes('benefits and drawbacks')
  ) {
    return 'advantages_disadvantages';
  }
  if (
    (lower.includes('causes') || lower.includes('reasons') || lower.includes('problems')) &&
    (lower.includes('solutions') || lower.includes('measures') || lower.includes('solve'))
  ) {
    return 'problem_solution';
  }
  const questionMarks = (prompt.match(/\?/g) ?? []).length;
  if (questionMarks >= 2) {
    return 'two_part';
  }
  return 'opinion';
}

function computeTopicRelevance(
  analysis: TextAnalysisResult,
  promptText: string,
  extraKeywords: string[] = []
): number {
  const instructionNoise = new Set([
    'write', 'essay', 'describe', 'summarise', 'summarize', 'information',
    'selecting', 'reporting', 'main', 'features', 'make', 'comparisons',
    'relevant', 'words', 'least', 'minutes', 'spend', 'about', 'task',
    'give', 'reasons', 'answer', 'include', 'examples', 'knowledge',
    'experience', 'extent', 'agree', 'disagree', 'discuss', 'both', 'views',
    'opinion', 'chart', 'graph', 'table', 'diagram', 'below', 'shows',
  ]);

  const promptSource = `${promptText} ${extraKeywords.join(' ')}`.toLowerCase();
  const promptKeywords = new Set(
    promptSource
      .split(/[^a-z0-9]+/)
      .filter(
        (w) => w.length >= 4 && !STOP_WORDS.has(w) && !instructionNoise.has(w)
      )
      .map(simpleStem)
  );

  if (promptKeywords.size === 0 || analysis.effectiveWordCount === 0) {
    return 1;
  }

  const candidateStems = new Set(
    analysis.tokens
      .filter((t) => t.length >= 4 && !STOP_WORDS.has(t))
      .map(simpleStem)
  );

  let matched = 0;
  for (const kw of promptKeywords) {
    if (candidateStems.has(kw)) matched++;
  }

  // Ratio of prompt topic keywords covered (saturates cleanly at ~45% prompt coverage)
  const coverage = matched / Math.max(3, Math.min(promptKeywords.size, 14));
  return Number(Math.min(1, coverage * 1.45).toFixed(3));
}

function hasDuplicatedParagraphBlocks(analysis: TextAnalysisResult): boolean {
  if (analysis.paragraphs.length < 2) return false;
  const seen = new Set<string>();
  for (const p of analysis.paragraphs) {
    const normalized = p.text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (normalized.split(' ').length >= 12) {
      if (seen.has(normalized)) return true;
      seen.add(normalized);
    }
  }
  return false;
}

export function analyzeWritingTask(
  task: WritingTask,
  analysis: TextAnalysisResult,
  coherence: CoherenceAnalysisResult,
  variant: 'academic' | 'general'
): TaskAnalysisResult {
  const minimumWords = task.minWords ?? task.minimumWords ?? (task.taskNumber === 1 ? 150 : 250);
  const warnings: string[] = [];

  if (analysis.effectiveWordCount === 0) {
    warnings.push(
      analysis.copiedWordCount > 0
        ? `Task ${task.taskNumber} appears to contain only text copied from the prompt (${analysis.copiedWordCount} words). No original response was detected.`
        : `No response was submitted for Task ${task.taskNumber}.`
    );
    return {
      taskNumber: task.taskNumber,
      minimumWords,
      meetsMinimumWords: false,
      topicRelevance: 0,
      isOffTopic: true,
      hasOverview: false,
      hasDataComparison: false,
      visualDataMatchCount: 0,
      visualLabelMatchCount: 0,
      suspiciousDataFigures: [],
      hasSupportingExamples: false,
      hasDuplicatedParagraphs: false,
      warnings,
      scoreEstimate: 1.0,
    };
  }

  const meetsMinimumWords = analysis.rawWordCount >= minimumWords;
  if (analysis.effectiveWordCount < 30) {
    warnings.push(
      `Task ${task.taskNumber} has very limited original text (${analysis.effectiveWordCount} words), which is insufficient for a reliable Band 5.0+ assessment.`
    );
  } else if (!meetsMinimumWords) {
    warnings.push(
      `Task ${task.taskNumber} is below the recommended ${minimumWords}-word minimum (${analysis.rawWordCount} words written).`
    );
  }

  if (analysis.copiedRatio >= 0.35) {
    warnings.push(
      `${analysis.copiedWordCount} words (${Math.round(analysis.copiedRatio * 100)}%) appear copied verbatim from the task prompt and are excluded from your original word count.`
    );
  }

  const hasDuplicatedParagraphs = hasDuplicatedParagraphBlocks(analysis);
  if (hasDuplicatedParagraphs) {
    warnings.push(
      'Repeated paragraph text was detected. Develop distinct points in each body paragraph rather than duplicating text.'
    );
  }

  const lowerFull = analysis.rawText.toLowerCase();
  const hasSupportingExamples =
    /\b(for example|for instance|such as|specifically|in particular|evidence|study|survey|research)\b/.test(
      lowerFull
    );

  // Task 1 Assessment
  if (task.taskNumber === 1) {
    const visualExp = extractVisualExpectations(task);
    const topicRelevance = computeTopicRelevance(
      analysis,
      `${task.prompt} ${task.visualStimulusCaption ?? ''}`,
      visualExp.labels
    );
    const isOffTopic =
      analysis.effectiveWordCount >= 40 &&
      topicRelevance < 0.14 &&
      visualExp.labels.length > 0;

    if (isOffTopic) {
      warnings.push(
        'Your Task 1 response shows very low alignment with the prompt topic and visual data labels.'
      );
    }

    if (variant === 'general' && !visualExp.hasStructuredVisual) {
      const hasGreeting = /\bdear\s+[a-z]+/i.test(analysis.rawText);
      const hasClosing =
        /\b(yours\s+sincerely|yours\s+faithfully|best\s+regards|kind\s+regards|warm\s+regards)\b/i.test(
          analysis.rawText
        );
      let score = 4.6;
      if (hasGreeting && hasClosing) score += 1.0;
      else if (hasGreeting || hasClosing) score += 0.45;
      if (meetsMinimumWords) score += 1.2;
      else score -= Math.min(1.6, ((minimumWords - analysis.rawWordCount) / minimumWords) * 2.2);
      score += topicRelevance * 1.4;
      if (coherence.paragraphCount >= 3) score += 0.5;
      if (isOffTopic) score = Math.min(score, 4.0);
      if (analysis.effectiveWordCount < 30) score = Math.min(score, 2.5);

      return {
        taskNumber: 1,
        minimumWords,
        meetsMinimumWords,
        topicRelevance,
        isOffTopic,
        hasOverview: hasGreeting,
        hasDataComparison: hasClosing,
        visualDataMatchCount: 0,
        visualLabelMatchCount: 0,
        suspiciousDataFigures: [],
        hasSupportingExamples,
        hasDuplicatedParagraphs,
        hasLetterFormat: hasGreeting && hasClosing,
        warnings,
        scoreEstimate: Math.max(1.0, Math.min(9.0, Number(score.toFixed(2)))),
      };
    }

    // Academic Task 1: Overview, Trends/Comparisons, Visual Label & Numeric Accuracy
    const hasOverview =
      /\b(overall|in general|broadly speaking|on the whole|as an overview|it is clear that|noticeably|the main trend|most striking)\b/.test(
        lowerFull
      );

    const hasDataComparison =
      /\b(higher than|lower than|more than|less than|compared to|compared with|whereas|while|in contrast|outnumbered|exceeded|surpassed|doubled|tripled|highest|lowest|peak|peaked|majority|proportion|respectively|rose|increased|declined|dropped|fluctuated|remained stable|first|subsequently|replaced|converted|constructed)\b/.test(
        lowerFull
      );

    // Match chart labels / categories / landmarks / steps
    let visualLabelMatchCount = 0;
    const candidateLower = analysis.rawText.toLowerCase();
    for (const label of visualExp.labels) {
      const labelTokens = label
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
      if (labelTokens.length === 0) continue;
      if (labelTokens.some((tok) => candidateLower.includes(tok))) {
        visualLabelMatchCount++;
      }
    }

    // Match chart numbers & years
    const candidateNums = (
      analysis.rawText.match(/\b\d+(?:\.\d+)?%?/g) ?? []
    ).map((raw) => ({
      raw,
      isPct: raw.endsWith('%'),
      val: Number(raw.replace('%', '')),
    }));

    let visualDataMatchCount = 0;
    const suspiciousDataFigures: string[] = [];

    for (const item of candidateNums) {
      if (!Number.isFinite(item.val)) continue;
      const strVal = String(Math.round(item.val));
      if (visualExp.years.includes(strVal)) {
        visualDataMatchCount++;
        continue;
      }
      if (visualExp.isPercentChart && item.isPct && item.val > 100) {
        suspiciousDataFigures.push(item.raw);
        continue;
      }
      if (visualExp.numbers.length > 0) {
        const matchesVisualNum = visualExp.numbers.some((v) => {
          const tol = Math.max(1.5, Math.abs(v) * 0.08);
          return Math.abs(v - item.val) <= tol;
        });
        if (matchesVisualNum) {
          visualDataMatchCount++;
        } else if (item.val > 5 && suspiciousDataFigures.length < 4) {
          suspiciousDataFigures.push(item.raw);
        }
      } else if (item.val > 0) {
        visualDataMatchCount++;
      }
    }

    if (!hasOverview && analysis.effectiveWordCount >= 60) {
      warnings.push(
        'No clear "Overall" trend overview was detected in Task 1. An explicit overview paragraph is essential for Band 6.0+ in Task Achievement.'
      );
    }

    if (
      visualExp.hasStructuredVisual &&
      !visualExp.isProcessOrMap &&
      visualExp.numbers.length > 0 &&
      visualDataMatchCount === 0 &&
      analysis.effectiveWordCount >= 70
    ) {
      warnings.push(
        'Few or no figures/years matching the Task 1 chart were cited. Include specific key figures to support your comparisons.'
      );
    }

    let score = 4.2;
    if (hasOverview) score += 1.25;
    if (hasDataComparison) score += 0.9;
    score += topicRelevance * 1.1;

    if (visualExp.hasStructuredVisual) {
      if (visualExp.isProcessOrMap) {
        const seqSpatialMatches = (
          lowerFull.match(
            /\b(stage|step|firstly|initially|next|then|subsequently|finally|north|south|east|west|replaced|constructed|converted|expanded|demolished|located)\b/g
          ) ?? []
        ).length;
        score += Math.min(1.1, seqSpatialMatches * 0.2);
        score += Math.min(0.8, visualLabelMatchCount * 0.2);
      } else {
        score += Math.min(0.85, visualLabelMatchCount * 0.2);
        score += Math.min(0.85, visualDataMatchCount * 0.18);
        if (suspiciousDataFigures.length >= 3 && visualDataMatchCount === 0) {
          score -= 0.7;
        }
      }
    } else {
      score += Math.min(0.9, visualDataMatchCount * 0.18);
    }

    // Length factor: never reward huge filler, only check minimum sufficiency
    if (meetsMinimumWords) {
      score += 0.55;
    } else {
      const shortfall = (minimumWords - analysis.rawWordCount) / minimumWords;
      score -= Math.min(2.0, shortfall * 2.4);
    }

    if (!hasOverview) score = Math.min(score, 5.5);
    if (isOffTopic) score = Math.min(score, 4.0);
    if (hasDuplicatedParagraphs) score -= 0.8;
    if (analysis.effectiveWordCount < 35) score = Math.min(score, 3.0);
    if (analysis.effectiveWordCount < 15) score = Math.min(score, 2.0);

    return {
      taskNumber: 1,
      minimumWords,
      meetsMinimumWords,
      topicRelevance,
      isOffTopic,
      hasOverview,
      hasDataComparison,
      visualDataMatchCount,
      visualLabelMatchCount,
      suspiciousDataFigures,
      hasSupportingExamples,
      hasDuplicatedParagraphs,
      warnings,
      scoreEstimate: Math.max(1.0, Math.min(9.0, Number(score.toFixed(2)))),
    };
  }

  // Task 2 Assessment
  const task2PromptType = detectTask2PromptType(task.prompt);
  const topicRelevance = computeTopicRelevance(analysis, task.prompt);
  const isOffTopic =
    analysis.effectiveWordCount >= 45 && topicRelevance < 0.13;

  if (isOffTopic) {
    warnings.push(
      'Your Task 2 essay does not sufficiently engage with the core prompt topic keywords.'
    );
  }

  const hasClearPosition =
    /\b(i believe|in my opinion|i agree|i disagree|from my perspective|in my view|this essay argues|this essay agrees|strongly believe|convinced that|outweigh|more advantageous|drawbacks outweigh)\b/.test(
      lowerFull
    );

  const hasContrastiveSide =
    /\b(on the one hand|on the other hand|however|conversely|while some|critics argue|proponents|supporters|admittedly|nevertheless|although|despite this)\b/.test(
      lowerFull
    );

  const hasCauseOrSolution =
    /\b(cause|reason|factor|stem from|due to|result from|lead to)\b/.test(lowerFull) &&
    /\b(solution|measure|address|tackle|implement|government|should|policy|enforce|educate)\b/.test(
      lowerFull
    );

  let hasBothSidesOrElements = true;
  if (
    task2PromptType === 'discussion' ||
    task2PromptType === 'advantages_disadvantages'
  ) {
    hasBothSidesOrElements = hasContrastiveSide;
    if (!hasBothSidesOrElements && analysis.effectiveWordCount >= 100) {
      warnings.push(
        task2PromptType === 'discussion'
          ? 'The prompt asks you to discuss both views and give your own opinion. Make sure both perspectives receive balanced coverage.'
          : 'Make sure both advantages and disadvantages are clearly analyzed in your body paragraphs.'
      );
    }
  } else if (task2PromptType === 'problem_solution') {
    hasBothSidesOrElements = hasCauseOrSolution;
    if (!hasBothSidesOrElements && analysis.effectiveWordCount >= 100) {
      warnings.push(
        'Ensure your Task 2 essay addresses both parts of the prompt: causes/problems and concrete solutions.'
      );
    }
  } else if (task2PromptType === 'opinion' && !hasClearPosition && analysis.effectiveWordCount >= 80) {
    warnings.push(
      'State your personal position clearly in the introduction and reinforce it in the conclusion for an opinion prompt.'
    );
  }

  const developedBodyParagraphs = analysis.paragraphs.filter(
    (p) => p.wordCount >= 45 && p.sentenceCount >= 2
  ).length;

  let score = 4.1;
  score += topicRelevance * 1.45;
  if (hasClearPosition) score += 0.65;
  if (hasBothSidesOrElements) score += 0.6;
  else score -= 0.45;
  if (hasSupportingExamples) score += 0.6;
  score += Math.min(1.0, developedBodyParagraphs * 0.35);
  if (coherence.hasConclusionOrSummary) score += 0.45;

  if (meetsMinimumWords) {
    score += 0.6;
  } else {
    const shortfall = (minimumWords - analysis.rawWordCount) / minimumWords;
    score -= Math.min(2.2, shortfall * 2.5);
  }

  if (isOffTopic) score = Math.min(score, 4.0);
  if (hasDuplicatedParagraphs) score -= 0.9;
  if (analysis.effectiveWordCount < 45) score = Math.min(score, 3.0);
  if (analysis.effectiveWordCount < 20) score = Math.min(score, 2.0);

  return {
    taskNumber: 2,
    minimumWords,
    meetsMinimumWords,
    topicRelevance,
    isOffTopic,
    hasOverview: coherence.hasConclusionOrSummary,
    hasDataComparison: hasContrastiveSide,
    visualDataMatchCount: 0,
    visualLabelMatchCount: 0,
    suspiciousDataFigures: [],
    task2PromptType,
    hasClearPosition,
    hasBothSidesOrElements,
    hasSupportingExamples,
    hasDuplicatedParagraphs,
    warnings,
    scoreEstimate: Math.max(1.0, Math.min(9.0, Number(score.toFixed(2)))),
  };
}
