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
