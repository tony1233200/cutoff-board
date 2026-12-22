# Cut-off Board

A tiny single-file web app for people who move freight: track booking document
cut-offs and sailing dates (ETD) on one board, sorted by urgency.

## Why
In export logistics, missing a document cut-off by an hour can roll a shipment
to the next vessel. Spreadsheets bury that risk. Cut-off Board puts the next
deadline at the top, counts down in real time, and flags anything due within
24 hours (amber) or already overdue (red).

## Features
- Add a booking reference, document cut-off, and optional sailing date
- Auto-sorted by urgency; live countdown refreshed every 30 seconds
- Dashboard counters: open, due < 24h, overdue, done
- Mark done / reopen / delete
- Privacy by design: data lives only in the browser's localStorage.
  No account, no server, nothing is uploaded.

## Run
Open `index.html` in any browser. That's it — no build step, no dependencies.

## Built for
GeeksforGeeks × OpenAI "Build with Codex" workshop project submission.
