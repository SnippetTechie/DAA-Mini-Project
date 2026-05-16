/**
 * Knuth-Morris-Pratt (KMP) string matching algorithm.
 * Core logic for the mini project — LPS table + pattern search.
 */

export interface KMPResult {
  matches: number;
  matchPositions: number[];
  comparisons: number;
  executionTimeMs: number;
  prefixTable: number[];
  steps?: KMPStep[];
}

export interface KMPStep {
  textIndex: number;
  patternIndex: number;
  comparison: string;
  matched: boolean;
  action: string;
  prefixTableSnapshot?: number[];
}

/** Build the LPS (Longest Proper Prefix which is also Suffix) table. */
export function buildPrefixTable(pattern: string): number[] {
  const lps = new Array(pattern.length).fill(0);
  let len = 0;
  let i = 1;

  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else if (len !== 0) {
      len = lps[len - 1];
    } else {
      lps[i] = 0;
      i++;
    }
  }

  return lps;
}

/** Search for all occurrences of `pattern` in `text` using KMP. */
export function kmpSearch(text: string, pattern: string, recordSteps = false): KMPResult {
  if (!pattern || !text) {
    return {
      matches: 0,
      matchPositions: [],
      comparisons: 0,
      executionTimeMs: 0,
      prefixTable: [],
      steps: [],
    };
  }

  const startTime = performance.now();
  const lps = buildPrefixTable(pattern);
  const matchPositions: number[] = [];
  let comparisons = 0;
  const steps: KMPStep[] = [];

  let i = 0;
  let j = 0;

  while (i < text.length) {
    comparisons++;
    const matched = text[i] === pattern[j];

    if (recordSteps) {
      steps.push({
        textIndex: i,
        patternIndex: j,
        comparison: `"${text[i]}" vs "${pattern[j]}"`,
        matched,
        action: matched
          ? 'Match — advance both pointers'
          : j > 0
            ? `Mismatch — jump pattern index to LPS[${j - 1}] = ${lps[j - 1]}`
            : 'Mismatch — advance text pointer',
        prefixTableSnapshot: [...lps],
      });
    }

    if (text[i] === pattern[j]) {
      i++;
      j++;
    }

    if (j === pattern.length) {
      matchPositions.push(i - j);
      j = lps[j - 1];
    } else if (i < text.length && text[i] !== pattern[j]) {
      if (j !== 0) {
        j = lps[j - 1];
      } else {
        i++;
      }
    }
  }

  return {
    matches: matchPositions.length,
    matchPositions,
    comparisons,
    executionTimeMs: performance.now() - startTime,
    prefixTable: lps,
    steps: recordSteps ? steps : undefined,
  };
}

/** Quick stats after loading document text through KMP preprocessing. */
export function analyzeDocumentText(text: string): {
  charCount: number;
  wordCount: number;
  lineCount: number;
  samplePattern: string;
  prefixTable: number[];
} {
  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const samplePattern = words[0]?.slice(0, Math.min(12, words[0]?.length || 0)) || 'the';
  return {
    charCount: trimmed.length,
    wordCount: words.length,
    lineCount: trimmed.split(/\n/).length,
    samplePattern,
    prefixTable: buildPrefixTable(samplePattern),
  };
}
