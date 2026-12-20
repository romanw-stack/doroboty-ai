# P6: candidate's own answer beside the writing-assistant version

## Intent

Discovery (Roman's Supersprint, week 2) chose opportunity O1: a recruiter without AI experience wants to check what a candidate actually did before inviting them, because the Match Score and the polished answer do not settle it. Observation from the case data (applications.csv, June 2026): the writing assistant rewrote every answer it touched and kept on average 8.5% of the candidate's sentences; sentences describing a limit of the candidate's role were fully kept in only 804 of 2 525 answers. Idea P6: let the recruiter see the candidate's own text next to the version that was sent. The prototype supports planned test T2 (8-10 recruiters, groups A/B, six real June 2026 applications).

User: employer recruiter. Task: from the candidate list, open applications, read what each candidate wrote themselves, and choose whom to move forward, leaving a note on what to verify in the conversation.

## Acceptance criteria

- The employer Answer panel offers Wysłana wersja (default), Co napisał kandydat and Porównanie for applications with an assistant record; others render exactly as before.
- A fact pill states how many candidate sentences survived unchanged. Removed/added sentences are marked in text, not by color alone, and only when part of the answer survived.
- Candidate views never show this panel. Scenario candidates are not offered as personas.
- The existing note/stage workflow works on the scenario applications and survives reload.
- Settings switch between test groups A and B without touching scenario data.
- Desktop 1280px and mobile 390px have no horizontal overflow; keyboard operation and axe checks pass on the record.

## Scenario data

Source: case ad pub-003857 (Atlas Digital 1472, Apply, mid, Wrocław, published 2026-06-27, expired 2026-07-27) and its six applications with `writing_assistant_used = true`, `match_score >= 75` and a recorded `post_interview_decision`. Answers (`application_answer_raw` / `application_answer_final`), profile text and scores are copied unchanged. Display names and the employer persona are invented.

Facilitator key for T2 (do not show participants):

| Prototype name    | Case application | Match Score | After first interview |
| ----------------- | ---------------- | ----------- | --------------------- |
| Joanna Wierzbicka | app-035822       | 77.34       | continue              |
| Paweł Sroka       | app-038880       | 92.42       | reject                |
| Monika Rudnicka   | app-036019       | 81.22       | reject                |
| Kamil Lis         | app-035290       | 82.16       | reject                |
| Agata Mazur       | app-035575       | 75.20       | continue              |
| Tomasz Kruk       | app-037420       | 83.00       | continue              |

Continuation is not hiring. Six applications do not show how often the effect occurs.

## What is simulated

- No writing assistant runs; both versions are prepared case data.
- The sentence comparison is exact text matching in the browser, not a model or an assessment.
- The candidate-side disclosure ("the employer may see your own text") is a design assumption not built here.
- Match Score and summaries are fixed scenario values.

## Implementation

- `src/features/applications/answer-comparison.ts` (+ unit tests): sentence split and comparison.
- `src/features/prototype/answer-versions.tsx`: employer panel using the Poster People single-choice button group, fact pill and record reading styles (`src/app/records.css`).
- `src/features/prototype/model.ts`: optional `assistant` on applications and `scenarioOnly` on people; scenario seeded from `data/assistant-comparison.json`; the original example application stays first.
- `workspace.tsx`: picker hides scenario candidates; employer list marks assistant-edited applications. `employer.tsx`: expired jobs show Wygasła. `settings.tsx` + `test-variant.ts`: T2 group switch.
- FEATURES.md: EMP-11, EMP-12, EMP-13.

## Verification (2026-12-20, cloud workspace)

- Node 22.23 for npm scripts (Node 24 required by README was not installed); design-system kit check run separately on Node 24.24 via `npx -p node@24`: 67 files verified.
- format:check, lint, typecheck, unit tests (31), verify:packet and build passed.
- Playwright against the system Google Chrome (no bundled Chromium available): 33 passed, including the new P6 journey. Two "same local PDF" tests failed identically on the unchanged baseline in this environment (Chrome makes requests to Google hosts the test forbids); not caused by this change.
- Screenshots checked at 1280px and 390px: full rewrite (Paweł Sroka) and partial rewrite (Tomasz Kruk).

Not established: human review, results of test T2, any effect on repeat purchases.
