import { describe, expect, it } from "vitest";
import { compareAnswers, splitSentences } from "./answer-comparison";

describe("answer comparison", () => {
  it("splits Polish sentences without breaking colons or abbreviations inside a sentence", () => {
    expect(
      splitSentences(
        "Chodzi o projekt z obszaru: planowanie dostaw. Wdrożenie prowadziła inna osoba.",
      ),
    ).toEqual([
      "Chodzi o projekt z obszaru: planowanie dostaw.",
      "Wdrożenie prowadziła inna osoba.",
    ]);
  });

  it("marks candidate sentences that reached the sent version and lists removed ones", () => {
    const result = compareAnswers(
      "Przygotowałem opis zastosowań. Wdrożenie prowadziła inna osoba. Mogę omówić przykład.",
      "Łączę znajomość AI z pracą zespołową. Przygotowałem  opis zastosowań. Chętnie opowiem więcej.",
    );
    expect(result.keptCount).toBe(1);
    expect(result.removed).toEqual(["Wdrożenie prowadziła inna osoba.", "Mogę omówić przykład."]);
    expect(result.added).toEqual([
      "Łączę znajomość AI z pracą zespołową.",
      "Chętnie opowiem więcej.",
    ]);
    expect(result.original.map((sentence) => sentence.shared)).toEqual([true, false, false]);
  });

  it("treats identical texts as fully kept", () => {
    const result = compareAnswers("Jedno zdanie. Drugie zdanie.", "Jedno zdanie. Drugie zdanie.");
    expect(result.removed).toEqual([]);
    expect(result.added).toEqual([]);
    expect(result.keptCount).toBe(2);
  });
});
