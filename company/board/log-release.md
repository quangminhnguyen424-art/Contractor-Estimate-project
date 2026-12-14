# Release and Operations shift log

## 2026-12-14

Note: the tool that attaches the repository was not offered to this run either; the checkout in place had push access.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at 47e89b8: 366 tests green, `npx tsc --noEmit` green.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app` (Quality rebuilt after its fix), so there was nothing to commit. GitHub Pages deployed 47e89b8 at 10:37 UTC, status success.
- Live check NOT done: studwise.ai and the github.io address are both refused by this run's network, and the page reader needs a permission nobody was there to give. The evidence that the site is right is the Pages deploy status plus Quality's walk of the same files, not a look at the live pages.
- Server: no change under `supabase/` since the 2026-12-09 release. Migrations in the project match the repository (latest for this app: ai_budget). Nothing deployed, nothing applied.
- Phones: `src/` changed since update 1550699f, so `company/board/app-update-request.md` was replaced and pushed. The one earlier run of the App update workflow (2026-12-13) failed at the Publish update step; tests and typecheck passed in that run.
- No store build was started.

**Site Reliability**
- Supabase project status: healthy. Health checks: no issue.
- Logs, last 24 hours: about 90 lines, all routine (connection pooler, database, API). No error or warning. No edge function was called in the window, so there is no function error rate to report.
- No incident opened.

**Left for later**
- The live walk of studwise.ai and `/app/?start=trial`.

**Next shift must know**
- Report: tell the CEO that scheduled runs cannot open studwise.ai. If he adds studwise.ai to the allowed domains of the cloud environment, Quality and Release can check the live site each night.
- App update result (checked on this shift): FAILED at Publish update, tests and typecheck green in the run. The run's own message: EXPO_TOKEN is not set. Second failure for the same reason (2026-12-13 and today). Phones do not have the bathroom fixes or the larger links.
- Report: ask the CEO to add the EXPO_TOKEN secret under Settings > Secrets > Actions of the repository. Until then no app update can go out. Filed in approvals.md.
- Next Release shift: do not change the request file again until the secret exists; when it does, change the date on the line to publish.
