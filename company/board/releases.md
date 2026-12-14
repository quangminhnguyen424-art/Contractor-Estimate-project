# Releases
Date, what shipped (web / server / app update), commit, how to undo.

- 2026-12-09: app update 1550699f (Enter sends, job margins in Ask Studwise, same-surface layers), commit e9e2b29; server: AI budget guard. Undo: republish the previous update group; redeploy the previous function.
- 2026-12-14: web: site and web app at commit 47e89b8 (trial links open Create account, bathroom estimate gaps closed, 44 point links on Log in). GitHub Pages reports the deploy of 47e89b8 as a success; a rebuild on this shift gave the same files, so nothing new was committed. Not seen live: studwise.ai is not reachable from the scheduled run. Undo: `git revert 94fff27 88ef942 3397a69 64f87d6` (newest first), run `node scripts/build-web-hosted.mjs`, commit `docs/app`, push.
- 2026-12-14: app update NOT shipped. Requested at commit 45dae8d for the same changes in `src/`; the workflow passed tests and typecheck and stopped at Publish update because the EXPO_TOKEN repository secret is not set. Phones still run update 1550699f (2026-12-09). Nothing to undo. Once the secret is there, the next change to the request file publishes; to undo that update, republish update group 1550699f on the production branch in Expo.
- 2026-12-14: server: nothing to ship. No function or migration changed since 2026-12-09.
