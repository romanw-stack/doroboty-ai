import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { STORAGE_KEY } from "@/features/prototype/storage";
import { downloadText } from "@/lib/download";

function savedData() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Last-resort screen for rendering failures. It never changes saved data without a second click. */
export class ErrorScreen extends Component<
  { children: ReactNode },
  { failed: boolean; confirming: boolean }
> {
  state = { failed: false, confirming: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  clear = () => {
    if (!this.state.confirming) {
      this.setState({ confirming: true });
      return;
    }
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage is unavailable, so there is nothing to remove.
    }
    window.location.hash = "#/";
    window.location.reload();
  };
  render() {
    if (!this.state.failed) return this.props.children;
    const saved = savedData();
    return (
      <main className="prototype-section" role="alert">
        <h1>Coś się zepsuło</h1>
        <p className="my-5 max-w-2xl">
          Ten ekran nie mógł się wyświetlić. Odśwież stronę. Jeśli to nie pomoże, napisz do osoby,
          od której masz link, i opisz, co było kliknięte tuż przed błędem.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => window.location.reload()}>Odśwież stronę</Button>
          {saved !== null && (
            <>
              <Button
                variant="outline"
                onClick={() =>
                  downloadText("doroboty-zapis-do-odzyskania.txt", saved, "text/plain")
                }
              >
                Pobierz moje dane
              </Button>
              <Button variant="destructive" onClick={this.clear}>
                {this.state.confirming
                  ? "Potwierdź usunięcie moich zmian"
                  : "Usuń moje zmiany i zacznij od nowa"}
              </Button>
            </>
          )}
        </div>
      </main>
    );
  }
}
