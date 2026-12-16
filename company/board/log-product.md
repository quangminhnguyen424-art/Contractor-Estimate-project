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
