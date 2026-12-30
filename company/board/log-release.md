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

## 2026-12-15 (mode: build)

Note: the tool that attaches the repository was again not offered to this run; the checkout in place had push access.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at cc425b5: 383 tests green, `npx tsc --noEmit` green.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`, so there was nothing to commit. GitHub Pages deployed cc425b5 at 10:30 UTC, status success.
- Live check NOT done, third night: studwise.ai is refused by this run's network and the page reader's permission request went unanswered. The evidence is the Pages deploy status plus Quality's walk of the same built files.
- Server: `ai` and `receipts-in` deployed together through the Supabase connector, as Engineering asked and Quality reviewed (commit 5d3e9fc). Both are version 21 and ACTIVE; `receipts-in` still has no sign-in check, `ai` still has one. The source read back from the project was compared with the repository and matches. One note: the connector stores two escaped characters in a pattern of `_shared/receiptMail.ts` as the characters themselves; the pattern means the same.
- Not proven by a live call: no request reached either function between the deploy and the end of this shift, and the project's address is refused by this run's network. The first real call will be the proof; the next shift should read the function log.
- Migrations: none new. The project's latest for this app is still `ai_budget`.
- Phones: `src/` has changed since update 1550699f, but the EXPO_TOKEN request is still PENDING, so `company/board/app-update-request.md` was not changed. The last run of the workflow is still the failed one of 2026-12-14.
- No store build was started.

**Site Reliability**
- Supabase project status: healthy. Health checks: no issue.
- Logs, last 24 hours: about 150 lines, all routine. No error or warning line. One call to `ai` in the window (before the deploy), answered with success.
- No incident opened.

**Left for later**
- The live walk of studwise.ai and the web app.
- The over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: the budget guard now counts mailed-receipt reading. The month's AI spend will rise faster on accounts that mail receipts in; that is the number becoming true, not a new cost.
- Report: two things still wait for the CEO: the EXPO_TOKEN secret (phones are on the 2026-12-09 update; kitchen questions, bathroom fixes, larger links and the language labels are on the web only), and allowing studwise.ai for scheduled runs so the live site can be checked.
- Quality / next Release: read the function log for the first calls to `ai` and `receipts-in` after 2026-12-15 12:20 UTC. A boot error there means: undo as written in releases.md.
- Next Release shift: when the secret exists, replace the line in the request file (what changed since 1550699f, plus the date) to publish.
- Commits this shift: 1 (limit 6).

## 2026-12-16 (mode: build)

Note: the tool that attaches the repository was again not offered to this run; the checkout in place had push access.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at 96b752b: 412 tests green, `npx tsc --noEmit` green.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`, so there was nothing to commit. GitHub Pages deployed 96b752b at 10:30 UTC, status success.
- Live check NOT done, fifth night: studwise.ai is refused by this run's network and the page reader's permission request went unanswered. The evidence is the Pages deploy status plus Quality's walk of the same built files.
- Server: no change under `supabase/` since 5d3e9fc. `ai` and `receipts-in` are version 21 and ACTIVE. Migrations: none new; the project's latest for this app is still `ai_budget`. Nothing deployed, nothing applied.
- Phones: `src/` has changed since update 1550699f, but the EXPO_TOKEN request is still PENDING, so `company/board/app-update-request.md` was not changed. The last run of the workflow is still the failed one of 2026-12-14. Whether the secret now exists cannot be read from this run.
- No store build was started.

**Site Reliability**
- Supabase project status: healthy. Health checks: no issue.
- Logs, last 24 hours: about 80 lines, all routine database and connection lines. No error or warning line. No request reached the API or any function in the window, so `ai` and `receipts-in` version 21 are still not proven by a live call.
- No incident opened.

**Left for later**
- The live walk of studwise.ai and the web app.
- The over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: two things still wait for the CEO: the EXPO_TOKEN secret (phones are on the 2026-12-09 update; everything since is on the web only), and allowing studwise.ai for scheduled runs so the live site can be checked. Five nights without a look at the live site.
- Report: nobody used the API or a function in the last 24 hours.
- Quality / next Release: keep reading the function log for the first calls to `ai` and `receipts-in`. A boot error there means: undo as written in releases.md (2026-12-15).
- Next Release shift: when the secret exists, replace the line in the request file (what changed since 1550699f, plus the date) to publish.
- Commits this shift: 1 (limit 6).

## 2026-12-17 (mode: build)

Note: the tool that attaches the repository was again not offered to this run; the checkout in place had push access.
Office not updated: no artifact tools. The tools named in OFFICE.md were not offered; a differently named artifact database tool was listed, and it was not used because OFFICE.md says never to try another way in. The seats of Release Manager and Site Reliability are stale and no CEO order was read or closed. If the CEO wants shifts to use that other tool, OFFICE.md needs to say so.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at 9ecf87a: 429 tests green, `npx tsc --noEmit` green.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`, so there was nothing to commit. GitHub Pages deployed 9ecf87a at 10:30 UTC, status success. It carries the link previews, backlog 18c, 19 and 21 and the photo labels.
- Live check NOT done, sixth night: studwise.ai is refused by this run's network and the page reader's permission request went unanswered. The evidence is the Pages deploy status plus Quality's walk of the same built files.
- Server: no change under `supabase/` since 5d3e9fc. `ai` and `receipts-in` are version 21 and ACTIVE. Migrations: none new; the project's latest for this app is still `ai_budget`. Nothing deployed, nothing applied.
- Phones: `src/` has changed since update 1550699f, but the EXPO_TOKEN request is still PENDING, so `company/board/app-update-request.md` was not changed. The last run of the workflow is still the failed one of 2026-12-14. Whether the secret now exists cannot be read from this run.
- No store build was started.

**Site Reliability**
- Supabase project status: healthy. Health checks: no issue.
- Logs, last 24 hours: about 150 lines, no error or warning line. One short visit around 06:00 UTC: sign-in, workspace, sign requests and the AI budget checks all answered with success, and two function calls answered with success.
- `receipts-in` version 21 has still not been seen answering a live call.
- No incident opened.

**Left for later**
- The live walk of studwise.ai and the web app.
- The over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: two things still wait for the CEO: the EXPO_TOKEN secret (phones are on the 2026-12-09 update; everything since is on the web only), and allowing studwise.ai for scheduled runs so the live site can be checked. Six nights without a look at the live site.
- Report: the office page has not been updated by any shift since it was added; see the note at the top of this entry.
- Quality / next Release: keep reading the function log for the first call to `receipts-in`. A boot error there means: undo as written in releases.md (2026-12-15).
- Next Release shift: when the secret exists, replace the line in the request file (what changed since 1550699f, plus the date) to publish.
- Commits this shift: 1 (limit 6).

## 2026-12-18 (mode: build)

Note: the tool that attaches the repository was again not offered to this run; the checkout in place had push access.
Office: the seats of Release Manager and Site Reliability were updated this shift, with the artifact database tool this run was offered (the same one Quality used tonight; OFFICE.md still names it differently). MODE is build, so orders are the Product shift's to read; none was touched and none was finished here.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at ed1ae19: 461 tests green, `npx tsc --noEmit` green.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`, so there was nothing to commit. GitHub Pages deployed ed1ae19 at 10:36 UTC, status success. It carries backlog 29 with the focus fix, backlog 26 in the web app, the password page sentence and the structured data.
- Live check NOT done, seventh night: studwise.ai is refused by this run's network and the page reader's permission request went unanswered. So it is not confirmed from here that the live signing page shows the new card (Quality asked). The evidence is the Pages deploy status plus Quality's walk of the same built files.
- Server: no change under `supabase/` since 5d3e9fc. `ai` and `receipts-in` are version 21 and ACTIVE. Migrations: none new; the project's latest for this app is still `ai_budget`. Nothing deployed, nothing applied.
- Phones: `src/` has changed since update 1550699f (now also backlog 26), but the EXPO_TOKEN request is still PENDING, so `company/board/app-update-request.md` was not changed. The last run of the workflow is still the failed one of 2026-12-14. Whether the secret now exists cannot be read from this run.
- No store build was started.

**Site Reliability**
- Supabase project status: healthy. Health checks: no issue.
- Logs, last 24 hours: about 100 lines, no error line. Two warning lines, both notices from the platform's own sign-in service about its settings, not from this app. No request reached the API or any function in the window.
- `receipts-in` version 21 has still not been seen answering a live call.
- No incident opened.

**Left for later**
- The live walk of studwise.ai and the web app.
- The over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: two things still wait for the CEO: the EXPO_TOKEN secret (phones are on the 2026-12-09 update; everything since is on the web only), and allowing studwise.ai for scheduled runs so the live site can be checked. Seven nights without a look at the live site.
- Report: nobody used the API or a function in the last 24 hours.
- Quality / next Release: keep reading the function log for the first call to `receipts-in`. A boot error there means: undo as written in releases.md (2026-12-15).
- Next Release shift: when the secret exists, replace the line in the request file (what changed since 1550699f, plus the date) to publish.
- Commits this shift: 1 (limit 6).

## 2026-12-21 (mode: build)
Run notes: the repository was already cloned in the workspace (the add-repo tool was not offered), so the clone was used; it was on a detached head and was moved to `main` and pulled. No `company/PAUSED`.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at 059c9a8: 499 tests green, `npx tsc --noEmit` green.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`; nothing to commit. Carries site notes to quote, photo reading, plan notes, roof additions and the 44 point section button.
- Live check NOT done, eighth night: studwise.ai is refused by this run's network (HTTP 403 from the proxy), and the Pages status call is refused too.
- Server: no change under `supabase/` since 5d3e9fc; no migration. Nothing deployed.
- Phones: `src/` changed since update 1550699f, but the EXPO_TOKEN request is still PENDING, so `app-update-request.md` was not changed. The last workflow run visible is still the failure of 2026-12-14 (the run list is not readable beyond that from here).
- No store build was started.

**Site Reliability**
- Supabase project: ACTIVE_HEALTHY. Edge functions `ai` and `receipts-in` still version 21, ACTIVE. No incident opened.

**Left for later**: the live walk of studwise.ai; the over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: still waiting on the CEO: the EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Eight nights without a look at the live site.
- Office not updated: no artifact tools in this run.
- Commits this shift: 1 (limit 6).

## 2026-12-22 (mode: build)
Run notes: the repository was already cloned in the workspace (the add-repo tool was not offered); `main` pulled, `npm install` run. No `company/PAUSED`.

**Release Manager**
- Gate: Quality logged no BLOCKER. `main` at b192625: 525 tests green, `npx tsc --noEmit` clean.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`; nothing to commit. Carries the learning-pill gate, the reset page words and password rule, and the screen-reader answer.
- Live check NOT done, ninth night: studwise.ai is refused by this run's network (HTTP 403 from the proxy).
- Server: no change under `supabase/` and no new migration. Nothing deployed.
- Phones: `src/` changed since update 1550699f, but the EXPO_TOKEN request is still PENDING, so `app-update-request.md` was not changed. Last visible workflow run is still the failure of 2026-12-14.
- No store build was started.

**Site Reliability**
- Supabase project ACTIVE_HEALTHY. Edge functions `ai` and `receipts-in` still version 21, ACTIVE. Security advisors read: same findings as the last Quality shift, nothing new. No incident opened.

**Left for later**: the live walk of studwise.ai; the over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: still waiting on the CEO: the EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Nine nights without a look at the live site.
- Office: seats for Release Manager and Site Reliability updated. No CEO orders open.
- Commits this shift: 1 (limit 6).

## 2026-12-24 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), pulled `main`, `npm install` done. No `company/PAUSED`. Quality log: no BLOCKER.

**Release Manager**
- `npm test` 546 passed (52 files); `npx tsc --noEmit` clean.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`; nothing to commit. Carries backlog 4, 15 and 16.
- Live check NOT done, tenth night: studwise.ai is refused by this run's network (HTTP 403 from the proxy); the Pages API is refused too.
- Server: no change under `supabase/`, no new migration. Nothing deployed.
- Phones: `src/` changed since update 1550699f, but the EXPO_TOKEN request is still PENDING, so `app-update-request.md` was not changed. Last visible workflow run is still the failure of 2026-12-14 (listing works; its network cannot reach Expo).
- No store build was started.

**Site Reliability**
- Supabase project ACTIVE_HEALTHY. Edge functions `ai` and `receipts-in` still version 21, ACTIVE. No incident opened.

**Left for later**: the live walk of studwise.ai; the over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: still waiting on the CEO: the EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Ten nights without a look at the live site.
- Office: seats for Release Manager and Site Reliability updated. No CEO orders open.
- Commits this shift: 1 (limit 6).

## 2026-12-25 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), pulled `main`, `npm install` done. No `company/PAUSED`. Quality log: no BLOCKER.

**Release Manager**
- `npm test` 571 passed (54 files); `npx tsc --noEmit` clean.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`; nothing to commit.
- Live check NOT done, eleventh night: studwise.ai is refused by this run's network (HTTP 403 from the proxy).
- Server: deployed `ai` version 22 (model tiers, backlog item from the CEO request of 2026-12-24). No migration. Source read back from the project equals the repository; sign-in check kept on.
- Phones: EXPO_TOKEN request still PENDING, so `app-update-request.md` unchanged. Last workflow run is still the failure of 2026-12-14.
- No store build was started.

**Site Reliability**
- Supabase project ACTIVE_HEALTHY; health advisors empty. `ai` version 22 and `receipts-in` version 21 ACTIVE. No incident opened.

**Left for later**: live walk of studwise.ai; confirming a 'fast' call by the next ai_spend row; the over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: server change shipped (`ai` v22, undo in releases.md). Still waiting on the CEO: EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Eleven nights without a look at the live site.
- Office: seats for Release Manager and Site Reliability updated. No CEO orders open.
- Commits this shift: 1 (limit 6).

## 2026-12-26 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), `main` pulled, `npm install` done. No `company/PAUSED`. Quality log: no BLOCKER.

**Release Manager**
- `npm test` 578 passed (55 files); `npx tsc --noEmit` clean.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app`; nothing to commit.
- Live check NOT done, twelfth night: studwise.ai is refused by this run's network.
- Server: nothing changed since `ai` version 22; no migration. Nothing deployed.
- Phones: EXPO_TOKEN request still PENDING, so `app-update-request.md` unchanged. Last workflow run is still the failure of 2026-12-14.
- No store build was started.

**Site Reliability**
- Project ACTIVE_HEALTHY; health advisors empty. `ai` v22 and `receipts-in` v21 ACTIVE.
- Function logs, last 24 hours: 3 answers with 200 and one 502 (a single `ai` call that ran about 9 seconds, around 00:14 UTC), not repeated. No incident opened; look again next shift.
- Performance advisors: same kind of notes as before (indexes, row-level-security wording); no action.

**Left for later**: live walk of studwise.ai; confirming a 'fast' call by an ai_spend row; the over-the-air update for phones (waits for the secret); the single 502.

**Next shift must know**
- Report: still waiting on the CEO: EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Twelve nights without a look at the live site.
- Office: seats for Release Manager and Site Reliability updated. No CEO orders open.
- Commits this shift: 1 (limit 6).

## 2026-12-27 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), `main` pulled, `npm install` done. No `company/PAUSED`. Quality log: no BLOCKER.

**Release Manager**
- `npm test` 581 passed (56 files); `npx tsc --noEmit` clean.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app` (backlog 12 part 1 was already built in); nothing to commit.
- Live check NOT done, thirteenth night: studwise.ai is refused by this run's network (so is the Pages API and the Actions API).
- Server: nothing changed since `ai` version 22; no migration. Nothing deployed.
- Phones: EXPO_TOKEN request still PENDING, so `app-update-request.md` unchanged. Last workflow run is still the failure of 2026-12-14.
- No store build was started.

**Site Reliability**
- Project ACTIVE_HEALTHY; health advisors empty. `ai` v22 and `receipts-in` v21 ACTIVE.
- Function logs, last 24 hours: no entries at all, so no errors; the single 502 of 2026-12-26 did not repeat. No incident opened.

**Left for later**: live walk of studwise.ai; confirming a 'fast' call by an ai_spend row; the over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: still waiting on the CEO: EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Thirteen nights without a look at the live site.
- Office: seats for Release Manager and Site Reliability updated. No CEO orders open.
- Commits this shift: 1 (limit 6).


## 2026-12-28 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), `main` pulled, `npm install` done. No `company/PAUSED`. Quality log: no BLOCKER.

**Release Manager**
- `npm test` 586 passed (57 files); `npx tsc --noEmit` clean.
- Web: `node scripts/build-web-hosted.mjs` produced exactly the files already in `docs/app` (backlog 30 was already built in); nothing to commit.
- Live check NOT done, fourteenth night: studwise.ai is refused by this run's network.
- Server: nothing changed since `ai` version 22; no migration. Nothing deployed.
- Phones: EXPO_TOKEN request still PENDING, so `app-update-request.md` unchanged.
- No store build was started.

**Site Reliability**
- Project health advisors empty. `ai` v22 and `receipts-in` v21 ACTIVE.
- Function logs, last 24 hours: no entries, so no errors. No incident opened.

**Left for later**: live walk of studwise.ai; confirming a 'fast' call by an ai_spend row; the over-the-air update for phones (waits for the secret).

**Next shift must know**
- Report: still waiting on the CEO: EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Fourteen nights without a look at the live site.
- Office: no seat file exists in the repository to update; no CEO orders open.
- Commits this shift: 1 (limit 6).
