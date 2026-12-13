# Release and Operations shift

Goal: Ship what is finished and tested; watch production.

First: read company/README.md. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): Release Manager, Site Reliability.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. If the quality log says BLOCKER, ship nothing and say why
2. Web: node scripts/build-web-hosted.mjs, commit docs/app, push, then load https://studwise.ai/app/ and confirm it works
3. Server: deploy changed edge functions and apply new migrations to Supabase project eiknmhqiemtdgslwctxn through the Supabase connector
4. Phones: if src/ changed since the last entry in board/releases.md and the owner's computer is reachable, run the Expo update from C:\\Users\\quang\\Documents\\estimator-app (git pull, then npx.cmd --yes eas-cli@latest update --branch production --environment production --non-interactive --message "<what changed>"); if the computer is not reachable, log it and leave it for the next run
5. Never run eas build or eas submit
6. Record every release in board/releases.md with the commit and how to undo it
7. Site Reliability reads logs and opens incident items

Last: append a dated entry to company/board/log-release.md (what you did, what you left, what the next shift must know), commit and push.
