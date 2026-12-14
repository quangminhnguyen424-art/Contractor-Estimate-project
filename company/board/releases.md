# Releases
Date, what shipped (web / server / app update), commit, how to undo.

- 2026-12-09: app update 1550699f (Enter sends, job margins in Ask Studwise, same-surface layers), commit e9e2b29; server: AI budget guard. Undo: republish the previous update group; redeploy the previous function.
- 2026-12-14: web: site and web app at commit 47e89b8 (trial links open Create account, bathroom estimate gaps closed, 44 point links on Log in). GitHub Pages reports the deploy of 47e89b8 as a success; a rebuild on this shift gave the same files, so nothing new was committed. Not seen live: studwise.ai is not reachable from the scheduled run. Undo: `git revert 94fff27 88ef942 3397a69 64f87d6` (newest first), run `node scripts/build-web-hosted.mjs`, commit `docs/app`, push.
- 2026-12-14: app update requested for the same changes in `src/` (request file changed in this shift's commit). Result is checked by the next Release shift; see log-release.md. Undo: in Expo, republish update group 1550699f on the production branch (the 2026-12-09 update), or revert the commits above and change the request file again.
- 2026-12-14: server: nothing to ship. No function or migration changed since 2026-12-09.
