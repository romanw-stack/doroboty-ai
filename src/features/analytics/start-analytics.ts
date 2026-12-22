import posthog from "posthog-js";
import { sanitizeEvent } from "./sanitize-event";

/**
 * Page views and clicks for the published prototype. Without a project token (local work, tests)
 * PostHog never starts. The token is public by design: it can only send events.
 */
export function startAnalytics() {
  const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
  if (!token) return;
  posthog.init(token, {
    api_host: import.meta.env.VITE_POSTHOG_HOST || "https://eu.i.posthog.com",
    defaults: "2026-08-30",
    autocapture: {
      dom_event_allowlist: ["click"],
      css_selector_ignorelist: [
        ".ph-no-capture",
        ".ph-no-autocapture",
        "input",
        "textarea",
        "select",
        "[contenteditable]",
      ],
    },
    before_send: (event) => sanitizeEvent(event),
    disable_capture_url_hashes: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_feature_flags: true,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    capture_exceptions: false,
    capture_performance: false,
  });
}
