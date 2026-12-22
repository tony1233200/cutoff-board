# Codex Evidence Pack — Cut-off Board

Participant: Tony Ya (yc25778@gmail.com)
Workshop: GeeksforGeeks x OpenAI "Build with Codex"
Project: Cut-off Board — shipment document cut-off tracker (single-file web app)

## Lifecycle stages
1. Understand — Problem: in export logistics, missing a document cut-off rolls
   a shipment to the next vessel. Spreadsheets bury the nearest deadline.
2. Plan — Single self-contained HTML file, no dependencies, localStorage only,
   urgency sorting, live countdown, 24h/overdue flags.
3. Build — index.html (markup, styles, logic), README.md, AGENTS.md.
4. Test — test.js covers countdown formatting (minutes/hours/days/overdue)
   and urgency sorting. All tests pass (`node test.js`).
5. Review — Checked input escaping, no network calls, no real data in repo.
6. Document — README with purpose, features, and run instructions.
7. Ship — Public GitHub repository + GitHub Pages live URL.
8. Automate — Countdown auto-refreshes every 30 seconds in the browser.

## Capabilities used
- AI pair-programming for planning, code generation, and test writing
- Git version control with incremental commits
- GitHub Pages for the live deployment

## Models used
- OpenAI-family coding assistant via the workshop workflow

## Notes
- No employer-confidential code, customer data, or credentials are included.
  All examples are fictional. User data never leaves the browser.
