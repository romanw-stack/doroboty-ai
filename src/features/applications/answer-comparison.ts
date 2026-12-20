/**
 * Sentence-level comparison between a candidate's own answer and the version sent after the
 * writing assistant rewrote it. Exact sentence matching (after whitespace/case normalisation) is
 * deliberate: the recruiter must see which of the candidate's own sentences reached the employer
 * unchanged, not a fuzzy estimate. This is a text comparison, not an assessment of the candidate.
 */
export type ComparedSentence = { text: string; shared: boolean };
export type AnswerComparison = {
  original: ComparedSentence[];
  sent: ComparedSentence[];
  keptCount: number;
  removed: string[];
  added: string[];
};

export function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.!?…])\s+(?=[\p{Lu}\d„"(])/u)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function key(sentence: string) {
  return sentence
    .toLocaleLowerCase("pl")
    .replace(/\s+/g, " ")
    .replace(/[.!?…]+$/u, "")
    .trim();
}

export function compareAnswers(originalAnswer: string, sentAnswer: string): AnswerComparison {
  const originalSentences = splitSentences(originalAnswer);
  const sentSentences = splitSentences(sentAnswer);
  const sentKeys = new Set(sentSentences.map(key));
  const originalKeys = new Set(originalSentences.map(key));
  const original = originalSentences.map((text) => ({ text, shared: sentKeys.has(key(text)) }));
  const sent = sentSentences.map((text) => ({ text, shared: originalKeys.has(key(text)) }));
  return {
    original,
    sent,
    keptCount: original.filter((sentence) => sentence.shared).length,
    removed: original.filter((sentence) => !sentence.shared).map((sentence) => sentence.text),
    added: sent.filter((sentence) => !sentence.shared).map((sentence) => sentence.text),
  };
}
