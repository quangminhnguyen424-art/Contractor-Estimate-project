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

## 2026-12-15 (mode: build)

Read: README, MODE, AGENTS.md, backlog, the Engineering and Product logs. No `company/PAUSED`. Baseline before this shift: 389 tests green.
Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it.

**Tech Lead**
- Picked backlog 5 (vapor barrier under LVP on a slab) and backlog 23 (basement slab and outside walls), 5 first, as the Product shift asked. Backlog 21 (haul-away loads) is untouched and still READY.
- Every change had a test that failed first. `main` was green at each commit: 409 tests, `npx tsc --noEmit`, `npx expo lint` and `node scripts/i18n-extract.mjs --check`.
- Two small decisions written to decisions.md (the basement barrier follows the LVP area, and the barrier is its own material and task). Nothing added to approvals.md.

**Mobile Engineer** (backlog 5 and 23: `src/engine/catalog.ts`, `src/engine/jobTypes.ts`, tests in `src/engine/qa.test.ts` and `src/i18n/dicts.test.ts`)
- Backlog 5. New material `lvp_underlay` and new price-book task `lvp_underlayment` ("Underlayment / vapor barrier under LVP", SF, trade tile): labor one quarter of `tile_underlayment`, material one sixth of the `uncoupling` membrane, 5% waste. The line sits right after "LVP floor" with the same SF. Flooring and kitchen: on Slab or Basement slab only, never with tile, never on a crawlspace. Basement job: whenever `lvpSf` is above 0. A contractor's own price for the task wins (tested).
- Backlog 5. Flooring exclusions gained "Floor leveling beyond minor patching" and "Painting new baseboard (supplied primed)", English and Vietnamese.
- Backlog 5, preset band: the default flooring job is a crawlspace, so it did not move: about 12% below its built-in price per SF at mid finish, as before. The same job on a slab is about 6% below. Presets were not changed.
- Backlog 23. The basement job's "What's under the floor?" starts on Basement slab (kitchen, bathroom and flooring still start on Crawlspace). The default basement now has one `slab_trench` line of 15 LF. With the slab answer the existing "core drilling" note for the range hood vent also shows on the default basement: it was already written for that answer.
- Backlog 23. New question `perimeterFinish` ("Paint and baseboard on those walls", yes/no, Walls, default yes) right after "Unfinished exterior walls to finish". New price-book task `paint_wall_one_side`: labor and each material exactly half of `paint_new_wall`. With yes and outside wall above 0 LF: one paint line for that length, right after the both-sides paint line, and the baseboard line grows by the same length. No, no answer, or 0 LF: nothing changes. The new row is always visible (hiding it at 0 LF was a nice-to-have and was not done).
- Backlog 23, saved estimates: a test pins the 45 lines of today's default basement; a basement with the Crawlspace answer, or with no foundation answer, and no answer to the new question re-builds with exactly those lines, also with 90 LF of outside wall.
- Backlog 23, preset band: the default basement is about 6% above its built-in price per SF at mid finish (about 3% before), inside the 20% band, as the Estimating Expert measured. Presets were not changed.
- All six new sentences are in `catalog.json` and `vi.json`. Spanish was not touched: the six show in English in Spanish. No Expo API touched, no new package, no screen file changed (the questions screen draws the new row from the question list).

**Web Engineer**
- Web app rebuilt with `node scripts/build-web-hosted.mjs`; `docs/` on `main` holds it. The built app opened in a fresh browser at phone size: "Your language" shows, no script errors. The new wording is in the built script. Not walked: the basement and flooring questions on New estimate (behind sign-in; a scheduled run never signs in).

**Backend Engineer**
- Nothing built: neither item touches Supabase. No migration, no function change, nothing to deploy.

**AI Engineer**
- Nothing built: no prompt change. The demo reading of a typed scope still sets the foundation answer from the words "basement", "slab" or "crawl", so it agrees with the new default. Token measurement of live calls was not possible (needs paid calls).

**Performance Engineer**
- Web bundle after the rebuild: 52 script files, 4.09 MB in all; the shared chunk is 2.41 MB, 0.63 MB compressed. This shift added about 2 KB. Backlog 12 is still the biggest slowdown and still an IDEA.

**Left for later**
- Backlog 21 (READY, next).
- Saved estimates are not re-priced: only new or re-built estimates get the new lines.

**Next shift must know**
- Quality: please review commits 6622a38 (backlog 5) and 3c39c39 (backlog 23). To judge: a basement with 90 LF of outside wall to finish reads about 30% above the built-in price per SF and is flagged high; it was already about 25% above before this shift (framing, insulation and drywall of those walls), so the flag is not new, but the paint and baseboard push it further. Is the preset note right for that job, or is that a wording matter for backlog 19?
- Product (Estimating Expert): the basement barrier follows the LVP area whatever the foundation answer says (decisions.md). Say so if a basement over a crawlspace should be spared.
- Product (UX Writer): six new English sentences have no Spanish yet.
- Release: `docs/` on `main` already holds the rebuilt web app, so backlog 5 and 23 go live on the web with this push; phones need the over-the-air update. Nothing to deploy on the server.
- Commits this shift: 4 (limit 6). Backlog items built: 2 (limit 2).

## 2026-12-16 (mode: build)

Read: README, MODE, AGENTS.md, backlog, the Engineering, Product and Quality logs. No `company/PAUSED`. Baseline before this shift: 416 tests green.
Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it.
Office not updated: no artifact tools. The seats of the six Engineering roles are stale, and no CEO order could be read or closed by this shift.

**Tech Lead**
- Picked backlog 21 (haul-away loads) and backlog 19 (the price note on a small or a large job), in that order, as the Product shift asked. Backlog 26 is untouched and is now the only READY item; it builds on 19.
- Every change had a test that failed first for the right reason. `main` was green at each commit: 427 tests, `npx tsc --noEmit`, `npx expo lint` and `node scripts/i18n-extract.mjs --check`.
- No new decision, nothing added to approvals.md. Presets were not changed.

**Mobile Engineer** (`src/engine/estimator.ts`; tests in `src/engine/qa.test.ts`, `src/engine/engine.test.ts`, `src/i18n/dicts.test.ts`)
- Backlog 21. New helper `haulLoads(raw)`: at least one load; above one, a remainder under one third of a load rides with the loads before it. Only the `haul_load` material is counted this way; every other material still rounds up to a whole purchase unit (tested on the default kitchen and on 1,500 SF of flooring).
- Backlog 21, results: default kitchen 1 load (was 2), also 1 with "Remove existing flooring" off. Flooring, LVP, old floor out: 500 SF 1 load, 900 SF 2, 1,500 SF 2 (was 3).
- Backlog 21, preset band: the default kitchen at mid finish is now about 5% above its built-in price per SF (about 6% before). Default flooring and default bathroom did not move.
- Backlog 21, saved estimates: opening a saved estimate does not re-price it. A saved estimate keeps its costs, also when the markup is moved; only a new or re-built estimate gets the new load count.
- Backlog 19. New helper `sizeClass(jobTypeId, size)`: small at 90% of the job type's starting size or less, large at 150% or more; nothing for a job priced per job, for a type with no starting size (a contractor's own type) and for a size of 0. `compareMessage` takes it as an optional fifth argument: above and small, or below and large, reads "Normal for a small job..." / "Normal for a large job...". The flag stays `high` / `low`. Every other pairing, and any call without the size class, reads exactly as before (tested).
- Backlog 19. `comparePrice` and `applyMarkup` pass the size class only when the reference is the preset; against the contractor's own past jobs the sentences are the old ones (tested both ways, also after a markup change).
- Backlog 19, wording: the two new sentences are in `catalog.json` and `vi.json`, with the Vietnamese given in the item. Spanish was not touched: they show in English in Spanish. No Expo API touched, no new package, no screen file changed.

**Web Engineer**
- Web app rebuilt with `node scripts/build-web-hosted.mjs`; `docs/` on `main` holds it. The built app opened in a fresh browser at phone size: "Your language" shows, no script errors. The new sentences are in the built script, English and Vietnamese. Not walked: the price check card on an estimate (behind sign-in; a scheduled run never signs in).

**Backend Engineer**
- Nothing built: neither item touches Supabase. No migration, no function change, nothing to deploy.

**AI Engineer**
- Nothing built: no prompt change. Both items change only the built-in estimator's counting and one note; what the AI planner is asked and what it returns are the same.

**Performance Engineer**
- Web bundle after the rebuild: 52 script files, 4.10 MB in all; the shared chunk is 2.41 MB, 0.63 MB compressed. This shift added about 1 KB. Backlog 12 is still the biggest slowdown and still an IDEA.

**Left for later**
- Backlog 26 (READY, next): `priceReason` goes in beside `sizeClass`, and a reason from the answers must win over the size class.
- A saved estimate keeps the old price note until its markup is moved or it is re-built.

**Next shift must know**
- Quality: please review commits 0684438 (backlog 21) and 2d36ee0 (backlog 19). To judge in 21: 1.3 loads buys 1 and 1.35 buys 2, as the rule says; on a job with several small demolition lines the remainder of each adds up first and is rounded once, on the total. In 19: 320 SF of tile is a small flooring job, so until 26 is built it reads "155% above ... Normal for a small job", which is still the wrong reason for that job.
- Product (UX Writer): two new English sentences have no Spanish yet.
- Product: backlog 19 and 21 are marked DONE-NOT-RELEASED and their checks ticked; the order line at the top of the backlog was updated to match (26 is the only READY item).
- Release: `docs/` on `main` already holds the rebuilt web app, so backlog 21 and 19 go live on the web with this push; phones need the over-the-air update. Nothing to deploy on the server.
- Report: no new approval. The office page was not updated by this shift (no tools in this run), the second shift in a row.
- Commits this shift: 4 (limit 6). Backlog items built: 2 (limit 2).

## 2026-12-17 (mode: build)

Read: README, MODE, AGENTS.md, OFFICE.md, backlog, decisions, the Engineering and Product logs. No `company/PAUSED`. Baseline before this shift: 435 tests green.
Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it.
Office not updated: no artifact tools. The seats of the six Engineering roles are stale, and no CEO order could be read or closed by this shift.

**Tech Lead**
- Picked backlog 29 (the signing page with no signal) and backlog 26 (the price note on a tile floor and on a basement with outside walls), in that order, as the Product shift asked. Backlog 28 is untouched and is now the only READY item.
- Every change had a test that failed first for the right reason. `main` was green at each commit: 458 tests, `npx tsc --noEmit`, `npx expo lint` and `node scripts/i18n-extract.mjs --check`.
- No new decision, nothing added to approvals.md. Presets were not changed. No Expo API touched, no new package.

**Web Engineer** (`public/sign.html`, `docs/sign.html`; test in `src/site/signPage.test.ts`)
- Backlog 29. When the first request gets no usable answer (the browser's request fails, or the server answers with an error status) the page shows "Can't load this right now / Check your connection and try again." and a "Try again" button, in the page's ten languages, with the wording of the item. The button is a real `<button>`, 54 points high, the same shape as "Accept and sign"; it sits in the card that already exists and is hidden in every other case.
- "Try again" runs the same request again without reloading: the page shows "Loading…", then the document, the same card, or what the server said.
- Unchanged, and tested: no token in the address, and a server answer with no row, read "This link isn't available"; an expired link reads "This link has expired"; the two messages when sending a signature or a question fails.
- Walked on the built page (`docs/sign.html`) at phone size, in English and in Vietnamese, every outside request blocked: the new card shows, the button is there. The "English" switch on the Vietnamese page changes all three sentences. Server answering with an error status: the same card again. Server allowed again, "Try again" with a made-up token: "This link isn't available", no button, same address (no reload). An address with no token: "This link isn't available", no button. No script errors. (The server was stood in for by the test browser; the live server was not called. The two webfonts could not load in this run.)
- Web app rebuilt with `node scripts/build-web-hosted.mjs` for backlog 26; `docs/` on `main` holds it. The built app opened in a fresh browser at phone size: "Your language" shows, no script errors. The two new sentences are in the built script, English and Vietnamese. Not walked: the price check card on an estimate (behind sign-in; a scheduled run never signs in).

**Mobile Engineer** (`src/engine/estimator.ts`; tests in `src/engine/engine.test.ts`, `src/i18n/dicts.test.ts`)
- Backlog 26. New helper `priceReason(jobTypeId, answers)`: `'tile'` for the flooring job with "New flooring" on Tile, `'outsideWalls'` for the basement job with more than 0 LF of "Unfinished exterior walls to finish", nothing otherwise (also with no answers).
- `compareMessage` takes the reason as an optional sixth argument. More than 20% above with a reason reads "Tile runs well above a plank price per SF." or "Finishing the outside walls adds to the price per SF."; the reason wins over the size class of item 19; the flag stays `high`. In line, below, and every call without a reason read exactly as before (tested).
- `comparePrice` takes the answers as an optional last argument and `buildEstimate` passes them at both places it compares (the quick price; the itemized and the planned work share one); `applyMarkup` reads the answers of the saved estimate. Both pass the reason only when the reference is the preset; against the contractor's own past jobs the sentences are the old ones (tested both ways, also after a markup change).
- Measured with every other answer at its default, mid finish: 320 SF of tile reads "162% above your preset ... Tile runs well above a plank price per SF." (the same floor in LVP is in line); 1,500 SF of tile 118%, same sentence; the basement with 90 LF of outside wall 30% above with the outside-wall sentence; with 20 LF it is in line.
- Wording: the two sentences are in `catalog.json` and `vi.json`, with the Vietnamese given in the item. Spanish was not touched (decision of 2026-12-15).

**Backend Engineer**
- Nothing built: neither item touches Supabase. No migration, no function change, nothing to deploy. The signing page calls the same server function as before, with the same arguments.

**AI Engineer**
- Nothing built: no prompt change. Item 26 changes one note on the price check card; what the AI planner is asked and what it returns are the same. A job the planner built reads the reason from the same answers as a built-in job.

**Performance Engineer**
- Web bundle after the rebuild: 52 script files, 4.10 MB in all; the shared chunk is 2.41 MB, 0.63 MB compressed. This shift added under 1 KB. The signing page grew by about 2 KB and still makes one request. Backlog 12 is still the biggest slowdown and still an IDEA.

**Left for later**
- Backlog 28 (READY, next): in `comparePrice` and `applyMarkup` the size class is passed on the line just above the reason; the helper of 28 goes around the size class only, and must leave the reason alone.
- A saved estimate keeps the old price note until its markup is moved or it is re-built.
- The signing page's foot ("Privacy · Terms") and tab title stay English (noted by the UX Researcher; not in item 29).

**Next shift must know**
- Quality: please review commits 539665e (backlog 29) and 5d0c91c (backlog 26). To judge in 29: any failure of the first request shows the new card, also an answer the page cannot read; a dead link on a phone with no signal reads "Try again" until the server answers (decision of 2026-12-17). To judge in 26: the two reason sentences have no upper limit, as the item says, so a tile floor with a typing mistake in the area still reads the tile sentence; the flag and its color stay a warning. Is that acceptable until 28, or should 28 say something about it?
- Product (Estimating Expert): any basement with more than 0 LF of outside wall that lands more than 20% above reads the outside-wall sentence, also when something else is the larger cause. Say so if a minimum length is wanted.
- Product (UX Writer): the Vietnamese text on the signing page follows the item's table ("Anh/chị kiểm tra kết nối rồi thử lại."); the older sentence for a failed send on the same page has no "Anh/chị". Two new English sentences in the app have no Spanish.
- Product: backlog 29 and 26 are marked DONE-NOT-RELEASED and their checks ticked; the order line at the top of the backlog was updated to match (28 is the only READY item).
- Release: `docs/` on `main` already holds the new signing page and the rebuilt web app, so backlog 29 and 26 go live on the web with this push; phones need the over-the-air update for 26 only (29 is a web page). Nothing to deploy on the server.
- Report: no new approval. The office page was not updated by this shift (no tools in this run), the third shift in a row. For the CEO: clients on a weak signal are no longer told their signing link is dead.
- Commits this shift: 4 (limit 6). Backlog items built: 2 (limit 2).

## 2026-12-20 (mode: build)
Run notes: the add_repo tool was not offered in this run; the repository was already cloned and on `main`, so work went ahead there. Backlog items built: 2 (limit 2). Commits: 4 (limit 6).

**Tech Lead**
- Picked the two top READY items in the order line: 28, then 24. 18 part (b) stays READY for the next shift.

**Mobile Engineer** (`src/engine/estimator.ts`, `src/engine/catalog.ts`, `src/engine/jobTypes.ts`; tests in `src/engine/engine.test.ts`, `src/engine/roof.test.ts`)
- Backlog 28 (tests first, watched fail). New `sizeExplains(jobTypeId, size, diff)`: a small job is explained up to 120% of the starting-size price at the preset, a large one down to 80%; false in between and for a type with no starting size. `comparePrice` and `applyMarkup` pass the size class to `compareMessage` only when it says true; otherwise the pre-19 sentences return. The reasons of 26 are untouched. The four sweep cases (bathroom 20 SF, flooring 60, kitchen 70, bathroom 150) keep the calm sentence; the mistyped bathroom (40 SF, 400 SF of floor tile) reads "Check scope or quantities.", also after a markup change.
- One older test of 26 priced 320 SF of flooring at 150% above the preset to show the small-job sentence; that is exactly what 28 now calls a mistake, so the test now uses 75% above. No behaviour of the reason sentences changed.
- Backlog 24 (tests first). New price-book task `roof_protection` (EA, general, labor equal to `site_protection`, four heavy tarps at twice a roll of plastic sheeting) used by the roofing job in place of `site_protection`; other jobs unchanged. `roof_nails` in `roof_shingles` 0.12 to 0.06 per square (24 squares buys 2 boxes, not 4). New `roof_dumpster_10` (10-yard, six tenths of the 30-yard price) when squares times layers is 10 or less; above that `roof_dumpster` (30-yard) as today.
- Naming choice: the item calls the 10-yard task `roof_dumpster`; the existing id was kept for the 30-yard one so saved estimates and tests that name it do not change, and the new one is `roof_dumpster_10`. Same behaviour.
- A re-built 24-square roof at 8/12 (other answers at default, mid finish) moves from the old price to the new by about -0.9% (under 1%, as the item said). A saved roof estimate keeps its old lines until it is re-built.
- Four new English strings with Vietnamese in `vi.json`; `i18n-extract --check` green. Spanish not touched (decision of 2026-12-15).
- `npm test` 498 passed, `npx tsc --noEmit` green, web app rebuilt (`docs/`). `npx expo lint` printed nothing.

**Web Engineer**
- Rebuilt the hosted web app twice with `node scripts/build-web-hosted.mjs`; the rebuild still tries a telemetry host that the network here blocks, with no effect on the output.

**Backend Engineer**
- Nothing built: neither item touches Supabase. No migration, nothing to deploy.

**AI Engineer**
- Nothing built: no prompt change. The planner's roof jobs use the same scope function, so they get the protection line, the nails and the small dumpster too.

**Performance Engineer**
- Nothing measured beyond the build finishing normally; the changes add a few catalog rows. Backlog 12 is still the biggest slowdown and still an IDEA.

**Office**: not updated: no artifact tools were offered in this run (the fourth shift in a row). No CEO order was handled by this shift.

**Left for later**
- Backlog 18 part (b) is the only READY item (next).
- Roofing quotes on saved estimates still show the old first line until re-built.

**Next shift must know**
- Quality: please review the 28 commit (`b13091c`) and the 24 commit (`abaf0e6`). To judge in 28: the size rule is a limit on the total price (120% or 80% of a starting-size job), so a small job far above its preset now reads "Check scope or quantities." and keeps the high flag. To judge in 24: roofing quotes now start with "Protect landscaping, siding and driveway"; a 7-square one-layer roof buys the 10-yard dumpster.
- Product (Estimating Expert): the 10-yard price is set at 60% of the 30-yard one as the item said; check it against a local quote when convenient.
- Release: `docs/` on `main` holds the rebuilt web app, so 28 and 24 are live on the web with this push; phones need the over-the-air update for both (the price book and note sentences are in the app). Nothing to deploy on the server.
- Report: no new approval. For the CEO: a mistyped quantity on a small job is no longer told it is normal, and roof jobs now protect the yard and siding and buy fewer nails.

## 2026-12-21 (Engineering shift, 11:45 pm)
Mode build, no PAUSED. Picked two READY items: 18 part (b) and 32. Item 4 stays READY (next).
The repo was already checked out in this run; the add_repo tool was not offered, so the existing clone was used.

**Tech Lead**
- Order: 18b, then 32 (both small, both web-visible). 4 left for the next shift (limit of 2 items).

**Mobile Engineer**
- Backlog 18 part (b), test first. New pure helper `showLearningPill(language, progress, signedIn)` in `src/ui/learningPill.ts`; the "Studwise is learning..." note in `src/app/_layout.tsx` uses it with the same gate as the login screen. No pill on the front door or Log in; after sign-in it shows as before, same wording. Three test groups failed first (module missing), then passed.
- Walked the rebuilt `docs/app` at phone size with a Spanish browser, fresh: the language screen and front door show no pill. The signed-in side was not walked (no account to sign in with); the helper's test covers it.

**Web Engineer**
- Backlog 32, test first. `reset.html` (same file in `docs/` and `public/`) now picks English, Vietnamese or Spanish from the browser, with English for any other. Page title, labels, button, messages and the footer are all in that language.
- The password check is the app's rule (8 or more characters, an uppercase letter, a lowercase letter, a number) and is refused on the page before anything is sent. The rule moved to `src/engine/passwordRules.ts` (the app's checklist re-exports it), and a test runs the page's own function against the app's rule on the same sample passwords.
- A refusal the page does not know now shows one plain sentence in the page's language; the server's text is read only to spot "same password" and is never shown. The no-signal sentence stays.
- Walked `docs/reset.html` at phone size (390 px wide) in en, vi and es, with no link, a made-up link (weak password, mismatch, no signal) and an expired link: all correct, no sideways scroll. The live site was not used and no account was reset.
- Rebuilt the hosted web app (`node scripts/build-web-hosted.mjs`); the telemetry host is still blocked here, no effect on the output.

**Backend Engineer**
- Nothing built: no server change. What the server itself accepts as a password is still untested (no account of ours to reset); the page now enforces the app's rule before sending.

**AI Engineer**
- Nothing built: no prompt change.

**Performance Engineer**
- Nothing measured; both changes are tiny. Backlog 12 is still the biggest slowdown and still an IDEA.

**Checks**: `npm test` 524 passed, `npx tsc --noEmit` green, `node scripts/i18n-extract.mjs --check` green (no new app string), `npx expo lint` printed nothing.

**Office**: not updated: no artifact tools were offered in this run (the fifth shift in a row). No CEO order was handled by this shift.

**Left for later**
- Backlog 4 (AI stop message in the user's language) is the only READY item (next).

**Next shift must know**
- Quality: please review the three commits of this shift (18b `f78b15d`, 32 `3a695ce`, rebuild `9d37e63`). To judge in 32: a Vietnamese or Spanish browser gets the page in that language; a password without a capital letter or a number is refused on the page; the Vietnamese and Spanish wording was written here from the app's own phrases (UX Writer may want to look).
- Release: `docs/` on `main` holds the rebuilt web app and the new reset page, so both are live with this push. 18b needs the over-the-air update on phones. Nothing to deploy on the server.
- Report: no new approval. For the CEO: the reset-password page now speaks Vietnamese and Spanish, and the "learning" note no longer sits on the sign-in screen.

## 2026-12-22 (Engineering, 23:43 shift)

**Tech Lead**
- Only READY item was 4. Built it test first; nothing else READY, so the shift stopped there.

**Mobile Engineer**
- Backlog 4, test first. `src/engine/aiStop.ts` (AI_STOP sentences, `aiStopSentence(code)`, `AiStopError`); `callClaudeTurns` throws it on a cloud 402 or 429 that carries a `code`. Unknown code gives the generic sentence, never the server's English. Eight tests failed first (module missing), then passed.
- Home chat: the sentence shows translated, with links Quick price and Me → Your plan. New estimate: the failed banner shows it translated (it was raw before).
- Not done: the composer input is not replaced while AI is stopped (a bubble with links instead). The daily-limit reply carries no code on the server, so it stays as it was.

**Web Engineer**
- Rebuilt `docs/app` with `node scripts/build-web-hosted.mjs` (telemetry host blocked here, no effect).

**Backend / AI / Performance Engineer**
- Nothing built: no server, prompt or speed change.

**Checks**: `npm test` 536 passed, `npx tsc --noEmit` green, `i18n-extract --check` green, `npx expo lint` printed nothing.

**Office**: six engineering seats updated. No CEO order was waiting.

**Left for later**
- No READY item. Next: 7 (with 15), then 6.

**Next shift must know**
- Quality: review the commit of backlog 4. Vietnamese wording was written here, native reader wanted; the "Me → Your plan" link text is new in vi.json. Not walked in a browser.
- Release: web is rebuilt in `docs/`; phones need the over-the-air update (EXPO_TOKEN still pending).

## 2026-12-23 (late), Engineering shift

**Tech Lead**
- READY were 15, 16, 7; took 15 and 16 (limit 2 items). 7 stays READY for the next Engineering shift.

**Web Engineer**
- Backlog 15, test first: `src/i18n/pageLang.ts` (`pageLangTag`, `applyPageLanguage`); called from `rebuild()` in `src/i18n/index.ts`, so `<html lang>` follows every language change. Five tests failed first (module missing). A test on the built `docs/app` checks the page starts `en` and the script sets the language. Phones do nothing (no `document`).
- Backlog 16, test first (four tests failed first): the language pill on `docs/sign.html` and `public/sign.html` is 44 px minimum; `Banner` has an `action` that draws a link with a 44-point box, used for the three underlined words on New estimate (the "write the work list yourself" link now sits on its own line under the banner text, the sentence before it ends in "or"); work-list rows now say quantity, unit and cost (`spokenWork`).
- Web app rebuilt in `docs/app`.

**Mobile / Backend / AI / Performance Engineer**
- Nothing separate: the same changes serve the phone app. No server, prompt or speed change.

**Checks**: `npm test` 546 passed, `npx tsc --noEmit` green, `i18n-extract --check` green, lint printed nothing.

**Left for later**
- 7 (READY). Then 6, 20, 27.

**Next shift must know**
- Quality: look at the New estimate banners at phone width (link now below the text), and the signing page top bar with a long company name at 360 px (the pill grew from 34 to 44 px; not walked in a browser).
- Release: web is rebuilt in `docs/`; phones need the over-the-air update.
- `add_repo` was not offered in this run; the repository was already cloned and used as it was.

## 2026-12-24 (late), Engineering shift

**Tech Lead**
- READY were 6, 7, 20; took 6 and 7 (limit 2 items). 20 (doors and trim) stays READY for the next Engineering shift.

**Mobile / Web Engineer**
- Backlog 6, test first (`src/ui/firstRun.test.ts` failed first, module missing): `firstRunLanguage` and `showsAccountNote` in `src/ui/firstRun.ts`. "Your language" previews the phone's built-in language on mount; "Your language" and "Pick your plan" use `SERIF_TITLE`; brand mark and "Studwise" above the list on first run only; the "Your account keeps your work backed up..." note shows on Create account only.
- Backlog 7, test first (`spoken.test.ts`, five tests failed first): `spokenLabel` in `src/ui/spoken.ts`; `Button`, `Field`, `Select` and the Composer (More options, Talk, Stop listening, input, send) set `accessibilityLabel` through the translator. New vi: "More options".
- Catalog: the account-note key lost its `\n{0}` (note and company name are separate runs now); the vi and es keys moved with it.
- Web app rebuilt in `docs/app`.

**Backend / AI / Performance Engineer**
- Nothing built: no server, prompt or speed change.

**Checks**: `npm test` 571 passed, `npx tsc --noEmit` green, `i18n-extract --check` green, `npx expo lint` printed nothing.

**Office**: six engineering seats updated. No CEO order was waiting.

**Left for later**
- 20 (READY, doors and trim part). Then 27, 30, 31.

**Next shift must know**
- Quality: review the commit of backlog 6 and 7. Not walked in a browser or with a screen reader: first-run screen in Vietnamese (title, mark, button) and the sign-up fields read aloud. Spanish text for the note was only moved, not re-read.
- Release: web is rebuilt in `docs/`; phones need the over-the-air update (EXPO_TOKEN still pending).
- `add_repo` was not offered in this run; the repository was already cloned (detached HEAD, switched to main) and used as it was.

## 2026-12-25 (late), Engineering shift

**Tech Lead**
- READY were 20, 11, 12; took 20 (doors and trim part) and 11 (limit 2 items). 12 (web bundle size) stays READY for the next Engineering shift.

**Mobile / Web Engineer**
- Backlog 20, test first (`src/engine/paintDoors.test.ts`, five tests failed first): new "Doors to paint" question (number, Scope, default 0) on interior painting; new price-book task `paint_door` ("Paint door and casing, both sides", EA, labor 75 = half of `drywall_patch`, 1/50 bucket of paint, no primer); line placed right after `paint_room`; new exclusion "Baseboard, casings and doors unless listed" with Vietnamese. Default 0 and old estimates without the answer keep exactly their lines. `paint_room` and the primer line are untouched. The three new texts are in `catalog.json` and `vi.json`.
- Backlog 11: deleted the six old PNGs in `store/screenshots/` (only those six); `iphone-6.7-2026-11/` untouched; no reference to them outside board logs; no build, upload or listing change.
- Web app rebuilt in `docs/app`.

**Backend / AI / Performance Engineer**
- Nothing built: no server, prompt or speed change.

**Checks**: `npm test` 578 passed, `npx tsc --noEmit` green, `i18n-extract --check` green, `npx expo lint` printed nothing.

**Office**: six engineering seats updated. No CEO order was waiting.

**Left for later**
- 12 (READY, web bundle size). Then 27, 30, 31.

**Next shift must know**
- Quality: review the commit of backlog 20 (the Estimating Expert wanted to run a two-door house by hand; the Vietnamese texts for "Doors to paint" were written by this shift and need a Vietnamese reader). Spanish has no entry for the three new texts (falls back to English, as for other recent texts).
- Release: web is rebuilt in `docs/`; phones need the over-the-air update (EXPO_TOKEN still pending). Confirm `store/screenshots/` holds only `iphone-6.7-2026-11/` (backlog 11 check).
- `add_repo` was not offered in this run; the repository was already cloned and used as it was.

## 2026-12-26 (late), Engineering shift

**Tech Lead**
- READY was only 12 (web scripts before the first screen); took it (limit 2 items). The CEO READY item on 5 real handwritten pages needs real pages the run does not have; left for a run that can get them.

**Performance Engineer**
- Measured the scripts `docs/app/index.html` loads: 930,610 bytes gzip -9 (shared chunk 634 KB, entry 295 KB). Not needed on the first two screens: the Vietnamese and Spanish word lists (94 KB gzip for Vietnamese) and the translation catalog (41 KB).

**Web Engineer**
- Backlog 12, test first (`src/site/webBundle.test.ts`; two of three tests failed against the old build): `src/i18n/index.ts` now imports `vi.json`, `es.json` and `catalog.json` on demand inside `loadDict`, only for a language other than English. First-screen scripts now 787,824 bytes (-15%); test limit 800,000. Web rebuilt in `docs/app`.
- Browser walk on the built app at phone size: English first screen loads none of the three files, no page errors; picking Tiếng Việt loads them and the title changes to Vietnamese.

**Mobile / Backend / AI Engineer**
- Nothing built. On phones the same code runs (dynamic import is bundled inline by Metro there).

**Checks**: `npm test` 581 passed, `npx tsc --noEmit` green, `i18n-extract --check` green, `build-web-hosted.mjs` ran.

**Office**: six engineering seats updated. No CEO order was waiting for this shift.

**Left for later**
- 12 part two (optional): price catalog and engine, PDF and signature code, and the 1.1 MB entry script still load before the first screen. Then 27, 30, 31 are IDEA (need decisions).

**Next shift must know**
- Quality: review the commit of backlog 12; check a Spanish or Vietnamese start on a slow connection (words now arrive one request after the first screen, so the first paint may be English for a moment).
- Release: web is rebuilt in `docs/`; phones need the over-the-air update (EXPO_TOKEN still pending). The build could not reach cdp.expo.dev from this run (blocked), no effect on the output.
- `add_repo` was not offered in this run; the repository was already cloned and used as it was.

## 2026-12-27 (late), Engineering shift

**Tech Lead**
- READY was only 30 (basement area lines); took it. The CEO item on 5 real handwritten pages still needs real pages the run does not have.

**Backend / Web Engineer (engine)**
- Backlog 30, test first (`src/engine/basementArea.test.ts`; 3 of 5 tests failed on the old code): the basement `scope()` now gives `site_protection` and `cleanup_final` a quantity of `max(1, ceil(area / 600))`. 300 and 600 SF give 1, 1,200 gives 2, 2,000 gives 4. No other line moves; the default job total is unchanged to the cent; a saved estimate with no area answer reads as 600 SF.
- Web rebuilt in `docs/app` (`build-web-hosted.mjs`; cdp.expo.dev blocked from this run, no effect on output). Not walked in a browser this run.

**Mobile / AI / Performance Engineer**
- Nothing built (no engine change touches phones beyond the shared code).

**Checks**: `npm test` 586 passed, `npx tsc --noEmit` green, `i18n-extract --check` green.

**Office**: not updated; the artifact tools were not offered to this run.

**Left for later**
- No READY item remains. 27 and 31 are IDEA (need a decision). The 5-handwritten-pages check waits for real pages.

**Next shift must know**
- Quality: review the commit of backlog 30; at 1,200 SF the price check card should now read higher than at 600 SF; walk the basement job at 300, 600, 1,200 SF on the web app.
- Release: web is rebuilt in `docs/`; phones need the over-the-air update (EXPO_TOKEN still pending).
- `add_repo` was not offered in this run; the repository was already cloned and used as it was.
