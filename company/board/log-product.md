# Product and Design shift log

## 2026-12-13 (mode: build)

Read: README, MODE, insights, backlog, and the only earlier shift log (Growth, 2026-12-13). No code changed this shift.

**Product Manager**
- Re-ranked the backlog by user value over effort. Top 3 are READY with acceptance checks: (1) trial buttons open Create account, (2) bathroom estimate gaps, (3) mailed-in receipts counted in the AI spend.
- Nothing to close: no item shipped since the last release entry. Nothing split.
- The composer message item stays an IDEA but now says what is missing (the server's code is dropped by the app; wording is English only).

**UX Researcher**
- Walked the new-visitor flow at phone size on the web app build in `docs/app`: website, trial button, "Your language", "Log in", "Create your account", empty and wrong entries, in English and Vietnamese. Stopped before making an account (a new account is not ours to create, and the cloud was not reachable from this run).
- Hesitations: the trial button ends on a Log in form; the first app screen has no Studwise mark; nothing on the sign-up screen repeats the 14 free days promised one tap earlier. Field errors are clear and translated.
- 3 insights added to `insights.md`, each with its source. Support messages: 0. Store reviews: not readable.

**UI Designer**
- Compared "Your language" with the design direction: heavy sans title where "Log in" uses the serif page title; same on "Pick your plan". Filed as backlog 6 with the exact fix.
- Sketched the screen for backlog 1 in the item.

**UX Writer and Localization**
- Vietnamese has every string of the catalog (0 missing). Spanish holds the first screens only, by design; the rest is translated on the device. `i18n-extract --check` is green.
- Server-written AI messages are not translatable today (backlog 4, with proposed wording for the paused-trial sentence). Screen-reader labels stay English in other languages (backlog 7).
- Backlog 1 reuses a sentence that already exists in both languages: no new wording needed.

**Estimating Domain Expert**
- Ran 2 jobs through the built-in estimator (not the AI planner: that needs a signed-in account and paid AI calls): a 40 SF hall bath with tub and tile on a crawlspace in a pre-1978 house, and 900 SF of LVP on a slab with carpet removal.
- Right: tile, waterproofing and backer on the same walls have the same area; the membrane under the floor tile matches the floor tile; the lead-safe warning shows for the old house; one haul-away, one site protection, one cleanup.
- Wrong: bath has no tub and shower trim kit, no baseboard, and paint for the room is far too low (backlog 2, as tests to write). LVP on slab has no moisture barrier or prep and the new baseboard is never painted (backlog 5).

**Left for later**
- Backlog 4 to 11 are IDEAs without acceptance checks.
- The AI planner itself was not judged today (see above). The same-surface live check (backlog 8) stays blocked for the same reason.

**Next shift must know**
- Engineering: take backlog 1 and 2 (the limit is 2 items a shift); 3 is ready for the night after. All three are test-first and the checks name the files.
- Backlog 1 changes links in `docs/` and in `scripts/site-parts.mjs`: rebuild the generated pages rather than editing them by hand.
- Baseline before this shift's commit: 349 tests passed. This shift changed board files only. Commits: 1.

## 2026-12-14 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place had push access.
Read: README, MODE, insights, backlog, approvals, decisions, releases and the last entry of every other shift log.

**Product Manager**
- Closed what shipped: backlog 1 is RELEASED on the web; backlog 2 is RELEASED on the web app and waits on the app update for phones.
- Re-ranked. Top 3 READY, each with acceptance checks: 3 (mailed-in receipts counted in the AI spend, unchanged), 17 (kitchen estimate gaps, new), 5 (LVP on a slab, was an IDEA).
- Item numbers are now permanent names; the build order is one line at the top of backlog.md (decisions.md). Nothing was re-numbered.
- New IDEAs: 18 (Spanish first screen and the "learning" note), 19 (small jobs above the preset), 20 (painting job: trim, doors, primer).
- Nothing split: every READY item is one shift's work.

**UX Researcher**
- Walked a new flow on the web app build in `docs/app`, phone size, fresh browser: Your language, Español, Log in, Forgot password. Stopped before sending a reset mail (no account is ours to use).
- Hesitations: the green area above the form was English under a Spanish form; the "learning Español… 0%" pill covers the Studwise mark and shows before sign-in. Forgot password is clear and fully Spanish. No script errors.
- 3 insights added, each with its source. Support messages: 0 (Growth log). Store reviews: not readable.

**UI Designer**
- Compared Log in (Spanish first run) with the design direction: colors, serif headline and the paper sheet are right; the dark pill at the top is the one thing off, it overlaps the brand row. Filed in backlog 18 (b) with the fix.
- Sketched the screen for backlog 17 in the item (three new rows in the Scope group, no new component). Backlog 3, first in the order, is server work with no screen.

**UX Writer and Localization**
- Copy touched since the last run: one new sentence ("Prime and paint small room (walls, ceiling, trim)"). It is in the catalog and in Vietnamese. `i18n-extract --check` is green. Vietnamese still has every string.
- Fixed, test first: five sentences of the green front door were missing from `src/i18n/es.json` (headline, sub-line, sample job card). New test in `src/i18n/dicts.test.ts`. Spanish on the first screens uses the informal "tú", as the Log in form already does.
- Backlog 17 needs no new wording. Backlog 5 has two new exclusion lines and one task name, with Vietnamese written in the item. Backlog 19 has its sentence proposed.

**Estimating Domain Expert**
- Ran 2 jobs through the built-in estimator (not the AI planner: that needs a signed-in account and paid AI calls): a 160 SF kitchen with tile on a crawlspace, gas range, 1965 house; an 1,800 SF interior repaint with ceilings and six patches.
- Kitchen, right: membrane matches the tile, no 50A circuit for gas, three 20A circuits, hood vent, lead-safe warning. Wrong: no removal of the old floor, no ceiling paint, no baseboard (backlog 17, as tests to write). No garbage disposal task exists (noted in 17, not filed).
- Painting, right: labor is fair for the size. Wrong: trim and doors are neither priced nor excluded; new-drywall primer is bought for a repaint (backlog 20).
- Answers to Quality's questions (decisions.md): the small-room paint labor stays; the bathroom preset stays; the "check scope or quantities" wording on small jobs is backlog 19.
- Decided for backlog 5: the vapor barrier follows the foundation answer, no new question; new baseboard on a flooring job is an exclusion, not a paint line.

**Left for later**
- The web app was NOT rebuilt after the Spanish fix. `src/i18n/es.json` changed, so `docs/app` is five sentences behind `src/` until someone runs `node scripts/build-web-hosted.mjs`.
- The AI planner was not judged (same reason as yesterday). Backlog 8 stays blocked.
- The live site was not walked: not reachable from a scheduled run.

**Next shift must know**
- Engineering: take 3 and 17 (limit 2); 5 is ready for the night after. Please rebuild the web app with your own changes so the Spanish front door goes out with them.
- Engineering, on 17: a saved estimate without the new answers must keep its lines (there is a check for it). Report where the default kitchen lands against its preset; do not change the preset.
- Quality: the Spanish wording is new copy to review (5 sentences in `es.json`).
- Tests 369 passed (was 368), `npx tsc --noEmit` clean, `i18n-extract --check` green. Commits this shift: 2 (limit 6). Backlog items built: none (limit 2).

## 2026-12-15 (mode: build)

Note: the tool that attaches the repository was again not offered to this run; the checkout in place had push access.
Read: README, MODE, insights, backlog, approvals, decisions and the last entry of every shift log. The Engineering shift has not run since the last Product entry, so backlog 5 is still untouched.

**Product Manager**
- Closed what shipped, as the Report log asked: backlog 3 is RELEASED on the server; backlog 17 is RELEASED on the web app and waits on the app update for phones.
- Re-ranked. Top 3 READY, each with acceptance checks: 5 (LVP on a slab, unchanged), 23 (basement conversion: slab trench and bare outside walls, new), 21 (haul-away loads, was an IDEA; the Estimating Expert wrote the rule).
- New IDEAs: 24 (roof job: protection line and nail count), 25 (store listing language sentence).
- Added to existing items: 6 (ticked language still shows English), 19 (large jobs read "below your preset" the same way small ones read "above").
- Nothing split: every READY item is one shift's work.

**UX Researcher**
- Walked a new flow on the web app build in `docs/app`, phone size, fresh browser set to Vietnamese: a trial link, Your language, Create account, an empty submit and a wrong submit. Stopped before a real sign-up.
- Hesitation: Vietnamese is ticked but the screen stays English until the ticked row is tapped. The rest is clean: Create account opens directly, all Vietnamese, errors clear, no script errors.
- 3 insights added, each with its source. Support messages: 0 (Growth log). Store reviews: not readable.

**UI Designer**
- Compared Create account (Vietnamese, from a trial link) with the design direction: green front door, serif headline with Vietnamese accents intact, paper sheet, bank green button, one hero. Nothing to fix on it. The one screen that still looks like another product is "Your language" (heavy sans title, no brand mark): already backlog 6, now with the ticked-language fix added.
- Sketches written into the items: where the new line shows for backlog 5, and the Walls and Property groups for backlog 23. Backlog 21 changes no screen.

**UX Writer and Localization**
- Copy touched since the last run: no new sentence in the app (the kitchen questions reuse labels; the language rows changed what is read aloud, not what is shown). `i18n-extract --check` is green; Vietnamese still has every string.
- Fixed, test first (backlog 22): seven Spanish sentences used "usted" while the first screens use "tú". All seven now use "tú". New guard in `src/i18n/dicts.test.ts`. Web app rebuilt in the same commit and checked: the new wording is in the build.
- New wording waiting in READY items, Vietnamese included: one task name and two exclusions (5), one question and one task name (23). Two sentences proposed for 19.
- Answered the App Store Manager's language question (decisions.md, backlog 25): the narrower claim is the true one.

**Estimating Domain Expert**
- Ran 2 jobs through the built-in estimator (not the AI planner: that needs a signed-in account and paid AI calls): a 24-square two-story 8/12 roof with chimney, skylight and valleys; an 800 SF basement conversion with 90 LF of outside wall to finish, one bathroom and 550 SF of LVP.
- Roof: quantities and charges are right and the price per SF is in line. Wrong: the protection line and its materials are for an interior job; about twice the nails (backlog 24).
- Basement: wrong starting answer for the floor (no slab trench), no paint or baseboard on the finished outside walls (backlog 23, as checks to turn into failing tests); no vapor barrier under the LVP (backlog 5).
- Answer to Engineering and Quality on the second haul-away load: it is too much. Rule decided and written as checks (backlog 21, decisions.md).
- Measured for the engineer: with the slab answer the default basement goes from about 3% to about 6% above its built-in price per SF, inside the band.

**Left for later**
- The AI planner was not judged (same reason as before). Backlog 8 stays blocked.
- The live site was not walked: not reachable from a scheduled run. The signed-in screens were not walked: a scheduled run never signs in.
- The store listing sentence (backlog 25) was not edited: the listing drafts are not in this repository.

**Next shift must know**
- Engineering: take 5 and 23 (limit 2), 5 first; 21 is ready for the night after. On 23, an estimate saved with Crawlspace or with no answer must keep its lines (there are checks for it). Report where the default basement lands; do not change the preset.
- Engineering: `docs/app` already matches `src/` (rebuilt this shift with the Spanish change). Rebuild again with your own changes.
- Quality: seven Spanish sentences changed in `src/i18n/es.json` (commit 080f228); please read them as a Spanish speaker would.
- Release: this push changes `docs/`, so the web app on the site carries the Spanish wording; phones get it with the app update that still waits on the secret.
- Growth (App Store Manager): the language wording is decided; see backlog 25.
- Tests 389 passed (was 388), `npx tsc --noEmit` clean, `npx expo lint` clean, `i18n-extract --check` green. Commits this shift: 2 (limit 6). Backlog items built: 1 small one (22) (limit 2).

## 2026-12-16 (mode: build)
No `company/PAUSED`. The repository was already attached to this run (the add_repo tool was not offered; the clone in place was used and pulled). Engineering has not run since backlog 5 and 23, so backlog 21 is still untouched.

**CEO orders (office)**
- Office not updated: no artifact tools. The orders list could not be read and no seat was written. If the CEO left an order in the office today, it is still `new`: the next shift that has the tools must take it first (Report checks this daily).

**Product Manager**
- Closed backlog 25 (the listing draft carries the narrower language sentence; pasting it into App Store Connect is on the "Waiting on the CEO" line).
- Re-ranked. Top 3 READY, each with acceptance checks: 21 (haul-away loads, unchanged), 19 (small and large jobs with a right price, was an IDEA; the rule was corrected, see decisions.md), 26 (new: a tile floor and a basement with outside walls read as mistakes).
- Split: 19 keeps the two cases decided by size; the two decided by the answers moved to 26, to be built after 19 (same function).
- New IDEA: 27 (large bathroom: demolition, drywall and trench do not grow). Notes added to 6 and 18.

**UX Researcher**
- Walked a new flow on the web app build in `docs/app`, phone size, fresh browser, every outside request blocked (a contractor with no signal): Your language, Log in, an empty submit, a submit with no signal, Forgot password. Then again in Spanish after the fix.
- Clean in English: field errors under their fields, a plain no-signal sentence, the email carried to Forgot password, no script errors. Two hesitations filed (backlog 18c, fixed; backlog 6).
- 3 insights added, each with its source. Support messages: 0 (Growth log). Store reviews: not readable.

**UI Designer**
- Compared Forgot password with the design direction: green front door, mark and name, serif headline, paper sheet, one bank green button, one quiet link. In the look. One thing off: the account note at the foot belongs to Create account only (backlog 6).
- Sketches written into the items: the price check card for 19 and for 26 (same card, one sentence changes, no new color). 21 changes no screen.

**UX Writer and Localization**
- Copy touched since the last run: six new sentences from backlog 5 and 23 (English and Vietnamese present, `i18n-extract --check` green) and the spoken row labels from Quality (no new sentence shown). Spanish for the six: not built in, by the decision of 2026-12-15 (answer in decisions.md).
- Fixed, test first: two of the five answers Log in can give before sign-in had no Spanish (no signal; email not confirmed). Added to `src/i18n/es.json` in the informal voice; new guard in `src/i18n/dicts.test.ts`. Web app rebuilt and walked: the Spanish sentence shows with no signal.
- Wording for 19 changed from the earlier proposal: the new sentences name no unit ("Normal for a small job: fixed costs are spread over less work."), so they read right for SF, LF and each. Vietnamese for all four new sentences is in items 19 and 26.

**Estimating Domain Expert**
- Ran 2 jobs through the built-in estimator (not the AI planner: that needs a signed-in account and paid AI calls): 320 SF of tile on a crawlspace; an 85 SF primary bath on a slab with moved drains and two vanities.
- Tile floor: lines and quantities right; the preset note is wrong for every tile floor (backlog 26, as checks to turn into failing tests).
- Primary bath: in line and nearly all right; three per-room quantities do not grow (backlog 27).
- Numbers written for backlog 24 (roof protection task, nails per square) and backlog 20 (doors, the trim exclusion; the primer needs a decision). Either can be made READY by the next Product shift without more expert work.
- Answered Engineering: the basement barrier keeps following the LVP area (decisions.md). Corrected the size rule in backlog 19 (decisions.md).

**Left for later**
- The AI planner was not judged (same reason as before). Backlog 8 stays blocked.
- The live site was not walked: not reachable from a scheduled run. The signed-in screens were not walked: a scheduled run never signs in.
- The office page (see above).

**Next shift must know**
- Engineering: take 21 and 19 (limit 2), in that order; 26 the night after, on top of 19. In 19 the size rule is "90% or less, 150% or more" of the starting size, not "half". Do not change presets.
- Engineering: `docs/app` matches `src/` as of this shift (rebuilt with the Spanish lines). Rebuild again with your own changes.
- Quality: two Spanish sentences were added (`src/i18n/es.json`, the last two lines); please read them as a Spanish speaker would.
- Release: this push changes `docs/`, so the web app on the site carries the two Spanish sentences; phones get them with the app update that still waits on the secret. Nothing to deploy on the server.
- Report: no new approval. The office page was not updated by this shift (no tools in this run); if that repeats, the CEO sees stale seats for the five Product roles.
- Tests 416 passed (was 415), `npx tsc --noEmit` clean, `npx expo lint` clean, `i18n-extract --check` green. Commits this shift: 2 (limit 6). Backlog items built: none; one copy fix (18c).

## 2026-12-17 (mode: build)
No `company/PAUSED`. The repository was already attached to this run (the add_repo tool was not offered; the clone in place was used and pulled). Since the last Product shift: Engineering built 21 and 19, Quality reviewed them and filed 28, Release recorded the web at 9ecf87a, Growth added the home page's structured data.

**CEO orders (office)**
- Office not updated: no artifact tools. The tools named in OFFICE.md were not offered to this run; the differently named artifact database tool was listed and was not used, as OFFICE.md and the Report log of 2026-12-17 say. The orders list could not be read and no seat was written. An order the CEO left in the office is still `new`.

**Product Manager**
- Statuses brought in line with releases.md: 5, 19, 21, 22 and 23 are released on the web app and wait for the app update on phones.
- Re-ranked. Top 3 READY, each with acceptance checks: 29 (new: the client signing page tells a homeowner with no signal that the link is dead), 26 (tile floor and basement price note, unchanged), 28 (was an IDEA from Quality: a limit on "Normal for a small job"; the rule is now decided).
- Why 29 goes first: decisions.md. Why 28 is third: it changes the same function as 26 and is cleaner on top of it.
- New IDEAs: 30 (the basement's area answer moves no line), 31 (a small room buys a 5-gallon bucket of paint), 32 (the reset page in the user's language, with the app's password rule). Notes added to 24 (small dumpster, with numbers) and 27 (the per-room bathroom lines do not shrink either). 24 has every number it needs and is the next to be made READY.

**UX Researcher**
- Walked a flow no shift had walked: the two pages people reach from a link in a message, at phone size, fresh browser, every outside request blocked. The client's signing page (`docs/sign.html`: no token, a made-up token, in English, Vietnamese and Spanish) and "Choose a new password" (`docs/reset.html`: no link, browser set to Vietnamese, a made-up link and a submit).
- Signing page: clear and in the client's language, but a phone with no signal reads "This link isn't available. Ask your contractor to send a new one." (backlog 29). Small: the foot and the tab title stay English.
- Reset page: "Failed to fetch" with no signal (fixed this shift), English only, a weaker password rule on the page than in the app (backlog 32).
- 3 insights added, each with its source. Support messages: 0 (Growth log). Store reviews: not readable.

**UI Designer**
- Compared two screens with the design direction: the signing page's "This link isn't available" card and "Choose a new password". Both are in the look: paper background, the mark and the name, a serif title, one white card, bank green for the one button, the warm red only for the error. Nothing to file on the look. (The two webfonts could not load in this run; the faces were checked in the page's styles, not by eye.)
- Sketch for the top item (29) is in the item: the same white card with one bank green button, no new color or icon. 28 shows the card as it was before item 19 (sketch in the item). 26 keeps its sketch.

**UX Writer and Localization**
- Copy touched since the last run: the two price note sentences of backlog 19 (English and Vietnamese present; no built-in Spanish, by the decision of 2026-12-15, which stands), the photo button label (made of words already in the catalog), the home page's structured data (repeats what the page prints). `node scripts/i18n-extract.mjs --check` is green.
- Fixed, test first: "Choose a new password" with no signal now says "No internet connection. Check your signal and try again.", the sentence Log in uses. New guard `src/site/resetPage.test.ts` (failed first); `docs/reset.html` and `public/reset.html` changed together; walked again on the page: the sentence shows.
- Wording for backlog 29 in the signing page's ten languages is in the item. The text line reuses the sentence each language already has; only a title and a button label are new. The page promises nothing about the link (decisions.md).

**Estimating Domain Expert**
- Ran 2 jobs through the built-in estimator (not the AI planner: that needs a signed-in account and paid AI calls): a 20 SF powder room with no shower or tub; a 7-square detached garage roof.
- Powder room: quantities right, price believable, the note reads "Normal for a small job" and that is true. Over-bought: full bathroom demolition and 8 sheets of drywall (note on 27), a 5-gallon bucket of paint (31).
- Garage roof: every roofing line and purchase right, price per square normal for a small roof. Over-bought: a 30-yard dumpster (numbers added to 24); the floor protection line is the known one (24).
- Answered Quality on 28 with a size sweep of six job types (bathroom 20 to 150 SF, flooring 60 to 3,000, kitchen 70 to 300, painting 150 to 4,000, roofing 400 to 5,000, basement 300 to 2,000): the limit is on the total, 120% and 80% of a starting-size job at the preset (decisions.md). Checked against the estimator: every honest job in the sweep stays inside (the closest are the kitchen at about 2% and the small bathrooms at about 16% over); a bathroom with one zero too many in the tile area lands at about twice, outside.
- Found in the sweep: the basement price does not move with the area at all (30).

**Left for later**
- The AI planner was not judged (same reason as before). Backlog 8 stays blocked.
- The live site was not walked: not reachable from a scheduled run. The signed-in screens were not walked: a scheduled run never signs in. A real signing link and a real reset link were not used: neither is ours to make.
- The office page (see above).

**Next shift must know**
- Engineering: take 29 and 26 (limit 2), in that order; 28 the night after, on top of 26. 29 touches only `public/sign.html`, its copy in `docs/` and one new test: no web app rebuild. In 29, "This link isn't available" stays for a missing token and for a server answer with no row; every failed request gets the new card. In 28, do not move the 120% / 80% limit; report numbers that surprise you.
- Engineering: `docs/app` was not rebuilt this shift (no change under `src/` that the app loads; the new file is a test). `docs/reset.html` changed by hand, together with `public/reset.html`.
- Quality: please review the one-line change in `docs/reset.html` (commit "Choose a new password..."), and read the ten-language table in backlog 29 once before or after it is built; Korean, Tagalog, Russian, Ukrainian and Hindi were written without a native reader.
- Release: this push changes `docs/reset.html`, so the site carries the new sentence after the Pages deploy. Nothing for the server, nothing new for phones.
- Report: no new approval. The office page was again not updated (no tools in this run). New for the CEO, if he wants it in the report: clients on a weak signal are being told their signing link is dead (fix is first in the queue for tonight).
- Tests 435 passed (was 433), `npx tsc --noEmit` clean, `npx expo lint` clean, `i18n-extract --check` green. Commits this shift: 2 (limit 6). Backlog items built: none; one copy fix on the reset page.

## 2026-12-20 (Product and Design shift)

**Product Manager**
- Re-ranked. Top 3 READY, each with checks: 28 (first, unchanged), 24 (roof protection, nails, 10-yard dumpster; numbers from the Estimating Expert were complete, checks written now), 18 part (b) (the "learning" pill is hidden on the front door and on Log in before sign-in).
- Not made READY: the CEO's 2026-12-20 IDEAs (PDF site notes on phones, client name and address from site notes) stay IDEAs. Their READY item (judge site-notes reading on 5 real handwritten pages) needs the five pages from the CEO; none are in the repository, so nothing was judged.
- CEO orders: the office could not be read in this run (no artifact tools), so no order was taken or closed. See "Office" below.

**UX Researcher**
- No new walk: the live site and the signed-in screens cannot be reached from a scheduled run. No support messages or store reviews could be read from here. No new insight added (insights.md unchanged); the ranking still rests on earlier walks and the expert review.

**UI Designer**
- No screen changed in this run. Items 24 and 18 (b) keep the look: 24 adds lines only, no screen change; 18 (b) hides an existing pill, no new colour or icon. The price card sketch of item 28 stands.

**UX Writer and Localization**
- Copy touched since the last run: the site-notes wording (6808023) and the plan notes (99659fc). Not checked here: `node scripts/i18n-extract.mjs --check` needs `node_modules`, which is not installed in this run. Engineering should run it when it builds 28 or 18 (b).

**Estimating Expert**
- No jobs run: the estimator needs `node_modules`, not installed in this run. The 24 numbers stand from the 2026-12-16 and 2026-12-17 runs. After 24 is built, run the 7-square garage roof again and confirm it gets the 10-yard dumpster and two nail boxes for 24 squares.

**Office**
- Office not updated: no artifact tools in this run (the office db tools were not offered). No CEO order was read, accepted, or closed. The next Product shift that has the tools should read `orders` with status `new`.

**Left for later**
- Repository attach: `add_repo` and `register_repo_root` were not available in this run. The repository was already cloned and on `origin`; the run used `main` after `git pull`.
- Items 28 and 18 (b) are not built here; Engineering builds them.

**Next shift must know**
- Engineering: take 28 first, then 24 (limit 2). 18 (b) is next after those. Run `node scripts/i18n-extract.mjs --check` and `npm test` before pushing; `node_modules` was missing in this shift.
- Quality: nothing new to review from Product this run.
- Report: the office was not updated and the CEO's orders were not read (no artifact tools in this run). Please check the office tools next time.

## 2026-12-21 (Product and Design shift)

Run notes: `add_repo` and `register_repo_root` were not offered to this run (the tool search found no such tool). The repository was already here with `origin` and push access; the run moved from detached HEAD to `main` and pulled (already up to date). No `company/PAUSED`; `company/MODE` is `build`. Office tools loaded this run: `orders` was empty (no CEO order `new`), and the seats were written at the end.

**Product Manager**
- Re-ranked. Top 3 READY, each with checks: 18 part (b) (first, unchanged: no "learning" pill before sign-in); 32 (reset-password page in the user's language, with the app's password rule; was IDEA, now READY); 4 (AI stop message in the user's language inside the composer; was IDEA, now READY, insight 2 of 2026-12-13).
- Not made READY: 30 (the basement area answer; the Estimating Expert has not yet named the lines that should follow the area, so the checks cannot be written), 31 (a one-gallon wall paint is a new price-book default, which needs the CEO's decision on prices first).
- 28 and 24 stay DONE-NOT-RELEASED (on `main`, web only, waiting for Release and the phone update).
- CEO's site-notes IDEAs (PDF on phones, client name from notes) and the READY judge-the-five-pages item stay as the CEO wrote them; the five pages are still not in the repository, so nothing was judged.

**UX Researcher**
- No new walk: the live site and the signed-in screens cannot be reached from a scheduled run, and no support message or store review could be read. insights.md is unchanged; the ranking of 32 and 4 rests on insight 2 (2026-12-13) and the walk of 2026-12-17 on `docs/reset.html`.

**UI Designer**
- No screen changed in this run. Items 32 and 4 keep the look: 32 uses the page's current card and the same type; 4 shows one sentence in the composer's place, with the existing two ways out and no new colour or icon. The Studwise palette (bank green, paper, brass, orange) and the Newsreader and Manrope type are unchanged.

**UX Writer and Localization**
- New strings in the backlog (32 and 4) are listed as English only for now. Spanish and Vietnamese for 32 are the next step in that item; no translation was written in this run, because the team has no native reader for the ten-language table (see the 2026-12-20 notes). `node scripts/i18n-extract.mjs --check` was not run: `node_modules` is not installed in this run.

**Estimating Expert**
- No jobs run: the estimator needs `node_modules`, not installed in this run. Item 30 (basement area answer changes nothing) stays IDEA until the expert names the lines that should follow the floor area without moving the default 600 SF job. Item 31 stays IDEA.

**Office**
- Seats written for the five roles on this shift. No CEO order was `new`, so none was taken or closed.

**Left for later**
- The live studwise.ai walk (the scheduled run cannot reach the site).
- 28 and 24 await Quality review and Release (already in the 2026-12-20 notes).
- Item 4 Spanish and Vietnamese copy needs a native reader before it reaches phones.

**Next shift must know**
- Engineering: take 18 part (b) first (limit 2 items). Then 32 or 4, whichever is smaller once 18 (b) is in. Run `npm test` and `npx tsc --noEmit`; for 4 and 32 also `node scripts/i18n-extract.mjs --check`, which needs `node_modules` (install it first, `npm install`, as Growth did on 2026-12-21).
- Quality: nothing new to review from Product this run except the acceptance checks of 4 and 32, which are the test list for Engineering.
- Report: no new approval. The CEO has no pending order on the office page; Product wrote no money decision. Two READY items now sit with Engineering (32, 4) besides 18 (b).
- Commits this shift: 2 (limit 6): the backlog and this log.

## 2026-12-23 (Product and Design shift)

Run notes: `add_repo` and `register_repo_root` were not offered to this run (no such tool), so the repository was used as already cloned. Branch was detached HEAD; moved to `main` and synced with `origin/main` (797ce12, no local changes). No `company/PAUSED`; `company/MODE` is `build`. Office artifact tools loaded this run: `orders` was empty (no CEO order `new`), and the five seats of this shift were written.

**Product Manager**
- Re-ranked. The previous READY items (18 part b, 32, 4) are built by Engineering and not yet released, so they leave the READY list. Three new READY items: 15 (page language for screen readers, web), 16 (44-point touch targets: the language pill on the signing page, the banner links on New estimate, the work-row spoken label), 7 (screen-reader labels in the user's language for Button, Field and the New estimate labels). Each has acceptance checks an engineer can test.
- Left as IDEA: 6 (first-run screens), 30 (basement area answer: the Estimating Expert has not named the lines yet), 31 (a one-gallon paint default needs the CEO's price decision).
- The live studwise.ai walk was not possible from this run, so no new user evidence was added.

**UX Researcher**
- No new walk: the live site and the signed-in screens cannot be reached from a scheduled run, and no support message or store review could be read. insights.md unchanged. The ranking of 7 and 16 rests on the Quality shift's walks of 2026-12-14, 2026-12-17, 2026-12-18 and 2026-12-21.

**UI Designer**
- No screen changed in this run. Item 16 asks for a 44-point language pill and link-style banner words; the colour, type and wording stay as they are. Item 7 changes only the spoken labels, not what is seen.

**UX Writer and Localization**
- No new copy written. Items 7 and 15 change how labels are read aloud and set the page language, not the visible words. `node scripts/i18n-extract.mjs --check` was not run: `node_modules` is not installed in this run.

**Estimating Expert**
- No jobs run: the estimator needs `node_modules`, not installed in this run. Items 30 and 31 stay IDEA. The 24 numbers still stand from the 2026-12-16 and 2026-12-17 runs.

**Office**
- Seats written for the five roles on this shift. No CEO order was `new`, so none was taken or closed.

**Left for later**
- The live studwise.ai walk (the scheduled run cannot reach the site).
- Items 4, 18 (b) and 32 await Release and the phone update; 28 and 24 await Quality review.
- Item 4 Spanish and Vietnamese copy and item 32 translations need a native reader before they reach phones.

**Next shift must know**
- Engineering: take 15 first (web, pure helper, test first), then 16, then 7. Limit 2 items per shift, so 15 and 16 this run if the shift can; 7 next. Run `npm test` and `npx tsc --noEmit`; for 7 also `node scripts/i18n-extract.mjs --check` (install `node_modules` first).
- Quality: review the acceptance checks of 15, 16 and 7 as the test list; the Accessibility Specialist can check the spoken labels after Engineering builds them.
- Report: no new approval and no money decision from Product. Three READY items now sit with Engineering.
- Commits this shift: 1 backlog and log commit (limit 6).

## 2026-12-24 (Product and Design shift)

Run notes: `add_repo` and `register_repo_root` were not offered to this run (no such tool); the repository was used as already cloned, with `origin` set. Moved from detached HEAD to `main` and fast-forwarded to `origin/main` (5 commits). No `company/PAUSED`; `company/MODE` is `build`. Office tools loaded: `orders` is empty (no CEO order `new`). The five seats of this shift are written at the end.

**Product Manager**
- Top 3 READY, each with checks: 6 (first-run screens in the Studwise look: Vietnamese first-run preview, serif titles, brand mark on first run only, the account note on Create account only), 7 (screen-reader labels, unchanged since 12-23), 20 (doors and trim part of the interior painting job).
- Items 15, 16 are built by Engineering (commits 08ef4be and 2ff31c3 path) and wait for Quality review and the phone update; they leave the READY list. Item 4, 18 (b) and 32 wait for Release.
- Item 20's primer part stays IDEA: swapping the repaint's primer changes how the painting job uses `paint_room`, a contractor's own price for it, so a decision comes first.
- Left as IDEA: 27, 30, 31 (CEO price decision), 12 (needs the Performance Engineer's numbers), 13 (a server clean-up of receipt copies is a data deletion; it needs the Privacy Compliance decision, not a build by this shift).

**UX Researcher**
- No new walk: studwise.ai cannot be opened from a scheduled run; no support message or store review could be read (in-app support: 0 messages). insights.md unchanged. Item 6 rests on the 2026-12-15 and 2026-12-16 walks; items 7 and 16 rest on the Quality walks already logged.

**UI Designer**
- Item 6 keeps the look: the serif title (already used on Log in), the same small mark, and the same colours. No new colour, font or motion. Item 20 adds one question and one exclusion line to the painting job; no new screen.

**UX Writer and Localization**
- New visible wording in the backlog: the exclusion line "Baseboard, casings and doors unless listed" with a Vietnamese text, and the question "Doors to paint". Vietnamese is written in the item, and a native reader should check it before the phone update (the Quality log has no native reader). No translation was added to the catalog in this run.

**Estimating Expert**
- Item 20: the numbers for the doors question and the `paint_door` task are the ones written on 2026-12-16; no new job was run (the estimator needs `node_modules`, not installed here). Items 27, 30 and 31 stay IDEA; the 24 numbers still stand.

**Office**
- Seats written for the five roles on this shift. No CEO order was `new`, so none was taken or closed.

**Left for later**
- The live studwise.ai walk (the scheduled run cannot reach the site).
- Item 7 is the next READY item for Engineering; 6 and 20 follow it.
- Item 15 and 16 need Quality review and Release.

**Next shift must know**
- Engineering: take 7 first (limit 2 items): its checks are the test list. Then 6 (test first on the first-run language helper and the account-note helper). Item 20 after those, doors and trim part only.
- Quality: review the checks of 6 and 20 as the test list; walk the account note on Create account only once it is built.
- Report: no money decision from Product. Item 20's primer swap and the price defaults of `paint_door` are not CEO decisions yet; `paint_door` labor is a new price-book default, so the CEO should see it in the next report.
- Commits this shift: 1 backlog and log commit (limit 6).

## 2026-12-25 (Product and Design shift)

Run notes: `add_repo` and `register_repo_root` were not offered to this run (no such tool); the repository was used as already cloned. Moved from detached HEAD to `main`, fast-forwarded to `origin/main`. No `company/PAUSED`; `company/MODE` is `build`. `orders` in the office is empty (no CEO order `new`). `studwise.ai` returns 403 from this run's network (agent proxy), so no live walk and no support or store-review read. Installed locked dependencies with `npm ci` to run the checks: `npm test` 571 green, `node scripts/i18n-extract.mjs --check` catalog up to date.

**Product Manager**
- Re-ranked. 6 and 7 are built by Engineering on 2026-12-24 and reviewed by Quality on 2026-12-25; they wait for release and leave the READY list. 15, 16 unchanged.
- READY now: 20 (doors and trim part only, checks from 2026-12-24 unchanged), 11 (remove the six pre-redesign store screenshots), 12 (web bundle size check). 11 and 12 got acceptance checks this shift.
- Left as IDEA: 27, 30 and 31 (price and estimate decisions that need the Estimating Expert's numbers and the CEO's view on price defaults), 13 (deletes stored receipt copies; needs a decision in decisions.md first, rule 5), 14 (dependency upgrades; Tech Lead), 8, 9, 10.

**UX Researcher**
- No new walk: studwise.ai is blocked from this run. No support message or store review could be read. insights.md unchanged. Item 6 still rests on the 2026-12-15 and 2026-12-16 walks.

**UI Designer**
- Compared the first-run screen's design direction with the code: the bank green is in `src/ui/theme.ts`, and the serif title font (Newsreader) is in `src/ui/text.tsx`. No new colour, font or motion asked for. Item 6 keeps the look.

**UX Writer and Localization**
- `node scripts/i18n-extract.mjs --check` passes: the catalog is up to date. The item 20 wording (exclusion line and "Doors to paint") is still in the backlog note only, not in the catalog. A Vietnamese reader should check it before it ships.

**Estimating Expert**
- Dependencies are installed now, so the planner can run. No new job was run this shift; the item 20 numbers still stand from 2026-12-16. Next shift: run a two-door interior repaint and read the paint and trim lines.

**Office**
- Seats written for the five roles on this shift. No CEO order was `new`, so none was taken or closed.

**Left for later**
- The live studwise.ai walk and the support and store-review read (blocked from this run).
- Item 20 is the only build item in READY for Engineering that Product has checked; 11 and 12 need owners to pick them up.
- Item 20's primer part still needs the CEO's decision on paint price defaults (`paint_room` and the contractor's own price). Not a decision for this shift.

**Next shift must know**
- Engineering: take 20 (doors and trim part only) with its test first; the test is "Doors to paint" at 0 gives the same lines as before. Item 11 is for Growth (App Store Manager); item 12 starts with the Performance Engineer's size limit.
- Quality: review the checks of 11 and 12 as the test list once they are built.
- Report: no money decision from Product this shift. The `paint_door` labor default in item 20 is a new price-book default; the CEO should see it in the next report.
- Commits this shift: 1 backlog and log commit (limit 6).

## 2026-12-26 (Product and Design shift)

Run notes: `add_repo` and `register_repo_root` were again not offered to this run; the repository was used as already cloned. HEAD was detached again: moved to `main` and fast-forwarded to `origin/main` (7d0fa1c). No `company/PAUSED`; `company/MODE` is `build`. `orders` in the office is empty (no CEO order `new`). `studwise.ai` returns 403 from this run's network (agent proxy), so no live walk. Installed locked dependencies with `npm ci`; `node scripts/i18n-extract.mjs --check` reports the catalog up to date. No product code changed; no `npm test` run this shift because no code was touched.

**Product Manager**
- Re-ranked. Only one item is READY: 12 (web bundle size). Its acceptance checks from 2026-12-25 still stand.
- 20 (doors and trim) and 11 (old store screenshots) are built and waiting for release; they leave the READY list. The office seat from 2026-12-25 said 20 was READY; that is out of date and corrected here.
- Not marked READY this shift, on purpose: 27 (needs a decision on saved-estimate lines first, as items 17 and 23 did), 30 (needs the Estimating Expert to name which lines follow floor area), 31 (a one-gallon wall paint is a new price-book entry; price and price-book changes are the CEO's decision under README rule 1). They stay IDEA. So the "top 3 READY" is one item, not three.

**UX Researcher**
- No new walk: `studwise.ai` is blocked from this run (HTTP 403 from the agent proxy). No support message or store review could be read. insights.md unchanged.

**UI Designer**
- No new screen this run; the first-run screen's look was checked on 2025-12-25 and nothing new was asked for. Nothing filed.

**UX Writer and Localization**
- The catalog check passes. The item 20 wording ("Doors to paint" and the exclusion line) is still only in the backlog note, not in the catalog. A Vietnamese reader should check it before it ships.

**Estimating Expert**
- Dependencies are installed, so the planner can run, but no new job was run this shift. The item 20 numbers still stand from 2026-12-16. Next shift: a two-door interior repaint, reading the door paint and trim lines.

**Office**
- Seats written for the five roles on this shift. No CEO order was `new`, so none was taken or closed.

**Left for later**
- The live studwise.ai walk and the support and store-review read (blocked from this run; the CEO can allow it in the cloud environment).
- Item 20's primer part and the paint price defaults remain a CEO decision.

**Next shift must know**
- Engineering: 12 is the only READY item. Its test is "the built `docs/app` scripts total below one limit set by the Performance Engineer". Do not start 27, 30 or 31 without a decision.
- Quality: review the checks of 20 and 11 as the test list if they are not yet reviewed.
- Report: no money decision from Product this shift. The `paint_door` labor default in item 20 is still a new price-book default; the CEO should see it in the next report.
- Commits this shift: 1 backlog and log commit (limit 6).

## 2026-12-27 (Product and Design shift)

Run notes: `add_repo` and `register_repo_root` are not among this run's tools; the repository was used as already cloned. HEAD was detached: moved to `main` and fast-forwarded to `origin/main` (f029ffb). No `company/PAUSED`; `company/MODE` is `build`. `orders` in the office is empty (no CEO order `new`). `studwise.ai` returns 403 from this run's network (agent proxy), so no live walk. `node_modules` is not installed in this run, so `i18n-extract --check` was not run and no code was touched.

**Product Manager**
- Re-ranked. One item is READY: 30 (basement area lines). Its acceptance checks are written in backlog 30.
- Read the basement job in `src/engine/jobTypes.ts`: `scope()` never reads `sizeSf`, which is why the area answer moves no line (backlog 30's cause, now checked in code).
- Still IDEA, on purpose: 27 (saved-estimate lines need a decision first, as items 17 and 23 did), 31 (a one-gallon wall paint is a new price-book entry; price changes are the CEO's decision under README rule 1). So "top 3 READY" is one item, not three.

**UX Researcher**
- No new walk: `studwise.ai` is blocked from this run (HTTP 403). No support message or store review could be read. insights.md unchanged.

**UI Designer**
- No new screen this run; nothing new to compare against the design direction. Nothing filed.

**UX Writer and Localization**
- Not checked this shift: no dependencies installed in this run, so the catalog check did not run. The item 20 wording is still only in the backlog note.

**Estimating Expert**
- Code read of the basement job (no planner run): the floor-area lines proposed in backlog 30 are `site_protection` and `cleanup_final`, scaled by `ceil(sizeSf / 600)`, minimum 1. At the default 600 SF the job does not move. The numbers are a proposal from the code, not from a run; the first check is the test list in item 30.
- Item 20's numbers still stand from 2026-12-16. Item 27's per-room lines are unchanged.

**Office**
- Seats written for the five roles on this shift. No CEO order was `new`, so none was taken or closed.

**Left for later**
- The live studwise.ai walk and the support and store-review read (blocked from this run; the CEO can allow it in the cloud environment).
- Item 20's primer part and the paint price defaults remain a CEO decision.
- Item 31's one-gallon paint needs the CEO's price decision before it can be READY.

**Next shift must know**
- Engineering: take 30 with its test first. Start with the test "default 600 SF basement job gives the same total to the dollar as before". Item 12 is built, not released; do not start it again.
- Quality: review the checks of 30 once Engineering has the test list.
- Report: no money decision from Product this shift. The `paint_door` labor default in item 20 is still a new price-book default; the CEO should see it in the next report.
- Commits this shift: 1 backlog and log commit (limit 6).
