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
