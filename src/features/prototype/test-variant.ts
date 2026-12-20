import { useSyncExternalStore } from "react";

/**
 * Moderated-test switch for the answer comparison (test T2): group B sees the candidate's own
 * text beside the assistant version, group A sees only the sent answer. Stored per browser,
 * separately from the versioned scenario so import/reset do not change the test group.
 */
export const ANSWER_COMPARISON_KEY = "doroboty.test.answer-comparison";
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    return window.localStorage.getItem(ANSWER_COMPARISON_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setAnswerComparisonEnabled(enabled: boolean) {
  try {
    window.localStorage.setItem(ANSWER_COMPARISON_KEY, enabled ? "on" : "off");
  } catch {
    // Storage may be unavailable; the default (enabled) remains in effect.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useAnswerComparisonEnabled() {
  return useSyncExternalStore(subscribe, read, () => true);
}
