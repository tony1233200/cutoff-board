# AGENTS.md

## Project
Cut-off Board — a single-file, dependency-free web app that tracks shipment
document cut-offs and sailing dates, sorted by urgency, with live countdowns.

## Rules for agents working in this repo
- Keep it one self-contained `index.html`. No build step, no dependencies,
  no external network calls.
- All user data stays in the browser's localStorage. Never add analytics,
  tracking, or server uploads.
- Never commit real booking numbers, customer data, credentials, or any
  employer-confidential material. Examples must be fictional.
- Escape user input before inserting it into the DOM.
- Run `node test.js` after any change to the countdown/sorting logic.
