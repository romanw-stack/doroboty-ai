import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./features/prototype/app";
import { startAnalytics } from "./features/analytics/start-analytics";
import { ErrorScreen } from "./components/error-screen";
import "./app/globals.css";
startAnalytics();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorScreen>
      <App />
    </ErrorScreen>
  </StrictMode>,
);
