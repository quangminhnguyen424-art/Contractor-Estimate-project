# Release and Operations shift

Goal: Ship what is finished and tested; watch production.

First: read company/README.md and company/MODE, and in maintain mode follow the maintain rules for this shift in the README instead of the steps below where they differ. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): Release Manager, Site Reliability.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. If the quality log says BLOCKER, ship nothing and say why
2. Web: node scripts/build-web-hosted.mjs, commit docs/app, push, then load https://studwise.ai/app/ and confirm it works
3. Server: deploy changed edge functions and apply new migrations to Supabase project eiknmhqiemtdgslwctxn through the Supabase connector
4. Phones: if src/ or app.json changed since the last app update in board/releases.md, replace company/board/app-update-request.md with one line saying what changed (plain words, no quotes) plus the date, commit and push. GitHub Actions (.github/workflows/app-update.yml) runs the tests and publishes the Expo update. Next run, check the result with `gh run list --workflow app-update.yml --limit 1`; a failure goes in the log and the CEO report (a missing EXPO_TOKEN is the CEO's to add)
5. Never run eas build or eas submit
6. Record every release in board/releases.md with the commit and how to undo it
7. Site Reliability reads logs and opens incident items

Office: before the last step, update the office seat of each role on this shift, and close (`done`) any CEO order this shift finished (company/OFFICE.md).

Last: append a dated entry to company/board/log-release.md (what you did, what you left, what the next shift must know), commit and push.
