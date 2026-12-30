# Quality and Security shift log

## 2026-12-14

No BLOCKER. Nothing found tonight has to stop the next release.

Note: the tool that attaches the repository was not offered to this run; the checkout already in place had push access, so the work went ahead on it. This is the first Quality entry, so the review covers the Engineering shift of 2026-12-13.

**QA Tester**
- `main` at the start: 364 tests green, `npx tsc --noEmit` green, `npx expo lint` clean, `node scripts/i18n-extract.mjs --check` up to date.
- Not done: the walk of sign-in, new estimate, quote, sign and invoice with the demo account. A scheduled run never signs in (rule 2).
- Not done: the live site. studwise.ai is not reachable from this run's network, so nobody on this shift has seen the pages GitHub Pages serves. Release: please check `/app/?start=trial` on the live site.
- Done instead: the built web app in `docs/` (the same files that are served) walked in a fresh browser at phone size. `/app/?start=trial` in English and in Vietnamese opens "Create your account" with the 14-day line after "Your language"; "Back to log in" is there; `/app/` opens Log in. No script errors on any of the three.
- No new bug.

**Code Reviewer** (commits 64f87d6, 1ebdf34, 3397a69, 88ef942)
- Backlog 1 (trial links): correct. The address is read once, only an exact `start=trial` counts, and the tests cover the look-alikes. The site test reads every page in `docs/`. Nothing to revert.
- Backlog 2 (bathroom): correct, and each acceptance check has a test. The small-room paint materials equal `paint_room` for 150 SF, so labor and materials agree. A saved estimate without the new baseboard answer gets no baseboard line when it is re-built with its old answers, which is the safe side.
- Answers to Engineering's questions: 16 LF is a fair default (a 5 by 8 hall bath has about 26 LF of wall less the tub, the door and the vanity). The preset should not move: it is the contractor's number. The "above your preset" note on a 40 SF bath is true to the trade (small baths cost more per SF), but the wording "check scope or quantities" may worry a user who did nothing wrong. For Product and the Estimating Expert to decide; not filed as a bug.
- One thing to watch, not a defect: the small-room paint line is one flat labor figure for any room under 150 SF. The Estimating Expert should confirm it against a painter's day rate.

**Security Engineer**
- Supabase security advisors read. Every table in the app's schema has row-level security on. Functions open to visitors who are not signed in are the five that are meant to be (public page, signing link, lead form); the ones flagged in the other product's schema on this project were read and each checks the caller.
- One account-safety setting in the Supabase dashboard is off. It is a dashboard switch, not code, so it is for the CEO. Neutral title only here; detail is in the Studwell project note `claude/quality-findings.md`.
- `npm audit`: alerts are almost all in test and build tools that do not ship to users. `npm audit fix` was tried on a clean tree and undone: it rewrites most of the lock file and moves Expo and React Native patch versions, which is not a change to make unattended. Filed as backlog 14.
- Function logs for the last 24 hours: the log query returned no rows, so there is nothing to report and nothing to conclude from it.
- No new table or function since the last migration (2026-12-09); nothing new to check for access.

**Privacy and Compliance**
- Backlog 1 and 2 collect nothing new: no change needed to Privacy or Terms.
- Checked two promises in the Privacy Policy against the database, counts only. Usage counts older than 90 days: none. Mailed receipt copies older than about a week: a small number remain. Cause: the only clean-up runs on a phone when it picks up mail. Filed as backlog 13. No legal text was changed. To flag in the CEO report: either the clean-up is built or the sentence in section 8 is reworded by the lawyer.

**Accessibility Specialist** (screen audited: Log in / Create account, web app at phone size, English and Vietnamese)
- Contrast: every text on the screen is at or above 4.5 to 1.
- Fixed, test first: "Show password" was 20 points tall and "Forgot password?" 27; `hitSlop` does nothing on the web app. New `src/ui/tap.ts` (`TAP`, 44 points) is used by the three small controls on the screen, with `src/ui/tap.test.ts` as the guard. Measured after the rebuild: both are 44 tall.
- Web app rebuilt with `node scripts/build-web-hosted.mjs` and walked again; `docs/` on `main` holds the fix.
- Filed: backlog 7 sized (labels read aloud stay English), backlog 15 (page language stays English), backlog 16 (other screens).

**Left for later**
- The signed-in walk and the live-site walk (see QA above).
- Backlog 13 to 16.

**Next shift must know**
- Release: tests are now 366. This shift changed `src/ui/LoginScreen.tsx` and rebuilt `docs/app`, so the site push carries a new web app; the phone apps get the larger touch targets with the next over-the-air update.
- Report: tell the CEO about the dashboard setting and the receipt clean-up gap (detail in `claude/quality-findings.md` in the Studwell project), and that the live site and the signed-in flow were not checked by Quality.
- Commits this shift: 2 (limit 6).

## 2026-12-15 (mode: build)

No BLOCKER. Nothing found tonight has to stop the next release.

Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it. Review covers everything since the last Quality entry (47e89b8): Release, Report, Growth, Product and Engineering of 2026-12-14.

**QA Tester**
- `main` at the start (e8a999a): 380 tests green, `npx tsc --noEmit` green, `npx expo lint` clean, `node scripts/i18n-extract.mjs --check` up to date.
- Not done: the walk of sign-in, new estimate, quote, sign and invoice with the demo account. A scheduled run never signs in (rule 2). So the three new kitchen questions have not been seen on a screen by anyone on the team, only by their tests.
- Not done: the live site. studwise.ai is still refused by this run's network.
- Done instead: the built web app in `docs/` walked in a fresh browser at phone size: Your language, Español, Log in, Forgot password (stopped before sending a reset mail). The Spanish front door is in the build and reads in Spanish; no script errors on any screen.
- Seen again, already filed (backlog 18b): the "learning Español… 0%" note shows before sign-in.
- One new item from the estimate numbers: backlog 21 (a second haul-away load for a small share of one).

**Code Reviewer** (commits 11bd5b6, 583eb61, d0d2cff, 5d3e9fc, f63d3dc; board-only commits read, nothing to review in them)
- 11bd5b6 (canonical addresses): correct; the site test covers every page. Nothing to revert.
- 583eb61 (Spanish front door): the five sentences are natural Spanish. They use "tú" while three older sentences use "usted": backlog 22.
- d0d2cff (kitchen, backlog 17): correct. Each acceptance check has a test; "Keep existing" gives no removal and no baseboard; an old saved kitchen keeps its 23 lines. Zero or empty baseboard gives no line.
- Answers to Engineering: 20 LF is a fair default baseboard for a kitchen (cabinets cover most of the walls). The second haul-away load is too much for 150 SF of old floor: about a quarter of a load is rounded up to a whole one. The same rounding touches the bathroom estimate from the night before. It is a pricing rule, not a defect in the commit: filed as backlog 21 for the Estimating Expert. The default kitchen stays inside the preset band, so it does not hold the release.
- 5d3e9fc (receipts spend, backlog 3): correct. One price helper for both functions; the cost is added once per answered call and never when Claude was not asked; a failed write keeps the receipt; no amount in the log. The stricter reading of the two price settings is the safe side. As decided, mailed receipts are counted but not stopped by the budget pause; noted here so nobody reads that as a miss.
- f63d3dc: the rebuilt web app matched `src/` (checked by rebuilding tonight).
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read. Same picture as yesterday: every table in the app's schema has row-level security on; the functions open to visitors who are not signed in are the same five that are meant to be. Nothing new flagged.
- The dashboard account-safety setting from yesterday is still off (for the CEO; detail in `claude/quality-findings.md` in the Studwell project).
- Migrations: the project's latest for this app is still `ai_budget`, matching the repository. The project also holds one newer migration that belongs to another product on the same project and is not in this repository; its table is closed to app users. Noted, not changed.
- Function and API logs, last 24 hours: about 130 lines, every request answered with success, no error or warning line.
- `npm audit`: unchanged (backlog 14). Not applied unattended, same reason as yesterday.
- Backlog 3 adds no table, no function and no new access path; it writes one number through the server-only function that already existed.

**Privacy and Compliance**
- Backlog 17, backlog 3, the canonical addresses and the Spanish front door collect nothing new: no change needed to Privacy or Terms. Mailed receipts being read by Anthropic is already in section 6.
- Counts only: usage counts older than 90 days: none. Mailed receipt copies older than about a week: the same small number as yesterday still remains. Backlog 13 is still an IDEA waiting for a decision. Still to flag in the CEO report: build the clean-up or have the lawyer reword section 8. No legal text was changed.

**Accessibility Specialist** (screen audited: Your language, web app at phone size, English and Spanish)
- Touch targets: every row and the button are 52 points tall. Contrast: the gray English names on the pale panel are 5.0 to 1, all other text higher. The picked row is shown by weight and a check mark, not by color alone.
- Fixed, test first: a screen reader said only the English name for each row ("Vietnamese" for a row that shows "Tiếng Việt"), so someone who cannot read English could not find their language by ear. The label now starts with the words on the row ("Tiếng Việt, Vietnamese"); the list is announced as one radio group. New helper `spokenName` in `src/i18n/languages.ts`, guard in `src/i18n/languages.test.ts`.
- Web app rebuilt with `node scripts/build-web-hosted.mjs` and walked again: labels confirmed in the built app, no script errors.
- Still open from this screen: the page language stays English (backlog 15). Backlog 16 goes on, one screen per run; next: Forgot password and Create account were measured tonight and are already 44 or more, so the next screen is the first one behind sign-in that can be read from source (Me).

**Left for later**
- The signed-in walk and the live-site walk.
- Backlog 13 to 16, 21, 22.

**Next shift must know**
- Release: tests are now 383. This shift changed `src/ui/LanguageScreen.tsx` and `src/i18n/languages.ts` and rebuilt `docs/app`, so the site push carries a new web app; phones get the label fix with the next over-the-air update (still waiting for the secret in approvals.md). `ai` and `receipts-in` are reviewed and may be deployed together as Engineering asked.
- Report: no blocker. Tell the CEO the dashboard setting and the receipt clean-up gap are both still open, and that Quality still cannot open studwise.ai or sign in, so the new kitchen questions are tested but not seen on a screen.
- Commits this shift: 3 (limit 6). Backlog items built: none; one accessibility fix.

## 2026-12-16 (mode: build)

No BLOCKER. Nothing found tonight has to stop the next release.

Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it. Review covers everything since the last Quality entry (cc425b5): Release, Report, Growth, Product and Engineering of 2026-12-15.

**QA Tester**
- `main` at the start (cf7b16b): 409 tests green, `npx tsc --noEmit` green, `npx expo lint` clean, `node scripts/i18n-extract.mjs --check` up to date.
- Not done: the walk of sign-in, new estimate, quote, sign and invoice with the demo account. A scheduled run never signs in (rule 2). So the vapor barrier line and the new basement question have not been seen on a screen by anyone on the team, only by their tests.
- Not done: the live site. studwise.ai is still refused by this run's network (fourth night). GitHub Pages reports the deploy of cf7b16b as a success.
- Done instead: the built web app in `docs/` walked in a fresh browser at phone size: Your language, the green front door, Log in. No script errors. The new wording of backlog 5 and 23 is in the built script.
- No new bug filed.

**Code Reviewer** (commits 5b7ecaf, 080f228, 6622a38, 3c39c39, 94cd1c1; board-only commits read, nothing to review in them)
- 5b7ecaf (llms.txt): correct. Links only public pages, states no price; its test holds both. Each claim was checked against the pages it points to (see Privacy below).
- 080f228 (Spanish, backlog 22): the seven sentences read naturally in the informal voice and the guard test names the formal forms. Nothing to revert.
- 6622a38 (backlog 5): correct. Each acceptance check has a test. The barrier follows the foundation answer on flooring and kitchen, and the LVP area on a basement, as decisions.md says. A contractor's own price wins.
- 3c39c39 (backlog 23): correct. Checked beyond the tests: opening a saved estimate passes its saved answers through unchanged (no defaults are merged in), so a basement saved before tonight keeps its price, and its new yes/no row shows "No", which matches what is priced. The pinned 45 lines are a good guard.
- 94cd1c1: the rebuilt web app matched `src/` (checked by rebuilding at the start of this shift: no difference).
- Answer to Engineering: the basement with 90 LF of outside wall reading about 30% above the preset is not a defect and not a reason to move the preset. The built-in price per SF is for a conversion with inside walls only. It is a wording matter: added to backlog 19 with a suggested sentence.
- Small note, not filed: on a saved basement with no "What's under the floor?" answer, no chip is picked on that row; the price is the old one. Harmless.
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read. Same picture as yesterday: every table in the app's schema has row-level security on; the functions open to visitors who are not signed in are the same five that are meant to be. Nothing new flagged for this app.
- The dashboard account-safety setting is still off (for the CEO; detail in `claude/quality-findings.md` in the Studwell project).
- Migrations: the project's latest for this app is still `ai_budget`, matching the repository. Backlog 5, 22 and 23 add no table, no function and no access path.
- Functions: `ai` and `receipts-in` are both at the version Release deployed, both active; sign-in check on `ai`, none on `receipts-in`, as designed.
- Logs, last 24 hours: about 100 lines, all routine database lines, no error or warning. No request reached the API or any function in the window, so the deploy of `ai` and `receipts-in` is still not proven by a live call. The first real call will be the proof.
- `npm audit`: 21 alerts, one more of the middle grade than on 2026-12-14; which package is new was not traced. Almost all are in test and build tools. Not applied unattended, same reason as before (backlog 14).

**Privacy and Compliance**
- Backlog 5, 22 and 23 collect nothing new: no change needed to Privacy or Terms.
- `docs/llms.txt` checked line by line against the policy pages and the home page: no data sold and no ads, the 14-day trial, cancel any time, the company name and town, English and Vietnamese. All match. It states no price.
- Counts only: usage counts older than 90 days: none. Mailed receipt copies older than about a week: the same small number still remains. Backlog 13 is still an IDEA waiting for a decision. Still to flag in the CEO report: build the clean-up or have the lawyer reword section 8. No legal text was changed.
- The growth draft of 2026-12-15 is a draft in `company/drafts/`; nothing was sent.

**Accessibility Specialist** (screen audited: Me, read from source; it is behind sign-in)
- Touch targets: every row is at least 52 points tall; the company header is 64. Contrast: gray values and section titles on the page and on white are above 4.5 to 1; the pale arrow at the end of a row is decoration.
- Fixed, test first: a screen reader said only the title of a row and only in English. "Backup" was read without "This phone only", "Studwise AI" without On or Off, "Markup and tax" without the numbers, "Receipts" without how many wait. The row now says its title, the line under it and its value, in the user's language. New helper `spokenRow` in `src/ui/spoken.ts`, guard in `src/ui/spoken.test.ts`; `ListRow` in `src/ui/kit.tsx` uses it, so the same fix reaches Settings and the four other screens that use the row.
- Web app rebuilt with `node scripts/build-web-hosted.mjs` and walked again to Log in: no script errors. Not heard on the Me screen itself (behind sign-in).
- Still open on this screen: the company header's label is English only (backlog 7, note added there). Next screen for backlog 16: New estimate (`src/app/(tabs)/new.tsx`), from source.

**Left for later**
- The signed-in walk and the live-site walk.
- Backlog 13 to 16; the rest of backlog 7.

**Next shift must know**
- Release: tests are now 412. This shift changed `src/ui/kit.tsx`, added `src/ui/spoken.ts` and rebuilt `docs/app`, so the site push carries a new web app with backlog 5, 22, 23 and the row labels; phones get them with the next over-the-air update (still waiting for the secret in approvals.md). Nothing to deploy on the server.
- Release / Site Reliability: read the function log for the first calls to `ai` and `receipts-in`; none has happened since the deploy.
- Report: no blocker. Still open for the CEO: the dashboard setting, the receipt clean-up gap, the EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs. Quality has now gone four nights without seeing the live site or anything behind sign-in.
- Commits this shift: 3 (limit 6). Backlog items built: none; one accessibility fix.


## 2026-12-17 (mode: build)

No BLOCKER. Nothing found tonight has to stop the next release.

Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it. Review covers everything since the last Quality entry (96b752b): Release, Report, Growth, Product and Engineering of 2026-12-16.
Office not updated: no artifact tools. The seats of the five Quality roles are stale, and no CEO order could be read or closed by this shift (third shift in a row).

**QA Tester**
- `main` at the start (8598f41): 427 tests green, `npx tsc --noEmit` green, `npx expo lint` clean, `node scripts/i18n-extract.mjs --check` up to date.
- Not done: the walk of sign-in, new estimate, quote, sign and invoice with the demo account. A scheduled run never signs in (rule 2). The new price note of backlog 19 and the load count of backlog 21 have been seen only by their tests.
- Not done: the live site. studwise.ai is still refused by this run's network (fifth night).
- Done instead: the built web app in `docs/` walked in a fresh browser at phone size: Your language, the green front door with Log in; then the home page, Help, Privacy and Terms from `docs/`. No script errors. The two new sentences of backlog 19 are in the built script.
- One bug filed from the review: backlog 28.

**Code Reviewer** (commits 1973d1b, 1daa838, 0684438, 2d36ee0, cacb691; 0c666f4 and the board-only commits read, nothing to review in them)
- 1973d1b (link previews): correct. Seven pages, one set of tags each, the picture is on the site and is the size the tags say (checked on the file). The test rebuilds nothing but reads every sitemap page.
- 1daa838 (Spanish, backlog 18c): the two sentences read naturally and in the informal voice of backlog 22; the guard names all five Log in answers.
- 0684438 (backlog 21): correct. The rule is what the item says: 1.3 loads buys 1, 1.35 buys 2, never less than 1. Only the haul-away load is counted this way; a test holds every other material to a whole purchase unit. Several small demolition lines add up first and are rounded once, which is the right order. A saved estimate is not re-priced.
- 2d36ee0 (backlog 19): correct against its acceptance checks; each has a test. A contractor's own job type and a size of 0 give no size class, so nothing can break on an old saved estimate. Against past jobs the old sentences stay.
- Found in 19, filed as backlog 28: the reassuring sentence has no upper limit. A small job far above its preset (a typing mistake in a quantity) also reads "Normal for a small job". The flag and color still warn. A pricing rule for the Estimating Expert, not a defect against the item as written; it does not hold the release.
- Answer to Engineering: yes, 320 SF of tile reading "Normal for a small job" is the wrong reason; backlog 26 fixes it and should be built before or together with the phone release of 19 if that is cheap.
- cacb691: the rebuilt web app matched `src/` (checked by rebuilding at the start of this shift: no difference).
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read. Same picture as yesterday: every table in the app's schema has row-level security on; the functions open to visitors who are not signed in are the same five that are meant to be. Nothing new flagged for this app.
- The dashboard account-safety setting is still off (for the CEO; detail in `claude/quality-findings.md` in the Studwell project).
- Migrations: the project's latest for this app is still `ai_budget`, matching the repository. Backlog 18c, 19 and 21 and the link previews add no table, no function and no access path.
- Functions: `ai` and `receipts-in` are at the same versions as yesterday, both active; sign-in check on `ai`, none on `receipts-in`, as designed.
- Logs, last 24 hours: about 150 lines, no error or warning line; every request answered with success. `ai` took its first calls since the deploy and answered them with success, so that deploy is now proven by a live call. `receipts-in` has still had none.
- `npm audit`: 22 alerts, one more of the middle grade than last night. The lock file has not changed since 2026-12-09, so it is a newly published notice on a package already there, not a new package. Almost all are in test and build tools. Not applied unattended, same reason as before (backlog 14).

**Privacy and Compliance**
- Backlog 18c, 19 and 21 collect nothing new: no change needed to Privacy or Terms.
- Link previews: the tags repeat each page's own title and sentence and one picture of the app with sample data; no tracking script was added, nothing is sent anywhere. No policy change needed.
- The growth draft of 2026-12-16 is a draft in `company/drafts/`; nothing was sent.
- Counts only: usage counts older than 90 days: none. Mailed receipt copies older than about a week: the same small number still remains. Backlog 13 is still an IDEA waiting for a decision. Still to flag in the CEO report: build the clean-up or have the lawyer reword section 8. No legal text was changed.

**Accessibility Specialist** (screen audited: New estimate, `src/app/(tabs)/new.tsx`, read from source; it is behind sign-in)
- Touch targets: the fields, the "Type of work" drop-down, the two-way switch and the photo buttons are 44 points or more.
- Fixed, test first: with several photos added, a screen reader said "Remove photo" for each one, in English, and not as a button, so nobody could tell which photo they were about to take off. Each photo is now a button that says "Remove, Photo 2" in the user's language (words already in the catalog; Vietnamese: "Gỡ, Ảnh 2"). Guard in `src/ui/spoken.test.ts`.
- Filed, not fixed: the three underlined words inside the banners ("Remove" twice, "write the work list yourself") are under 44 points and are not marked as links (note on backlog 16). The composer's "More options", "Talk" and "Describe the job" and the drop-down's label are still English for a screen reader (note on backlog 7).
- Web app rebuilt with `node scripts/build-web-hosted.mjs` and walked again to Log in: no script errors. Not heard on the screen itself (behind sign-in).
- Next screen for backlog 16: the work list (`src/app/work.tsx`), from source.

**Left for later**
- The signed-in walk and the live-site walk.
- Backlog 13 to 16, 28; the rest of backlog 7.

**Next shift must know**
- Release: tests are now 429. This shift changed `src/app/(tabs)/new.tsx` and rebuilt `docs/app`, so the site push carries a new web app with backlog 18c, 19, 21 and the photo labels; phones get them with the next over-the-air update (still waiting for the secret in approvals.md). Nothing to deploy on the server.
- Product (Estimating Expert): backlog 28 needs one number from you, the distance above which the small-job sentence stops reassuring. It fits in the same change as backlog 26.
- Report: no blocker. Still open for the CEO: the dashboard setting, the receipt clean-up gap, the EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs (five nights without the live site or anything behind sign-in). New for the CEO: no shift since the office page was added has had the tools to update it, so the seats there are stale and any order placed there has not been read.
- Commits this shift: 2 (limit 6). Backlog items built: none; one accessibility fix.


## 2026-12-18 (mode: build)

No BLOCKER. Nothing found tonight has to stop the next release.

Note: the tool that attaches the repository was again not offered to this run; the checkout already in place had push access, so the work went ahead on it. Review covers everything since the last Quality entry (9ecf87a): Release, Report, Growth, Product and Engineering of 2026-12-17.
Office: the five Quality seats were updated this shift (the database tool was offered tonight under another name). MODE is build, so orders are the Product shift's to read; none was touched here.

**QA Tester**
- `main` at the start (34dabcd): 458 tests green, `npx tsc --noEmit` green, `npx expo lint` clean, `node scripts/i18n-extract.mjs --check` up to date.
- Not done: the walk of sign-in, new estimate, quote, sign and invoice with the demo account. A scheduled run never signs in (rule 2). The price notes of backlog 26 have been seen only by their tests.
- Not done: the live site. studwise.ai is still refused by this run's network, and the page reader asked for a permission nobody was there to give (sixth night). So it is not confirmed from here that the site serves the new signing page.
- Done instead, in a fresh browser at phone size on the built `docs/`: home, Help, Privacy, Terms, Contact, Delete your account, Choose a new password all open with their titles; the web app opens on "Your language". No script errors anywhere.
- The signing page walked with the server stood in for by the test browser (the live server was not called): no signal → "Can't load this right now" with "Try again" (320 x 54 points); again no signal → the same card; server error → the same card; unknown token → "This link isn't available", no button; a document → the document and the signing card; no token → "This link isn't available". Backlog 29 does what its checks say.
- No new bug filed from the walk.

**Code Reviewer** (commits 1e8bd7d, fe979d6, 539665e, 5d0c91c, 9d86365; the board-only commits read, nothing to review in them)
- 1e8bd7d (structured data on the home page): correct. One block, it parses, three types, no price and no rating. The company name, town and support address it carries are already on Privacy, Terms and Contact.
- fe979d6 (Choose a new password with no signal): correct, one line, tested. The same sentence as Log in.
- 539665e (backlog 29): correct against every acceptance check; walked as above. While a retry runs the button is hidden, so a double tap cannot send two requests. Known and accepted (decision of 2026-12-17): any failure shows the card, also a fault in the page itself after a good answer.
- Found in 29 and fixed (see Accessibility): nothing was read out after "Try again".
- 5d0c91c (backlog 26): correct against its checks; each has a test. The reason is read from the two answers the item names and only against the preset; with no answers (an old saved estimate) nothing changes. Below the preset and in line read as before.
- 9d86365: the rebuilt web app matches `src/` (rebuilt at the start of this shift: no difference).
- Answer to Engineering on 26: yes, acceptable. A tile floor with a mistyped area keeps the tile sentence, and the flag and its color still warn; the item says these two sentences get no limit in 28, and a limit for them needs a tile price to measure against (the "second built-in flooring price" named in item 26). Nothing to add to 28.
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read. Same picture as yesterday: every table in the app's schema has row-level security on (counted: none without); the functions open to visitors who are not signed in are the same five that are meant to be. Nothing new flagged for this app.
- The dashboard account-safety setting is still off (for the CEO; detail in `claude/quality-findings.md` in the Studwell project).
- Migrations: the project's latest for this app is still `ai_budget`, matching the repository. Backlog 26 and 29 add no table, no function and no access path; the signing page calls the same function with the same argument.
- Functions: `ai` and `receipts-in` are at the same versions as yesterday, both active; sign-in check on `ai`, none on `receipts-in`, as designed.
- Logs, last 24 hours: about 100 lines, no error line. Two warning lines, both notices from the platform's own sign-in service about its settings, not from this app; nothing to do. No call to `ai` or `receipts-in` in the period.
- `npm audit`: 22 alerts, the same count as last night; the lock file has not changed. Not applied unattended (backlog 14).

**Privacy and Compliance**
- Backlog 26 and 29, the password page line and the structured data collect nothing new and send nothing anywhere new: no change needed to Privacy or Terms. The structured data repeats company details the policy pages already publish.
- The growth draft of 2026-12-17 is a draft in `company/drafts/`; nothing was sent.
- Counts only: usage counts older than 90 days: none. Mailed receipt copies older than about a week: the same small number still remains. Backlog 13 is still an IDEA waiting for a decision. Still to flag in the CEO report: build the clean-up or have the lawyer reword section 8. No legal text was changed.

**Accessibility Specialist** (screen audited: the client signing page when loading fails, `public/sign.html`; walked in a browser, it is not behind sign-in)
- Touch targets: "Try again" is 54 points high and as wide as the card. Text and button colors pass contrast.
- Fixed, test first: after "Try again" the button disappears while the page loads, and a screen reader user was left with nothing read out, whatever came back. Focus now goes to the heading of what the page shows: the card title on another failure or a dead link, the document title when the document comes. The first load does not move focus. Three tests in `src/site/signPage.test.ts`; checked in the browser in all five cases above. `docs/sign.html` is the same file.
- Filed, not fixed: the language pill in the top bar of the signing page is 34 points high (note on backlog 16).
- Not heard with a real screen reader; checked by where focus lands.
- Next screen for backlog 16: the work list (`src/app/work.tsx`), from source (it was tonight's plan; the new signing card went first because it can be walked).

**Left for later**
- The signed-in walk and the live-site walk.
- Backlog 13 to 16, 28; the rest of backlog 7.

**Next shift must know**
- Release: tests are now 461. This shift changed `public/sign.html` and `docs/sign.html` (focus after "Try again"); the web app was not changed and `docs/app` is as Engineering left it. The site push carries backlog 29 with this fix and backlog 26 in the web app; phones need the over-the-air update for 26 (still waiting for the secret in approvals.md). Nothing to deploy on the server. Please confirm from your run, if you can reach it, that the live signing page shows the new card.
- Engineering: backlog 28 is clear to build as written; the reason sentences of 26 stay unlimited.
- Report: no blocker. Still open for the CEO: the dashboard setting, the receipt clean-up gap, the EXPO_TOKEN secret, and allowing studwise.ai for scheduled runs (six nights without the live site or anything behind sign-in). The office seats of Quality are current again.
- Commits this shift: 2 (limit 6). Backlog items built: none; one accessibility fix.


## 2026-12-21 (mode: build)
Run notes: the repository was already cloned in the workspace; the add-repo tool was not offered to this run, so the clone was used as it was (on `main`, pulled). No `company/PAUSED`. The live site and anything behind sign-in were not reachable (this run's network does not allow studwise.ai; no sign-in was made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, seventh night.

**QA Tester**
- `main`: `npm test` 499 passed (48 files), `npx tsc --noEmit` clean, `npx expo lint` clean, `node scripts/i18n-extract.mjs --check` green. The web app rebuilt from `src/` at the start of the shift matched `docs/app` (no difference), before tonight's change.
- Live walk: not done (see above).

**Code Reviewer** (commits since the last review: 6808023, 99659fc, b13091c, abaf0e6; the rest are board or log commits)
- 6808023 (site notes to quote): correct on a read. Notes go first, labeled "Site notes N"; a PDF goes as a document block; the size rule is skipped only when notes are attached. The server function passes the message through unchanged, so a PDF block is accepted. Not blocking, to size later: the server body limit (about 14 MB) is below what six 6 MB PDFs would send, and the answer then says "try fewer photos", which does not name notes. Neutral title for the board: "Large site-notes PDFs: wording of the too-big answer".
- 99659fc: one-line prompt wording change, tested. Correct.
- b13091c (backlog 28): `sizeExplains` is a pure function with tests for both sides of each limit; the old sentences return past the limit. Correct.
- abaf0e6 (backlog 24): new tarp, protection task and 10-yard dumpster exist in English and Vietnamese; nails halved on shingles only; roof test file covers each check. Correct.
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read. Same picture as before for this app: no table without row-level security (0 of 20 in the public schema); the five functions open to visitors in the public schema are the same five that are meant to be. The advisor also lists the separate `ringo` schema and its functions; they are not in this repository's migrations and were not touched. The dashboard account-safety setting is still off (for the CEO).
- Migrations: latest is still `cadence_config`, matching the repository; none added since. Edge functions: `ai` (v21) and `receipts-in` (v21) are unchanged from the repository's last change; no new function.
- Logs, last 24 hours: one error-class line, from the database's own log, nothing from `ai` or `receipts-in`. Not followed further (no sign of a fault in the app).
- `npm audit`: 22 alerts (1 low, 15 moderate, 2 high, 4 critical), the same count as before; the lock file did not change. Not applied unattended (backlog 14).

**Privacy and Compliance**
- Site notes (6808023): the contractor's own notes or photos go to the AI only when the contractor attaches them, through the same account-checked function as photos today; nothing is stored beyond the estimate. Whether the Privacy page names "notes and PDFs" next to photos is a wording question for the report: flagged for the CEO, no legal text changed.
- Counts only: no new table, no change to retention. Backlog 13 still waits for a decision.

**Accessibility Specialist** (screen audited: the work list, `src/app/work.tsx`, from source)
- Fixed, test first: the section name button was under 44 points high; it now uses `TAP`. One test added in `src/ui/tap.test.ts`; web app rebuilt.
- Filed on backlog 16: each work row has the spoken label "Change <name>" only, so quantity and cost are not read; the fix is small.
- Not heard with a real screen reader.

**Left for later**: the signed-in walk and the live-site walk; backlog 13 to 16; the rest of backlog 7.

**Next shift must know**
- No BLOCKER. Release: tests are now 499; this shift changed `src/app/work.tsx`, `src/ui/tap.test.ts` and rebuilt `docs/app`; nothing for the server. The site push carries it; phones get it with the next over-the-air update.
- Engineering: backlog 16 has a new small step (spoken label of a work row).
- Report: for the CEO, flag "Privacy page wording for site notes" and the still-open items (dashboard setting, receipt clean-up gap, EXPO_TOKEN secret, allowing studwise.ai for scheduled runs).
- Office not updated: no artifact tools in this run.
- Commits this shift: 1 (limit 6).


## 2026-12-22 (mode: build)
Run notes: the repository was already cloned in the workspace (add-repo tool not offered), pulled `main`. No `company/PAUSED`. The live site and anything behind sign-in were not reachable (no sign-in made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, eighth night.

**QA Tester**
- `main`: `npm test` 524 passed (50 files) before the change, 525 after; `npx tsc --noEmit` clean; `npx expo lint` clean.
- Live walk: not done (see above).

**Code Reviewer** (commits since the last review: f78b15d, 3a695ce; the rest are board, log or rebuild commits)
- f78b15d (learning note off before sign-in): pure gate function with tests; same gate as the root stack. Correct.
- 3a695ce (reset page words and password rule): the rule is one shared list, a test keeps the page equal to the app; a failed request is answered in the page's own words; the server's words never reach the screen. Correct.
- 20c5feb/9d37e63: log and rebuild only. Nothing reverted.

**Security Engineer**
- Supabase security advisors read: no table without row-level security; the public-schema functions open to visitors are the same five meant to be. Seven server-only tables have row-level security and no policy by design. The separate `ringo` schema is not in this repository and was not touched. Dashboard account-safety setting still off (for the CEO).
- No migration or function change since the last shift.
- `npm audit`: 34 alerts now (1 low, 14 moderate, 15 high, 4 critical) against 22 logged before; the lock file did not change, so the count follows the advisory database. Not applied unattended (backlog 14).

**Privacy and Compliance**
- No new data use in the two commits. Reset page sends only the new password to the sign-in service, as before. Privacy page wording for site notes is still flagged for the CEO.

**Accessibility Specialist** (screen audited: the reset-password page, from source)
- Fixed, test first: the answer message was not a live region, so a screen reader did not announce "saved" or an error; it is now `role="status"` with `aria-live="polite"`, in `public/` and `docs/`. One test added.
- Not heard with a real screen reader.

**Left for later**: the signed-in walk and the live-site walk; backlog 13 to 16.

**Next shift must know**
- No BLOCKER. Release: tests are 525; this shift changed only `public/reset.html`, `docs/reset.html` and its test. The site push carries it; nothing for the server or phones.
- Report: flag the audit count rise (neutral), Privacy page wording for site notes, dashboard setting, studwise.ai access for scheduled runs.
- Office not updated: no artifact tools in this run.
- Commits this shift: 1 (limit 6).


## 2026-12-24 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), pulled `main`. No `company/PAUSED`. The live site and anything behind sign-in were not reachable (no sign-in made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, ninth night.

**QA Tester**
- `main` (08ef4be): `npm test` 546 passed (52 files); `npx tsc --noEmit` clean; `npx expo lint` clean. Nothing to fix.
- Live walk: not done (see above).

**Code Reviewer** (commits since the last review: bca163f backlog 4, 5d33ffb backlog 15, 08ef4be backlog 16; the rest are board or log commits)
- bca163f (AI stop sentences): the server code is kept, the app shows its own sentence, unknown code gets the generic one; tests added. Correct.
- 5d33ffb (page language): pure function, no-op on phones, tests added. Correct.
- 08ef4be (44-point targets, spoken work rows): shared tap size, one spoken-label helper, tests added. Correct.
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read: every table in the app's schema has row-level security; the public functions open to visitors are the same five meant to be. Tables with row-level security and no policy are server-only by design. The separate `ringo` schema is not in this repository and was not touched. Dashboard account-safety setting still off (for the CEO).
- No migration or function change since the last shift. No key or token found in source beyond the public client key meant for the app.
- `npm audit`: 23 alerts now (1 low, 14 moderate, 4 high, 4 critical), down from 34; the lock file did not change, so the count follows the advisory database. Not applied unattended (backlog 14).

**Privacy and Compliance**
- No new data use in the three commits. Privacy page wording for site notes is still flagged for the CEO.

**Accessibility Specialist** (screens audited from source: new-job banner actions, work list rows)
- Banner action is a link with a 44-point target; work rows now speak name, quantity, unit and cost. Correct. No change needed.
- Not heard with a real screen reader.

**Left for later**: the signed-in walk and the live-site walk; backlog 7, 13, 14.

**Next shift must know**
- No BLOCKER. Release: tests are 546; this shift changed nothing in code. The three engineering commits are DONE-NOT-RELEASED as the earlier logs say; nothing new for the server.
- Report: flag the audit count (down to 23), Privacy page wording for site notes, dashboard setting, EXPO_TOKEN secret, studwise.ai access for scheduled runs.
- Office updated for the five Quality roles.
- Commits this shift: 1 (limit 6).


## 2026-12-25 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), pulled `main`. No `company/PAUSED`. The live site and anything behind sign-in were not reachable (no sign-in made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, tenth night.

**QA Tester**
- `main` (cac22ba): `npm test` 571 passed (54 files); `npx tsc --noEmit` clean; `npx expo lint` clean. Nothing to fix.
- Live walk: not done (see above).

**Code Reviewer** (commits since the last review: 472865a model tiers, fc0b21c ai function tier field, 3c18383 backlog 6 and 7; the rest are board, log or company-file commits)
- 472865a, fc0b21c: the app sends only "fast" or nothing; the server maps anything else to the strong model, so a caller cannot pick a costlier model; spend is counted at each tier's own price; tests added. Correct. The server function change is not deployed yet (Release shift, as the board says).
- 3c18383: first-run screens and spoken labels, pure helper with tests. Correct.
- Nothing reverted.

**Security Engineer**
- Supabase security advisors read: same findings as last shift, nothing new. Tables with row-level security and no policy are server-only by design; the five public functions open to visitors are the intended ones; the separate `ringo` schema is not in this repository and was not touched. Dashboard account-safety setting still off (for the CEO).
- Migration change since last shift: none. Function change: the AI function (reviewed above). No key or token in source beyond the public client key meant for the app.
- `npm audit`: 23 alerts (1 low, 14 moderate, 4 high, 4 critical), same as last shift. Not applied unattended (backlog 14).

**Privacy and Compliance**
- No new data use. Privacy page wording for site notes is still flagged for the CEO.

**Accessibility Specialist** (screens audited from source: first-run language screen, sign-in foot note)
- Titles now announce as headings; language rows 52 points tall. One low finding: the brand mark is labelled "Studwise" next to the written word, so a screen reader may say it twice. Not fixed (cosmetic, needs a test first); filed here for Engineering.
- Not heard with a real screen reader.

**Left for later**: signed-in walk and live-site walk; backlog 7 (release), 13, 14; the double-read brand mark.

**Next shift must know**
- No BLOCKER. Release: tests are 571; this shift changed nothing in code. The AI function tier change still needs deploying by Release.
- Report: flag audit count (23, unchanged), Privacy page wording for site notes, dashboard setting, studwise.ai access for scheduled runs.
- Office updated for the five Quality roles.
- Commits this shift: 1 (limit 6).


## 2026-12-26 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), `main` pulled. No `company/PAUSED`. The live site and anything behind sign-in were not reachable (no sign-in made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, eleventh night.

**QA Tester**
- `main` (417ad86): `npm test` 578 passed (55 files); `npx tsc --noEmit` clean; `npx expo lint` clean. Nothing to fix.
- Live walk: not done (see above).

**Code Reviewer** (new code since last review: 7c28c16, backlog 20)
- Adds a "Doors to paint" number question, a `paint_door` assembly and a trim/door exclusion line in both languages; tests added. Correct, small. Nothing reverted. Other commits are board, log, screenshot removal or company files.

**Security Engineer**
- Supabase security advisors read: same findings as last shift. Functions open to visitors in the app schema are still the five meant to be; tables with row-level security and no policy are server-only by design; the `ringo` schema is not in this repository and was not touched. Dashboard account-safety setting still off (for the CEO).
- Edge and function logs, last 24 hours: no server errors (5xx).
- Migrations: none new since last shift. No key or token in source beyond the public client key meant for the app.
- `npm audit`: 23 alerts (1 low, 14 moderate, 4 high, 4 critical), unchanged. Not applied unattended (backlog 14).

**Privacy and Compliance**
- No new data use. Privacy page wording for site notes is still flagged for the CEO.

**Accessibility Specialist**
- No new screen this shift; only one new number field. Not measured separately. The double-read brand mark is still filed for Engineering.

**Left for later**: signed-in walk and live-site walk; backlog 13, 14; double-read brand mark.

**Next shift must know**
- No BLOCKER. Release: tests are 578; this shift changed no code.
- Report: flag audit count (23, unchanged), Privacy page wording for site notes, dashboard setting, EXPO_TOKEN secret, studwise.ai access for scheduled runs.
- Office updated for the five Quality roles.
- Commits this shift: 1 (limit 6).


## 2026-12-27 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), `main` pulled. No `company/PAUSED`. The live site and anything behind sign-in were not reachable (no sign-in made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, twelfth night.

**QA Tester**
- `main` (03d4a75): `npm test` 581 passed (56 files); `npx tsc --noEmit` clean; `npx expo lint` clean. Nothing to fix.
- Live walk: not done (see above).

**Code Reviewer** (new code since last review: a4c666e, backlog 12 part 1)
- Loads the Vietnamese, Spanish and translation catalog files only when that language is chosen; adds a size test on the built web scripts. Catalog is loaded before any dictionary, so translating cannot run on an empty catalog. Correct, tested. Nothing reverted. Other commits are board, log or draft files.

**Security Engineer**
- Supabase security advisors read: same four lint types as last shift (counts unchanged); no new tables or functions (no migration since last shift). Dashboard account-safety setting still off (for the CEO).
- Edge logs, last 24 hours: no server errors (5xx).
- `npm audit`: 23 alerts, unchanged. Not applied unattended (backlog 14).

**Privacy and Compliance**
- No new data use. Privacy page wording for site notes is still flagged for the CEO.

**Accessibility Specialist**
- No new screen this shift. The number field for doors and the double-read brand mark are still unmeasured/filed.

**Left for later**: signed-in walk and live-site walk; backlog 13, 14; double-read brand mark.

**Next shift must know**
- No BLOCKER. Release: tests are 581; this shift changed no code. Backlog 12 part 1 (web scripts 788 KB gzip) may ship by hosted-web rules.
- Report: flag audit count (23, unchanged), Privacy page wording for site notes, dashboard setting, studwise.ai access for scheduled runs.
- Office updated for the five Quality roles.
- Commits this shift: 1 (limit 6).


## 2026-12-28 (mode: build)
Run notes: repository already cloned (add-repo tool not offered), `main` pulled. No `company/PAUSED`. The live site and anything behind sign-in were not reachable (no sign-in made): the walk of sign-in, new estimate, quote, sign and invoice is **not done**, thirteenth night.

**QA Tester**
- `main` (7d73003): `npm test` 586 passed (57 files); `npx tsc --noEmit` clean; `npx expo lint` clean. Nothing to fix.
- Live walk: not done (see above).

**Code Reviewer** (new code since last review: 805a3f2, backlog 30)
- Basement job: site protection and final cleanup scale with the floor area above 600 SF; 600 SF and below keep the same lines and the same total to the dollar; a saved estimate with no area answer reads as 600 SF. Correct, 5 tests cover default total, scaling steps, other lines unchanged and the missing-answer case. Nothing reverted. Other commits are board, log, draft or rebuilt web files.

**Security Engineer**
- Supabase security advisors read: same four lint types as last shift, no new tables or functions (no migration since last shift). Dashboard account-safety setting still off (for the CEO).
- Edge logs, last 24 hours: no server errors (5xx).
- `npm audit`: 23 alerts, unchanged. Not applied unattended (backlog 14).

**Privacy and Compliance**
- No new data use in the new commits. Privacy page wording for site notes is still flagged for the CEO.

**Accessibility Specialist**
- No new screen this shift (the basement change adds no UI). The number field for doors and the double-read brand mark are still unmeasured/filed.

**Left for later**: signed-in walk and live-site walk; backlog 13, 14; double-read brand mark.

**Next shift must know**
- No BLOCKER. Release: tests are 586; this shift changed no code. Backlog 30 (basement area) may ship by hosted-web rules; the web bundle was already rebuilt in 7d73003.
- Report: flag audit count (23, unchanged), Privacy page wording for site notes, dashboard setting, studwise.ai access for scheduled runs.
- Office updated for the five Quality roles. No new CEO orders.
- Commits this shift: 1 (limit 6).
