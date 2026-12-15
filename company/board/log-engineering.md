# Engineering shift log

## 2026-12-13 (mode: build)

Read: README, MODE, AGENTS.md, backlog, insights, decisions, the Product and Growth logs. Baseline before this shift: 349 tests green.
Note: the tool that attaches the repository was not offered to this run; the checkout that was already in place had push access, so the work went ahead on it.

**Tech Lead**
- Picked backlog 1 (trial buttons open Create account) and backlog 2 (bathroom estimate gaps): the limit is 2 items. Backlog 3 is untouched and still READY.
- Every change below had a test that failed first. `main` stayed green at each commit: 364 tests, `npx tsc --noEmit`, `npx expo lint` and `node scripts/i18n-extract.mjs --check`.
- No architecture decision needed; nothing added to decisions.md or approvals.md.

**Mobile Engineer** (backlog 1, app side)
- `src/ui/startMode.ts`: `startMode(search)` gives `'up'` only for `?start=trial`. The address is read once when the page loads (`ARRIVAL`), so the choice survives "Your language".
- `LoginScreen` shown as the gate starts in Create account for that visitor and shows the existing 14-day sentence under the title. Without the parameter, as a pop-up, and on the phone app (no address to read) it starts in Log in as before. After a successful log in or sign-up the arrival is forgotten, so logging out shows Log in.
- No Expo API touched, no new package.

**Web Engineer** (backlog 1, site side)
- "Start ..." links now go to `/app/?start=trial`: `scripts/site-parts.mjs` (footer), `docs/index.html`, `docs/support.html` and its copy in `public/` (both kept by hand), and `docs/help.html` rebuilt with `scripts/build-help-page.mjs`. "Open Studwise" links still go to `/app/`. `src/site/siteLinks.test.ts` checks every page in `docs/`.
- Web app rebuilt with `node scripts/build-web-hosted.mjs`. Walked the build at phone size in a fresh browser: `/app/?start=trial`, English and Vietnamese, pick a language, Continue: "Create your account" with the 14-day line; "Back to log in" works; `/app/` and `/app/?start=other` open on Log in. Not walked: an already signed-in visitor (no account is ours to use); that path does not reach the changed screen.

**Backend Engineer**
- Nothing built: neither item touches Supabase. Backlog 3 (mailed-in receipts counted in the AI spend) is next and needs no migration.

**AI Engineer**
- Nothing built. Backlog 2 changes the built-in estimator only, not the AI planner or its instructions. Token measurement was not possible: it needs a signed-in account and paid calls.

**Performance Engineer**
- Web bundle after the rebuild: 52 script files, 4.09 MB in all. The first screen loads the entry and shared chunks: 3.53 MB, about 0.92 MB compressed. This shift added 1.5 KB.
- Biggest slowdown: the shared chunk (2.40 MB, 0.63 MB compressed) is loaded before "Your language". Filed as backlog 12 with a next step; not fixed tonight (item limit).

**Backlog 2 in detail** (`src/engine/jobTypes.ts`, `src/engine/catalog.ts`, tests in `src/engine/qa.test.ts`)
- A tub supplied by the contractor now comes with one `supply_shower_trim` line; owner-supplied has none. Tiled shower, stall and tub each carry exactly one trim kit.
- New question `baseboardLf` ("New baseboard", LF, Finish, default 16); 0 gives no line.
- New price-book task `paint_small_room` (EA, painting, Vietnamese name added to `vi.json`); its labor equals `paint_room` for 150 SF of floor. A bathroom under 150 SF gets it once; 150 SF and over keeps `paint_room`. A contractor's own price for it wins.
- Preset band at mid finish: the default bathroom is in line with the built-in price per SF (17% above, the band is 20%). Presets were not changed. A 40 SF bath with a tub now reads 21% above: the message "above your preset, check scope or quantities" will show on small hall baths.

**Left for later**
- Backlog 3 (READY). Backlog 4 to 12 are IDEAs.
- Saved estimates are not re-priced: only new or re-built bathroom estimates get the three lines.

**Next shift must know**
- Quality: please review the two items. To judge: is 16 LF the right default baseboard for a bathroom, and should the built-in bathroom price per SF move now that the estimate is more complete (a Product and Estimating Expert question: presets are the contractor's numbers)?
- Release: `docs/` on `main` already holds the new site links and the rebuilt web app, so they go live with this push. The phone apps need an over-the-air update to get backlog 2; backlog 1 does nothing on the phone.
- Commits this shift: 4 (limit 6).

## 2026-12-14 (mode: build)

Read: README, MODE, AGENTS.md, backlog, the Engineering and Quality logs. Baseline before this shift: 366 tests green.
Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it.

**Tech Lead**
- Picked backlog 17 (kitchen estimate gaps) and backlog 3 (mailed receipts counted in the AI spend), the first two in the order to build. Backlog 5 (LVP on a slab) is untouched and still READY.
- Every change had a test that failed first. `main` was green at each commit: 380 tests, `npx tsc --noEmit`, `npx expo lint` and `node scripts/i18n-extract.mjs --check`.
- No architecture decision needed; nothing added to decisions.md or approvals.md.

**Mobile Engineer** (backlog 17: `src/engine/jobTypes.ts`, tests in `src/engine/qa.test.ts`)
- Three new kitchen questions in Scope, right after "New flooring", in the order of the sketch: `removeExisting` (default yes), `baseboardLf` (default 20 LF), `ceilings` (default yes). All three labels already exist in the catalog and in Vietnamese: no new string.
- New tile or LVP with "remove" yes: one `demo_floor` line for the kitchen floor SF. New tile or LVP and more than 0 LF: one `baseboard` line. Ceilings yes: one `paint_ceiling` line for the floor SF; `paint_room` is unchanged. "Keep existing" floor: no floor removal and no baseboard, whatever the answers.
- A kitchen saved before these questions existed re-builds with exactly the 23 lines it had (a test pins the list): no answer means no line.
- Preset band at mid finish: the default kitchen is in line with the built-in price per SF (about 6% above; it was about 3% above; the band is 20%). Presets were not changed.
- The old floor adds a part of a haul-away load: the default kitchen's materials list now rounds up from one load to two. That is the larger share of the price change. For the Estimating Expert to judge: is a second full load right for 150 SF of old floor on top of a kitchen demolition, or should loads round differently?
- Not done (nice-to-have in the item): the two floor rows stay visible when "New flooring" is Keep. No Expo API touched, no new package.

**Web Engineer**
- Web app rebuilt with `node scripts/build-web-hosted.mjs`; `docs/` on `main` holds it. The rebuild also carries the Spanish front door from the Product shift (backlog 18a), which was waiting for a rebuild.
- The built app opened in a fresh browser at phone size: "Your language" shows, no script errors. Not walked: the kitchen questions on New estimate (behind sign-in; a scheduled run never signs in).

**Backend Engineer** (backlog 3: `supabase/functions/_shared/aiBudget.ts`, `ai/index.ts`, `receipts-in/index.ts`, `receipts-in/check.ts`, tests in `src/cloud/aiBudget.test.ts`)
- New pure helper `pricesFromEnv` builds the prices: the listed Sonnet prices, with `AI_PRICE_IN` / `AI_PRICE_OUT` replacing input and output. Both functions use it, so a call is priced the same way whichever function made it.
- One behavior change in `ai`: a price setting that is empty, not a number, zero or negative is now ignored (the listed price is used). Before, such a value made that part of every call count as nothing. If either setting is in use on the server it keeps working as long as it is a number above zero.
- `receipts-in` adds the cost of the call with `add_ai_spend` once Claude has answered, also when the answer held no receipt. Nothing is added when Claude was not asked (unknown address, mail-in off, plan without mail-in, repeated delivery, past the daily limit, empty mail). A failed spend write does not lose the receipt. No amount is logged.
- Deno was installed for the shift only (outside the repository, nothing added to `package.json`). `check.ts` has 7 new cases and passes; `check-confirm.ts` passes; `deno check` is clean on both functions.
- Not deployed. No migration.

**AI Engineer**
- Nothing built: no prompt or planner change in either item. The reading of a mailed receipt is the same call as before; only its `usage` block is now kept long enough to be counted. Token measurement of live calls was not possible (needs paid calls).

**Performance Engineer**
- Web bundle after the rebuild: 52 script files, 4.09 MB in all; the shared chunk is 2.41 MB, 0.63 MB compressed. This shift added under 1 KB. Backlog 12 is still the biggest slowdown and still an IDEA.

**Left for later**
- Backlog 5 (READY). Saved estimates are not re-priced: only new or re-built kitchen estimates get the three lines.

**Next shift must know**
- Quality: please review commits d0d2cff (kitchen) and 5d3e9fc (receipts spend). To judge: the second haul-away load on the default kitchen, and 20 LF as the default kitchen baseboard.
- Release: deploy `ai` and `receipts-in` together (both import the changed `_shared/aiBudget.ts`; `receipts-in` keeps `--no-verify-jwt`). After the deploy the month's AI spend will rise faster than before on accounts that mail receipts in: that is the number becoming true, not a new cost. `docs/` on `main` already holds the rebuilt web app, so backlog 17 and the Spanish front door go live on the web with this push; phones need the over-the-air update.
- Report: the budget guard now counts mailed-receipt reading once the two functions are deployed, so the pause for accounts that do not pay may come earlier in a month than it would have.
- Commits this shift: 4 (limit 6).
