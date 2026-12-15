# Backlog
Status: IDEA, READY (has acceptance checks), DOING, DONE-NOT-RELEASED, RELEASED.
An item's number is its name and never changes (the logs refer to items by number). The order to build is the line below.
Evidence for each is in insights.md.

**Order to build (Product shift, 2026-12-14, user value over effort):** 5 is READY and next (3 and 17 were built by Engineering on 2026-12-14 and wait for release). Then 19, 18, 4, 7 with 15, 6, 20, 13, 12, 16, 14, 11, 9, 10, 8.
Shipped: 1 (web), 2 (web; phones wait for the app update).

## 1. RELEASED (web, 2026-12-14): "Start free trial" on the website opens Create account, not Log in
Why: every new visitor taps a trial button and lands on a Log in form; "Create new account" is the last control on the screen (insight 1).
Size: small (one helper, one screen, site links).

Acceptance checks
- [x] Test first: a pure helper (for example `startMode(search: string)`) returns `'up'` for `?start=trial` and `'in'` for an empty string, `?start=other` and anything else.
- [x] On the web app, `LoginScreen` shown as the gate starts in Create account when the address has `?start=trial`. Without it, and on the phone app, it starts in Log in as today.
- [x] The choice survives the "Your language" screen: fresh browser, open `/app/?start=trial`, pick a language, Continue: the title reads "Create your account".
- [x] Under that title, only when arriving this way, one line: "Try any plan free for 14 days. Cancel before the trial ends and you pay nothing." (this sentence is already in the catalog and in Vietnamese: no new wording).
- [x] "Back to log in" still works. A visitor who is already signed in goes straight into the app, as today.
- [x] Site test (same style as `src/site/siteIndex.test.ts`): in `docs/index.html` and in every page built by `scripts/site-parts.mjs`, each link whose text starts with "Start" goes to `/app/?start=trial`; each "Open Studwise" link still goes to `/app/`.
- [x] `node scripts/i18n-extract.mjs --check`, `npm test` and `npx tsc --noEmit` are green; the web app is rebuilt with `node scripts/build-web-hosted.mjs`.

Screen sketch (phone, arriving from a trial button)
```
+--------------------------------------+
| [mark] Studwise          (bank green)|
| Know what you made.      (serif)     |
+--------------------------------------+   <- paper sheet, rounded top
| Create your account      (serif)     |
| Try any plan free for 14 days.       |
| Cancel before the trial ends and     |
| you pay nothing.         (muted)     |
|                                      |
| Email        [                    ]  |
| Password     [                    ]  |
| Type the password again [         ]  |
| ( ) 8 characters  ( ) 1 uppercase .. |
| [ ->  Create account ]  (bank green) |
|        <- Back to log in             |
+--------------------------------------+
```
One hero (the headline), no new colors, no new motion.
Built 2026-12-13 (Engineering). The site links and the rebuilt web app are on `main`, so GitHub Pages serves them; the phone apps are unchanged by this item (web only). Released 2026-12-14 with the site at commit 47e89b8 (see releases.md). No shift has seen the live page yet: studwise.ai cannot be opened from a scheduled run.

## 2. RELEASED on the web app (2026-12-14), DONE-NOT-RELEASED on phones: Bathroom estimates miss three things a GC would catch
Why: a hall bath with a tub priced from the built-in bathroom job came out without the tub and shower trim, without baseboard, and with wall paint priced at under one hour of labor (insight 3). Under-pricing costs the contractor money on a signed job.
Size: small (`src/engine/jobTypes.ts`, `src/engine/catalog.ts`, tests in `src/engine/qa.test.ts`).

Acceptance checks (each one is a test that fails first)
- [x] Trim: bathroom with `showerType: 'tub'` and fixtures by the contractor has one `supply_shower_trim` line; with fixtures by the owner it has none. Tiled shower and shower stall still carry exactly one shower trim kit in the materials (no double count).
- [x] Baseboard: a new question `baseboardLf` ("New baseboard", LF, group Finish, default 16). Default answers give a `baseboard` line of 16 LF; 0 gives no line.
- [x] Paint: a new price-book task `paint_small_room` ("Prime and paint small room (walls, ceiling, trim)", unit EA, trade painting, Vietnamese name included) whose default labor equals `paint_room` labor for 150 SF of floor. A bathroom under 150 SF gets one `paint_small_room` and no `paint_room`; 150 SF and over keeps `paint_room` by floor area. A contractor's own price for the task in their price book still wins.
- [x] The existing "money adds up on client documents" and "catalog integrity" tests still pass for every job type.
- [x] New wording is in `src/i18n/catalog.json` and `src/i18n/vi.json` (`node scripts/i18n-extract.mjs --check` green).
- [x] The built-in bathroom default price per SF stays inside the "In line with your preset" band at mid finish (if not, say so in the shift log instead of changing presets: presets are the contractor's numbers).
Built 2026-12-13 (Engineering). In the rebuilt web app; the phone apps get it with the next over-the-air update. The default bathroom is inside the preset band but near its top, and a 40 SF tub bath now reads just above it: see the Engineering log.
Phones get it with the app update that waits on the EXPO_TOKEN approval (approvals.md). The note a small bath now shows is item 19.

## 3. DONE-NOT-RELEASED: Count the Claude cost of mailed-in receipts in the monthly AI spend
Why: the budget guard only counts calls made through the `ai` function, so the month's real spend is higher than the number the guard compares with the budget.
Size: small (`supabase/functions/receipts-in/index.ts`, `supabase/functions/_shared/aiBudget.ts`). No migration: `add_ai_spend` exists.

Acceptance checks
- [x] Test first (`src/cloud/aiBudget.test.ts`): a pure helper in `_shared/aiBudget.ts` builds the prices from the environment (no values: the listed Sonnet prices; `AI_PRICE_IN` / `AI_PRICE_OUT` override input and output; text that is not a number is ignored). The `ai` function uses the same helper, so both functions price a call the same way.
- [x] After Claude answers a mail, `receipts-in` adds the cost of that call with `add_ai_spend`, also when the answer held no receipt (the call was still paid for).
- [x] No spend is added when Claude was not asked: unknown address, mail-in off, wrong plan, mail already taken, over the daily limit, nothing to read.
- [x] A failed spend write never loses the receipt: the purchase is still saved.
- [x] `supabase/functions/receipts-in/check.ts` covers the three cases above with a Claude stand-in that returns a `usage` block. If Deno is not available on the shift, say so in the log; the pure helper test is the minimum.
- [x] Nothing about amounts is printed to the function log.
Decided (see decisions.md): the budget pause does not stop mailed receipts from being read; they are only counted.
Built 2026-12-14 (Engineering). On `main`, not deployed: the `ai` and `receipts-in` functions both changed and must be deployed together by Release (`receipts-in` with `--no-verify-jwt`, as its header says). Deno was available on the shift: `check.ts` and `check-confirm.ts` both pass.

## 4. IDEA: AI stop messages inside the composer, in the user's language
The server's messages for a paused budget, a used-up day and a missing plan arrive in English and are shown as a chat bubble on Home or a banner on New estimate. The app drops the server's `code` (`ai_budget`, `no_plan`, `free_plan`). Next step: keep the code, show the app's own translated sentence in place of the composer while AI is stopped, with the way out (Quick price; Me → Your plan). Proposed wording for a paused trial: "Studwise AI is paused on free trials until the 1st, or until your first payment goes through. Everything else keeps working."

## 5. READY: LVP on a concrete slab has no moisture barrier
Why: 900 SF of LVP on a slab listed demo, plank, transitions and baseboard only (insight 3 of 2026-12-13). A missing vapor barrier on a slab is a call-back the contractor pays for; a missing line is money left off a signed job.
Size: small (`src/engine/catalog.ts`, `src/engine/jobTypes.ts`, tests in `src/engine/qa.test.ts`). Same pattern as the membrane that tile already gets on a wood subfloor: decided by "What's under the floor?", no new question.

Acceptance checks (each one is a test that fails first)
- [ ] New material and new price-book task `lvp_underlayment` ("Underlayment / vapor barrier under LVP", unit SF, trade tile, Vietnamese name "Lớp lót / màng chống ẩm dưới sàn LVP"). Starting numbers from the Estimating Expert: labor per SF about one quarter of `tile_underlayment`, material per SF about one sixth of the `uncoupling` membrane, 5% waste. A contractor's own price for the task still wins.
- [ ] Flooring job, LVP, foundation `slab` or `basement`: one `lvp_underlayment` line with the same SF as the `lvp_floor` line. Foundation `crawl` (or any wood subfloor): none. Tile: never.
- [ ] Kitchen job with LVP on `slab` or `basement`: the same line, same SF as its `lvp_floor`. Basement job with `lvpSf` above 0: the same line for `lvpSf` (a basement floor is a slab).
- [ ] Flooring exclusions gain "Floor leveling beyond minor patching" and "Painting new baseboard (supplied primed)", each with its Vietnamese line ("Cân bằng sàn ngoài việc vá nhỏ", "Sơn len chân tường mới (đã sơn lót sẵn)").
- [ ] "Money adds up on client documents" and "catalog integrity" still pass for every job type.
- [ ] New wording is in `src/i18n/catalog.json` and `src/i18n/vi.json` (`node scripts/i18n-extract.mjs --check` green).
- [ ] Say in the shift log where the default flooring job lands against its built-in price per SF at mid finish (the default is a crawlspace, so it should not move). Presets are not changed.
Decided (decisions.md, 2026-12-14): the barrier is added by the foundation answer, not by a new question; new baseboard on a flooring job is not painted by us unless the contractor adds the line.

## 6. IDEA: First-run screens in the Studwise look
"Your language" (the first screen a new visitor sees) and "Pick your plan" use a heavy sans title; "Log in" uses the serif page title. Use `SERIF_TITLE` on both, and show the small brand mark and "Studwise" above "Your language" on first run only, so the step from the green website does not look like a different product.

## 7. IDEA: Screen-reader labels in the user's language
With the app in Vietnamese the field labels read aloud are still English ("Password", "Type the password again"): `accessibilityLabel` is skipped by the i18n extract. For the Quality shift's Accessibility Specialist to size.
Sized 2026-12-14 (Quality): small. Seen on the built web app in Vietnamese: the buttons "Tạo tài khoản" and "Về trang đăng nhập" are announced as "Create account" and "Back to log in", and the three fields keep English labels. Next step: `Button` and `Field` in `src/ui/kit.tsx` pass their label through the translator before setting `accessibilityLabel`; test first on the helper that picks the label. The page language is item 15.

## 8. IDEA: Live check that the same-surface layer rule holds in a real AI plan (shower membrane case)
Blocked for the team: needs a signed-in account and real AI calls. The rule is in the planning instructions and tested as text only.

## 9. IDEA: Redo the tutorial videos' screenshots in the green design (preview to the CEO first)

## 10. IDEA: Google Play listing readiness check against store/google-play

## 11. IDEA: Remove the 6 pre-redesign screenshots in store/screenshots/ so nobody uploads them (from the Growth log, 2026-12-13)

## 12. IDEA: The web app loads about 0.9 MB (compressed) of script before the first screen (from the Engineering log, 2026-12-13)
"Your language" and "Log in" need a few screens' worth of code, but the shared chunk holds the whole engine, the catalogs and every language. Next step for the Performance Engineer: find what in the shared chunk the first two screens do not use (translations other than the chosen language, the price catalog, PDF and signature code) and load it after sign-in. Acceptance check to write: a test on the built `docs/app` that fails when the scripts loaded by `index.html` grow past a set size.

## 13. IDEA: Server-side clean-up of mailed receipt copies, to match the Privacy Policy (from the Quality log, 2026-12-14)
The policy says the copy our server holds is removed within about a week. Today the only clean-up runs on a phone when it next picks up mail, so an account that does not open the app keeps its copy longer. Next step for the Backend Engineer: a scheduled clean-up of rows taken more than 7 days ago, and a decision (Product, flagged to the CEO) on mail that was never picked up. This removes data, so it needs a decision in decisions.md before it is built (rule 5).

## 14. IDEA: Clear the dependency alerts in the test and build tools (from the Quality log, 2026-12-14)
`npm audit` lists alerts, almost all in tools that never reach a user's phone or browser (test runner, linter, Expo command line). `npm audit fix` rewrites most of the lock file and moves Expo and React Native patch versions, so Quality did not apply it unattended. Next step for the Tech Lead: `npx expo install --fix`, then `npm audit fix`, then `npx expo-doctor`, tests, types, lint, and a check that the over-the-air runtime still matches the store build.

## 15. IDEA: Tell screen readers which language the page is in (from the Quality log, 2026-12-14)
On the web app the page stays marked as English after the user picks Vietnamese or another language, so a screen reader reads the words with the wrong voice. Next step: set the page language when the app language changes (web only); test first on a pure helper that maps the app language to the tag.

## 16. IDEA: 44-point touch targets on the rest of the app (from the Quality log, 2026-12-14)
`TAP` in `src/ui/tap.ts` is now used on Log in. Other small text links still rely on `hitSlop`, which does nothing on the web app (for example the link in `Section` in `src/ui/kit.tsx`). One screen per Quality run; extend the source check in `src/ui/tap.test.ts` as each screen is done.

## 17. DONE-NOT-RELEASED: Kitchen estimates miss three things a GC would catch
Why: a 160 SF kitchen with new tile, six new ceiling lights and contractor-supplied cabinets came out with no removal of the old floor, no ceiling paint and no baseboard (insight 3 of 2026-12-14). The kitchen is the largest job most users price, and each missing line is the contractor's money.
Size: small (`src/engine/jobTypes.ts`, tests in `src/engine/qa.test.ts`). No new price-book task and no new wording: all three questions reuse labels that exist in the catalog and in Vietnamese.

Acceptance checks (each one is a test that fails first)
- [x] Old floor: a new kitchen question `removeExisting` ("Remove existing flooring", yes/no, group Scope, default yes), placed right after "New flooring". With new tile or LVP and the answer yes: one `demo_floor` line with the kitchen floor SF. Answer no: none. "Keep existing" floor: none, whatever the answer.
- [x] Ceiling: a new kitchen question `ceilings` ("Paint ceilings too", yes/no, group Scope, default yes). Yes: one `paint_ceiling` line with the kitchen floor SF. No: none. The `paint_room` line stays as it is.
- [x] Baseboard: a new kitchen question `baseboardLf` ("New baseboard", LF, group Scope, default 20). With new tile or LVP and more than 0 LF: one `baseboard` line of that length. 0 LF, or "Keep existing" floor: none.
- [x] A saved kitchen estimate re-built with its old answers (none of the three new answers present) has exactly the lines it has today: no surprise price change on an estimate that is already out.
- [x] Default answers: the default kitchen has exactly one of each new line (`demo_floor` 150 SF, `paint_ceiling` 150 SF, `baseboard` 20 LF). The old floor adds a part of a haul-away load, so the materials list may round up to a second load: say in the shift log if it does.
- [x] "Money adds up on client documents" and "catalog integrity" still pass for every job type; `node scripts/i18n-extract.mjs --check` is green with no new string.
- [x] Say in the shift log where the default kitchen lands against the built-in price per SF at mid finish. If it leaves the "In line with your preset" band, say so and leave the preset alone (presets are the contractor's numbers).
Not in this item: garbage disposal (no price-book task exists; say if a contractor asks), a 120V outlet for a gas range.
Built 2026-12-14 (Engineering). In the rebuilt web app on `main`; phones get it with the next over-the-air update. The default kitchen stays in the preset band and its materials list now rounds up to a second haul-away load: see the Engineering log.

Screen sketch (phone, New estimate, Kitchen remodel, group Scope; the rows marked + are new)
```
+--------------------------------------+
| Scope                     (serif)    |
| Kitchen floor area      [ 150 ] SF   |
| Cabinet run             [  24 ] LF   |
| Cabinets          (We supply | Owner)|
| Countertop area         [  45 ] SF   |
| Backsplash tile area    [  30 ] SF   |
| New flooring   ( Tile | LVP | Keep ) |
|+ Remove existing flooring   [ Yes ]  |
|+ New baseboard          [  20 ] LF   |
|+ Paint ceilings too         [ Yes ]  |
| What's under the floor? ( ... )      |
+--------------------------------------+
```
Same rows, same controls as the questions around them: no new component, no new color. When "New flooring" is Keep, the two floor rows may stay visible (they add nothing); hiding them is a nice-to-have, not a check.

## 18. IDEA: The first screen in Spanish, and the "learning" note on top of the brand
Seen on the built web app at phone size (insight 1 of 2026-12-14). Two parts.
(a) Fixed this shift, test first: the green front door (headline, sub-line and the sample job card) was English on a Spanish first run. The five sentences are now in `src/i18n/es.json`. The web app must be rebuilt for it to show.
(b) Open: while the app waits to translate, the dark pill "Studwise is learning Español… 0%" sits on top of the Studwise mark at the top of Log in, and it shows before the visitor has an account, when the language screen has just said translation starts after sign-in. Next step: do not show the pill on the front door (before sign-in); test first on a pure helper that decides when the note shows (language chosen, work to do, signed in).

## 19. IDEA: A small job that is honestly above the preset should not read like a mistake
A 40 SF bath now reads "21% above your preset. Check scope or quantities." The price is right: small rooms cost more per SF (Code Reviewer and Estimating Expert agree, 2026-12-14). Next step: in `compareMessage`, when the price is above the band and the job is under half the job type's default size, say "{pct}% above your preset ({rate}). Small jobs often run higher per SF." and keep the flag as it is. New sentence goes in the catalog and in Vietnamese. Test first on `compareMessage` / `comparePrice` with a 40 SF and a 60 SF bath.

## 20. IDEA: Interior painting job says nothing about trim and doors, and buys new-drywall primer for a repaint
An 1,800 SF repaint lists walls, ceilings, patches, protection and cleanup (insight 3 of 2026-12-14). A homeowner expects doors, casings and baseboard to be painted; today they are neither a line nor an exclusion. The materials list also carries about 11 gallons of PVA drywall primer, which a repaint does not use (spot-prime the patches only). Next step: a yes/no "Paint trim and doors" with a count of doors, or an exclusion line; a repaint version of the wall task without the primer. The Estimating Expert writes the numbers before it is READY.

## 21. IDEA: A small share of a haul-away load should not buy a whole second dump run (from the Quality log, 2026-12-15)
Kitchen and bathroom demolition each carry one load; removing the old floor adds a small part of a load (about a quarter for a 150 SF kitchen, less for a hall bath), and the materials list rounds that up to a second full load. On a real job that flooring rides out with the demolition load. Steps to see it: New estimate, Kitchen, defaults, read the haul-away quantity with "Remove existing flooring" on and off. Next step for the Estimating Expert: decide the rule (for example, a remainder under a third of a load rides with the load before it), then the Mobile Engineer builds it test first. Presets stay as they are.

## 22. IDEA: Spanish speaks to the user two ways (from the Quality log, 2026-12-15)
The five new front-door sentences and the Log in form use the informal "tú"; three older sentences in `src/i18n/es.json` use the formal "usted" ("Solo usted ve esto…", "Diga o escriba…", "…revíselo"). Next step for the UX Writer: move the three to "tú" and add a line to `src/i18n/dicts.test.ts` so the two do not mix again.

Waiting on the CEO (not for the team): iPhone screen recording for Apple review; Stripe sign-in and keys; lawyer and insurance; D-U-N-S for Google Play.
