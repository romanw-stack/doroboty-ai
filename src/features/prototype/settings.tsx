import { useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { downloadText } from "@/lib/download";
import { usePrototype } from "./store";
import { serializeState, MAX_IMPORT_BYTES } from "./storage";
import { PageTitle } from "./shell";
import { setAnswerComparisonEnabled, useAnswerComparisonEnabled } from "./test-variant";

export function SettingsPage() {
  const { state, reset, importState, original } = usePrototype();
  const [pending, setPending] = useState<"reset" | "import" | null>(null);
  const [raw, setRaw] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function readFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    setError("");
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setError("Plik jest za duży (maksymalnie 2 MB).");
      return;
    }
    try {
      setRaw(await file.text());
      setPending("import");
    } catch {
      setError("Nie udało się odczytać pliku.");
    }
  }
  function confirm() {
    if (pending === "reset") {
      reset();
      setMessage("Przywrócono scenariusz początkowy.");
    } else if (importState(raw)) {
      setMessage("Dane zostały zaimportowane.");
    }
    setPending(null);
  }
  return (
    <>
      <PageTitle>Ustawienia prototypu</PageTitle>
      <section className="prototype-panel prototype-form">
        <h2>Dane scenariusza</h2>
        <p>
          Zmiany są zapisane tylko w tej przeglądarce. Wysłanie linku innej osobie nie przenosi
          Twoich danych. Eksport pozwala przekazać scenariusz lub zachować kopię przed resetem.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => downloadText("doroboty-scenariusz.json", serializeState(state))}
          >
            Eksportuj dane
          </Button>
          <Button variant="outline" render={<label />}>
            Importuj dane
            <input
              className="sr-only"
              type="file"
              accept="application/json,.json"
              aria-label="Importuj plik scenariusza"
              onChange={readFile}
            />
          </Button>
          {original !== null && (
            <Button
              variant="outline"
              onClick={() =>
                downloadText("doroboty-zapis-do-odzyskania.txt", original, "text/plain")
              }
            >
              Pobierz poprzedni zapis
            </Button>
          )}
        </div>
        <Button variant="destructive" onClick={() => setPending("reset")}>
          Resetuj scenariusz
        </Button>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        {message && <p role="status">{message}</p>}
      </section>
      <ComparisonVariant />
      <section className="prototype-panel prototype-form mt-6">
        <h2>O prototypie</h2>
        <p>
          Wybór osoby zastępuje logowanie. Propozycje AI, Match Score i podsumowania odtwarzają
          przygotowany scenariusz; nie oceniają kompetencji. Używaj przykładowych danych i CV.
        </p>
      </section>
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(v) => {
          if (!v) setPending(null);
        }}
        title={pending === "reset" ? "Zresetować scenariusz?" : "Zastąpić dane scenariusza?"}
        description="Ta operacja zastąpi lokalne zmiany. Możesz najpierw wyeksportować dane."
        label={pending === "reset" ? "Resetuj" : "Importuj"}
        pending={false}
        onConfirm={confirm}
      />
    </>
  );
}
function ComparisonVariant() {
  const enabled = useAnswerComparisonEnabled();
  return (
    <section className="prototype-panel prototype-form mt-6">
      <h2>Test: oryginał kandydata</h2>
      <p>
        Dla odpowiedzi poprawionych przez asystenta pisania pracodawca może zobaczyć, co kandydat
        napisał sam. Do testu z dwiema grupami ustaw wariant w przeglądarce osoby testującej.
      </p>
      <fieldset className="grid gap-3">
        <legend className="sr-only">Wariant widoku zgłoszenia</legend>
        <label className="flex items-start gap-3">
          <input
            type="radio"
            name="answer-comparison"
            checked={enabled}
            onChange={() => setAnswerComparisonEnabled(true)}
          />
          <span>Grupa B: przełącznik „Co napisał kandydat” i porównanie (domyślnie)</span>
        </label>
        <label className="flex items-start gap-3">
          <input
            type="radio"
            name="answer-comparison"
            checked={!enabled}
            onChange={() => setAnswerComparisonEnabled(false)}
          />
          <span>Grupa A: tylko wysłana wersja</span>
        </label>
      </fieldset>
    </section>
  );
}
export function PrivacyPage() {
  return (
    <section className="prototype-section max-w-4xl">
      <h1>Prywatność prototypu</h1>
      <div className="mt-6 space-y-5">
        <p>
          Ta wersja służy do ćwiczeń i testów interfejsu. Nie wpisuj prawdziwych danych osobowych
          ani poufnych informacji.
        </p>
        <p>
          Profile, aplikacje i ustawienia pozostają w pamięci tej przeglądarki. Aplikacja nie wysyła
          ich do bazy, dostawcy AI ani systemu analitycznego. Plik eksportu zawiera cały lokalny
          scenariusz, w tym notatki.
        </p>
        <p>
          Opublikowana wersja zapisuje w PostHogu (serwery w UE) wejścia na publiczne strony i
          kliknięcia na nich: adres strony, treść klikniętego elementu, godzinę oraz podstawowe dane
          o przeglądarce i przybliżonej lokalizacji. PostHog zapisuje w tej przeglądarce losowy
          identyfikator. Nie wysyłamy tekstu z pól i wyszukiwarki ani zdarzeń z wyboru osoby,
          formularza aplikowania i paneli kandydata, pracodawcy oraz case study. Nie nagrywamy
          sesji.
        </p>
        <p>
          Możesz usunąć zmiany przyciskiem „Resetuj scenariusz” w ustawieniach lub wyczyścić dane
          witryny w przeglądarce. Hosting może prowadzić własne logi dostępu.
        </p>
        <p>
          Coś nie działa? Napisz do osoby, od której masz link. Podaj nazwę ekranu i ostatnie
          kliknięcie, bez danych osobowych.
        </p>
      </div>
    </section>
  );
}
