import { describe, expect, it } from "vitest";
import type { CaptureResult } from "posthog-js";
import { sanitizeEvent } from "./sanitize-event";

const site = "https://example.test/";
const event = (url: string, extra = {}) =>
  ({
    uuid: "1",
    event: "$autocapture",
    properties: { $current_url: url, ...extra },
  }) as unknown as CaptureResult;

describe("sanitizeEvent", () => {
  it.each(["#/app", "#/app/profil", "#/app?x=1", "#/aplikuj/rola", "#/auth/sign-in?audience=x"])(
    "drops events from %s",
    (route) => expect(sanitizeEvent(event(site + route), route)).toBeNull(),
  );

  it.each(["", "#/", "#/oferty", "#/oferty/rola", "#/metodologia"])("keeps %s", (route) =>
    expect(sanitizeEvent(event(site + route), route)?.properties.$current_url).toBe(site + route),
  );

  it("removes search text from addresses and captured links", () => {
    const result = sanitizeEvent(
      event(`${site}#/oferty?q=Jan+Nowak`, {
        $elements_chain: 'a:href="#/oferty?q=Jan"text="Zobacz oferty"',
        nested: [{ attr__href: "#/oferty?q=Jan" }],
      }),
      "#/oferty?q=Jan+Nowak",
    );
    expect(JSON.stringify(result)).not.toContain("Jan");
    expect(result?.properties.$elements_chain).toBe('a:href="#/oferty"text="Zobacz oferty"');
  });
});
