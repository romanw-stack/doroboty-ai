import type { CaptureResult } from "posthog-js";

/** Screens that show profile, application or account content. Nothing from them is sent. */
const PRIVATE_ROUTE = /^#\/(app|aplikuj|auth)(\/|\?|$)/;

/** Hash-route query strings can hold search text, so only the route itself is kept. */
function stripRouteQueries(value: unknown): unknown {
  if (typeof value === "string") return value.replace(/(#\/[^?"\s]*)\?[^"\s]*/g, "$1");
  if (Array.isArray(value)) return value.map(stripRouteQueries);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype)
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, stripRouteQueries(entry)]),
    );
  return value;
}

/** The route comes from the browser because PostHog can remove the hash from its own addresses. */
export function sanitizeEvent(
  event: CaptureResult | null,
  route = window.location.hash,
): CaptureResult | null {
  if (!event || PRIVATE_ROUTE.test(route)) return null;
  return {
    ...event,
    properties: stripRouteQueries(event.properties) as CaptureResult["properties"],
    ...(event.$set && { $set: stripRouteQueries(event.$set) as CaptureResult["$set"] }),
    ...(event.$set_once && {
      $set_once: stripRouteQueries(event.$set_once) as CaptureResult["$set_once"],
    }),
  };
}
