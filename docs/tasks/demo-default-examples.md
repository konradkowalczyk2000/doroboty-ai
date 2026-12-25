# Default examples for IDEA2 and IDEA3

## Intent

A visitor who only opens the link should see the own-work card (IDEA2) and the recruiter scope questions (IDEA3) without importing a file. Data first; the only style change is spacing around the scope questions and answers. No change to validation.

## Acceptance

- Karolina (BrightLabs) sees three applications with a card under Kandydaci; one card states a gap, one application has scope answers.
- AI Operations Specialist asks two scope questions; the other offers are unchanged.
- Candidates see neither the card nor the original text.
- Earlier saves still load. They keep their own data, so the examples appear only after a scenario reset.
- EXP1 and EXP2 session files are unchanged.

## Decisions

- Examples live in `src/features/prototype/demo-applications.ts` and are added in `initialState()`, not in the shared JSON fixtures that EXP1 and EXP2 build from.
- Cards are prepared by hand from fictional text; the app does not generate them.

## Validation

Run on 2026-12-25 under Node 26 (the project's `.nvmrc` says 24):

- Passed: `format:check`, `lint`, type check, 41 unit tests, `verify:packet`, `build`, and all 36 browser tests on a build without the PostHog variables.
- With the local `.env` the build loads PostHog and 6 browser tests fail: four assert no external requests, two time out on a paused clock. The same tests pass without the variables, so run `./scripts/verify` with them empty.
- `design-system:check`: the 67 kit files match; its second step was not run because it requires Node 24.
- Viewed the candidate list, a gap card, a complete card with scope answers and the application form at 1280 and 390 px. The new browser test also checks overflow at 320 px and accessibility of the record.
- Follow-up: added space above “Odpowiedzi na pytania rekrutera” and between the question fields, their help and error texts, and moved the job editor legend inside its panel, where the border crossed it (`records.css`, `application.css`); checked at 1280 and 390 px, including the error state. The unit and browser tests were run again on a build without the PostHog variables.
