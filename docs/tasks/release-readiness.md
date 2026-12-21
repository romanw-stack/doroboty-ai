# Release readiness fixes

## Intent

Prepare the P6 prototype for a public static link, following the production readiness audit in docs/production-readiness.html.

## Acceptance criteria

- Every route shows that companies, jobs and candidates are fictional.
- A rendering failure shows an explanation, data download and a confirmed reset instead of a blank page.
- npm audit reports no known vulnerabilities, with package.json ranges unchanged.
- Illustration and company logos are sized for their display dimensions. The immutable kit keeps its original illustration.
- The search location arrow uses the correct SVG namespace.
- docs/release.md covers publication, smoke check, rollback and recovery.

## Limits

The error screen covers React rendering failures. A failure while the script itself is loading can still leave a blank page. There is no remote error collection.
