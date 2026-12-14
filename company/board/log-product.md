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
