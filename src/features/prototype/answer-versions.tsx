import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { compareAnswers, type ComparedSentence } from "@/features/applications/answer-comparison";

type View = "sent" | "original" | "compare";
const views: { value: View; label: string }[] = [
  { value: "sent", label: "Wysłana wersja" },
  { value: "original", label: "Co napisał kandydat" },
  { value: "compare", label: "Porównanie" },
];

function SentenceList({
  sentences,
  changedLabel,
  changedClass,
}: {
  sentences: ComparedSentence[];
  changedLabel: string;
  changedClass: string;
}) {
  return (
    <ol className="answer-sentences">
      {sentences.map((sentence, index) => (
        <li key={`${index}-${sentence.text}`} className={cn(!sentence.shared && changedClass)}>
          {!sentence.shared && <span className="answer-sentence-tag">{changedLabel}</span>}
          <span>{sentence.text}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Employer-only reading of an application answer that the writing assistant rewrote. The sent
 * answer stays the default view; the candidate's own text and a sentence comparison are opt-in.
 */
export function AnswerVersions({
  answer,
  originalAnswer,
}: {
  answer: string;
  originalAnswer: string;
}) {
  const [view, setView] = useState<View>("sent");
  const comparison = useMemo(
    () => compareAnswers(originalAnswer, answer),
    [originalAnswer, answer],
  );
  const total = comparison.original.length;
  // Highlighting only helps when some sentences survived; a full rewrite is stated once instead.
  const partial = comparison.keptCount > 0 && comparison.removed.length > 0;
  const caption =
    comparison.keptCount === 0
      ? "Asystent przepisał całą odpowiedź. Żadne zdanie kandydata nie trafiło do wysłanej wersji bez zmian."
      : comparison.removed.length === 0
        ? "Wszystkie zdania kandydata trafiły do wysłanej wersji."
        : "Zaznaczone zdania kandydata nie trafiły do wysłanej wersji.";
  return (
    <div className="answer-versions">
      <h3>Przesłana aplikacja</h3>
      <p className="answer-assistant-fact">
        Poprawione przez asystenta pisania · w wysłanej wersji zostało {comparison.keptCount} z{" "}
        {total} zdań kandydata
      </p>
      <div className="answer-view-switch" role="group" aria-label="Wersja odpowiedzi">
        {views.map((item) => (
          <button
            key={item.value}
            type="button"
            className={cn("pp-category-tab", view === item.value && "pp-selected")}
            aria-pressed={view === item.value}
            onClick={() => setView(item.value)}
          >
            <b>{item.label}</b>
          </button>
        ))}
      </div>

      {view === "sent" && (
        <section aria-label="Wysłana wersja">
          <p>{answer}</p>
        </section>
      )}

      {view === "original" && (
        <section aria-label="Co napisał kandydat">
          <p className="record-caption answer-view-caption">{caption}</p>
          {partial ? (
            <SentenceList
              sentences={comparison.original}
              changedLabel="Brak w wysłanej wersji"
              changedClass="answer-sentence-removed"
            />
          ) : (
            <p>{originalAnswer}</p>
          )}
        </section>
      )}

      {view === "compare" && (
        <>
          <p className="record-caption answer-view-caption">{caption}</p>
          <div className="answer-compare">
            <section aria-labelledby="answer-original-heading">
              <h4 id="answer-original-heading">Napisał kandydat</h4>
              {partial ? (
                <SentenceList
                  sentences={comparison.original}
                  changedLabel="Usunięte przez asystenta"
                  changedClass="answer-sentence-removed"
                />
              ) : (
                <p>{originalAnswer}</p>
              )}
            </section>
            <section aria-labelledby="answer-sent-heading">
              <h4 id="answer-sent-heading">Wysłana wersja</h4>
              {partial ? (
                <SentenceList
                  sentences={comparison.sent}
                  changedLabel="Dodane przez asystenta"
                  changedClass="answer-sentence-added"
                />
              ) : (
                <p className="answer-sent-muted">{answer}</p>
              )}
            </section>
          </div>
        </>
      )}

      {view !== "sent" && (
        <p className="record-caption answer-hint">
          Porównanie pokazuje różnice w tekście, nie ocenia kandydata. Konkrety z wersji kandydata
          możesz zapisać w notatce i sprawdzić na rozmowie.
        </p>
      )}
    </div>
  );
}
