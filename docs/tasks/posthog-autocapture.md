# PostHog page views and clicks

## Intent

See a page view and a click from the published prototype in PostHog (course quest Event Scout).

## Acceptance criteria

- The production build sends page views and click autocapture to PostHog EU.
- Without a project token nothing is sent, so local work and tests make no external requests.
- No events from /app, /aplikuj or /auth. No field values or search text. No session recording.
- The privacy page describes what is sent.

## Limits

Clicked element text on public pages is sent, including offer text edited in the same browser.
