# Growth and Support shift log

## 2026-12-13 (mode: build)

**Marketing Lead**
- Drafted 1 piece from a real feature (markup and margin shown side by side on job money):
  `company/drafts/2026-12-13-post-markup-vs-margin.md` (post, 30-second video script, Vietnamese caption). Draft only, nothing posted.

**SEO and AI Visibility**
- Fixed one issue: the site had no `robots.txt` and no `sitemap.xml`. Added both in `docs/` (7 public pages; sign, reset, preview and new stay out).
  Test first: `src/site/siteIndex.test.ts`.
- Render check: home, help and support load locally from `docs/` with no script errors. The live site could not be read from this run (web fetch was not permitted), so live rendering and indexing are NOT confirmed.
- Left for next runs, one per run: no canonical links; no Open Graph tags; no structured data (Organization / SoftwareApplication); no `llms.txt`; `404.html` has no description; `site-parts.mjs head()` is the place to add canonical and Open Graph for generated pages.

**App Store Manager**
- Listing text compared with the shipped site and app: plans, trial length, features and URLs match. No change needed.
- `store/screenshots/` still holds 6 screenshots from before the redesign beside the current set in `iphone-6.7-2026-11/`. Not deleted; a later shift may remove them so nobody uploads the old ones.
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages: 0 in total, 0 new. Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- After the next deploy, someone with web access should confirm https://studwise.ai/robots.txt and /sitemap.xml are served. Submitting the sitemap in Google Search Console needs the CEO's sign-in.
- Tests 349 passed, `tsc --noEmit` clean. Commits this shift: 1.

## 2026-12-14 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place had push access.

**Marketing Lead**
- Drafted 1 piece from a real change (backlog 2, the three lines the bathroom estimate now adds):
  `company/drafts/2026-12-14-post-three-lines-hall-bath.md` (post, 30-second video script, Vietnamese caption). Draft only, nothing posted.
- The draft carries a timing note: the change is in the web app; phones get it only after the app update that waits on the EXPO_TOKEN approval.

**SEO and AI Visibility**
- Fixed one issue: no page had a canonical link. All 7 sitemap pages now name their own `https://studwise.ai/...` address (and the copies in `public/`).
  `scripts/site-parts.mjs head()` takes the page path as a 4th argument, so the help page keeps its link when rebuilt; the other pages are kept by hand.
  The legal pages changed by that one line in the head only; no policy or terms text was touched.
  Test first: two new tests in `src/site/siteIndex.test.ts`.
- Render check: the 7 public pages load locally from `docs/` at phone size, each with one canonical link, no script errors.
- The live site could NOT be read again (the page reader's permission request goes unanswered on unattended runs), so live rendering, robots.txt, sitemap.xml and indexing are still NOT confirmed.
- Left for next runs, one per run: Open Graph tags; structured data (Organization / SoftwareApplication); `llms.txt`; `404.html` has no description; `adu.html` has no icon link.

**App Store Manager**
- Listing text compared with the shipped app and site: features, trial length, plans and URLs still match. The bathroom change needs no listing change. No edit.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages: 0 in total, 0 in the last 24 hours (count only). Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: two drafts now wait for the CEO in `company/drafts/` (2026-12-13 markup and margin; 2026-12-14 hall bath).
- Report: the live site has not been checked by any shift. It needs studwise.ai allowed for scheduled runs, or a person to open /robots.txt and /sitemap.xml once.
- Tests 368 passed, `tsc --noEmit` clean. Commits this shift: 2.

## 2026-12-15 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place had push access.

**Marketing Lead**
- Drafted 1 piece from a real feature already on phones (work orders for the crew in each person's language, with no prices; "Worked" adds the day's labor to the job):
  `company/drafts/2026-12-15-post-work-order-no-prices.md` (post, 30-second video script, Vietnamese caption). Draft only, nothing posted.
- No timing limit on this one: it does not wait on the app update.

**SEO and AI Visibility**
- Fixed one issue: the site had no `llms.txt`. Added `docs/llms.txt` (name, one-paragraph summary, facts an assistant may repeat, links to the 7 public pages plus How it works, Plans and the app front door). It names no price: it sends readers to the Plans section. Every fact in it is taken from the home page, the help text or the Terms.
  Test first: five new tests in `src/site/siteIndex.test.ts` (links every public page, links nothing private, no price, robots.txt does not hide it).
- Render check: the 7 public pages load locally from `docs/` at phone size, each with one canonical link and no script errors; `/llms.txt`, `/robots.txt` and `/sitemap.xml` are served.
- The live site could NOT be read again (the page reader's permission request for studwise.ai goes unanswered on unattended runs). Live rendering, robots.txt, sitemap.xml and indexing are still NOT confirmed by any shift.
- Left for next runs, one per run: Open Graph tags; structured data (Organization / SoftwareApplication); `404.html` has no description; `adu.html` has no icon link.
- When a public page is added or a plan name, trial length or language changes, `docs/llms.txt` must change with it.

**App Store Manager**
- Listing text compared with the shipped app and site: features, trial length, plans and URLs still match. The kitchen questions and the mailed-receipt count need no listing change. No edit.
- One line to watch, for Product: the listing says the app is "in English, Vietnamese, Spanish and more", while `src/i18n/languages.ts` counts only English and Vietnamese as complete and Spanish as first screens built in. `llms.txt` states the narrower claim. Product should say which wording is right before the store submission.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages: 0 in total, 0 in the last 24 hours (count only). Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: three drafts now wait for the CEO in `company/drafts/` (2026-12-13 markup and margin; 2026-12-14 hall bath; 2026-12-15 crew work order).
- Report: the live site is still unchecked. It needs studwise.ai allowed for scheduled runs, or a person to open /robots.txt, /sitemap.xml and /llms.txt once after the deploy.
- Product: the language wording question above.
- Tests 388 passed, `tsc --noEmit` clean. Commits this shift: 2.

## 2026-12-16 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place had push access.

**Marketing Lead**
- Drafted 1 piece from a real change (backlog 5: LVP over a concrete slab now gets an underlayment / vapor barrier line; two new "not included" sentences on flooring jobs):
  `company/drafts/2026-12-16-post-lvp-on-a-slab.md` (post, 30-second video script, Vietnamese caption). Draft only, nothing posted.
- The draft carries a timing note: the change is in the web app; phones get it only after the app update that waits on the EXPO_TOKEN approval. It names no price and no brand.

**SEO and AI Visibility**
- Fixed one issue: no page had Open Graph tags, so a studwise.ai link pasted in Messages, Facebook or a group chat showed a bare address. All 7 sitemap pages (and the copies in `public/`) now carry a title, sentence, address and picture for the link preview, plus the large-card tag.
  The picture is `docs/assets/img/share.png` (1024 x 500), a copy of the Google Play feature graphic; it shows sample data only.
  `scripts/site-parts.mjs head()` writes the same tags whenever a page path is given, so the help page keeps them when rebuilt (rebuilt this shift: the output is the same).
  The legal pages changed by those lines in the head only; no policy or terms text was touched.
  Test first: three new tests in `src/site/siteIndex.test.ts`.
- Render check: the 7 public pages load locally from `docs/` at phone size with no script errors; `/assets/img/share.png`, `/llms.txt`, `/robots.txt` and `/sitemap.xml` are served.
- The live site could NOT be read again from a scheduled run. Live rendering, robots.txt, sitemap.xml, llms.txt and indexing are still NOT confirmed by any shift.
- Left for next runs, one per run: structured data (Organization / SoftwareApplication); `404.html` has no description; `adu.html` has no icon link; the `adu.html` title does not name Studwise.
- If the title or description of a hand-kept page changes, its `og:title` / `og:description` must change with it (the test fails until they match).

**App Store Manager**
- Backlog 25 done in the draft: the App Store listing draft in the Studwell project now says "The app in English and Vietnamese. Spanish and other languages are translated for you after you sign in." The Google Play draft takes its description from that one, so it follows.
- App Store Connect itself still holds the old sentence: changing it there needs the CEO's sign-in, before Submit for Review.
- Rest of the listing compared with the shipped app and site: features, trial length, plans and URLs still match. The flooring and basement changes need no listing change.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages: 0 in total, 0 in the last 24 hours (count only). Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: four drafts now wait for the CEO in `company/drafts/` (2026-12-13 markup and margin; 2026-12-14 hall bath; 2026-12-15 crew work order; 2026-12-16 LVP on a slab).
- Report: the CEO pastes the new language sentence into App Store Connect before submitting (see the listing draft in the Studwell project).
- Report: the live site is still unchecked. It needs studwise.ai allowed for scheduled runs, or a person to open /robots.txt, /sitemap.xml and /llms.txt once. After this deploy, pasting https://studwise.ai into a message should show the picture and title.
- Product: backlog 25 can be closed.
- Tests 415 passed, `tsc --noEmit` clean. Commits this shift: 2.

## 2026-12-17 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place had push access.
Office not updated: no artifact tools. The four Growth seats are stale and no CEO order was read or closed by this shift.

**Marketing Lead**
- Drafted 1 piece from a real change (backlog 21: a small share of a haul-away load no longer buys a second dump run):
  `company/drafts/2026-12-17-post-second-dump-run.md` (post, 30-second video script, Vietnamese caption). Draft only, nothing posted.
- The draft carries the same timing note as yesterday's (web app now, phones after the app update) and names no price, no dump fee and no other product.

**SEO and AI Visibility**
- Fixed one issue: the site had no structured data. The home page now carries one JSON-LD block with three entries: the publisher (Studwise AI, trade name of YM LLC, Federal Way, the support address, the icon as logo), the website, and the product (business application, on the web, English and Vietnamese, for remodelers and small general contractors, described in the page's own sentence).
  It states no price, no rating and no review: the Plans section stays the one place a price lives. Every fact in it is already printed on the home page or the support page.
  Test first: four new tests in `src/site/siteIndex.test.ts` (three failed before the change).
- Render check: the 7 public pages load locally from `docs/` at phone size with one canonical link each and no script errors; the block parses in the browser; `/llms.txt`, `/robots.txt`, `/sitemap.xml`, the share picture and the icon are served.
- The live site could NOT be read again (one try; the page reader's permission request for studwise.ai went unanswered). Live rendering, robots.txt, sitemap.xml, llms.txt and indexing are still NOT confirmed by any shift.
- Left for next runs, one per run: `404.html` has no description; `adu.html` has no icon link; the `adu.html` title does not name Studwise; FAQ structured data on the help page.
- If the home page description, the languages the app offers or the support address change, the block must change with it (the tests fail until they match).

**App Store Manager**
- Listing draft (Studwell project) compared with the shipped app and site: features, trial length, plans, languages and URLs still match. The haul-away count, the small / large job price note and the photo labels need no listing change. No edit.
- App Store Connect still holds the old language sentence: the CEO pastes the new one before Submit for Review.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages: 0 in total, 0 in the last 24 hours (count only). Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: five drafts now wait for the CEO in `company/drafts/` (2026-12-13 markup and margin; 2026-12-14 hall bath; 2026-12-15 crew work order; 2026-12-16 LVP on a slab; 2026-12-17 second dump run).
- Report: the live site is still unchecked, and the office page was again not updated (no tools in this run).
- Release: this push changes `docs/index.html` (the head only), so the home page on the site carries the structured data after the Pages deploy.
- Quality: please read the block in `docs/index.html` once as a privacy reviewer would; it holds only what the page already prints.
- Tests 433 passed, `npx tsc --noEmit` clean. Commits this shift: 2.

## 2026-12-18 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place had push access.
Office not updated: no artifact tools. The four Growth seats are stale and no CEO order was read or closed by this shift.

**Marketing Lead**
- Drafted 1 piece from a real change (backlog 29: a client with no signal is no longer told the signing link is dead):
  `company/drafts/2026-12-18-post-signing-link-no-signal.md` (post, 30-second video script, Vietnamese caption). Draft only, nothing posted.
- The signing page is a web page, so this draft does not wait on the app update. Its first check before posting is a person opening a sample link in airplane mode, because no shift has seen the live page.
- The scene in the post (parking garage, roof) is an illustration and the draft says so; it claims no lost deal and names no price and no other product.

**SEO and AI Visibility**
- Fixed one issue: `adu.html` was the one public page with no icon link, so its browser tab, bookmark and search result fell back to an icon address the site does not have. It now names `/assets/img/icon.png` like the other six pages (`docs/adu.html` and its copy in `public/`).
  Test first in `src/site/siteIndex.test.ts`: every sitemap page names the icon once and the icon is on the site (failed for the ADU page before the change); a second test keeps the `public/` copy of the ADU page equal to the page on the site.
- Taken off the list: "the `adu.html` title does not name Studwise". The page's script sets the title to the question plus the contractor's company name, because a homeowner gets that link from their contractor. It is the contractor's page on purpose; leave the title.
- Render check: the 7 public pages load locally from `docs/` at phone size with one canonical link and one icon link each and no script errors; `/llms.txt`, `/robots.txt`, `/sitemap.xml`, the share picture and the icon are served.
- The live site could NOT be read again (one try; the page reader's permission request for studwise.ai went unanswered). Live rendering, robots.txt, sitemap.xml, llms.txt and indexing are still NOT confirmed by any shift.
- Left for next runs, one per run: `404.html` has no description (it is a copy of the web app's page, written by `scripts/build-web-hosted.mjs`, so the fix belongs in that script); FAQ structured data on the help page.

**App Store Manager**
- Listing draft (Studwell project) compared with the shipped app and site: features, trial length, plans, languages and URLs still match. The signing page card and the tile / outside-wall price note need no listing change. No edit.
- App Store Connect still holds the old language sentence: the CEO pastes the new one before Submit for Review.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages: 0 in total, 0 in the last 24 hours (count only). Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: six drafts now wait for the CEO in `company/drafts/` (2026-12-13 markup and margin; 2026-12-14 hall bath; 2026-12-15 crew work order; 2026-12-16 LVP on a slab; 2026-12-17 second dump run; 2026-12-18 signing link with no signal).
- Report: the live site is still unchecked, and the office page was again not updated by Growth (no tools in this run).
- Release: this push changes `docs/adu.html` (one line in the head), so the ADU page carries the icon after the Pages deploy.
- Product (UX Writer): the ADU page still has no word of Studwise in its title by design; say so if that should change.
- Tests 463 passed, `npx tsc --noEmit` clean. Commits this shift: 2.

## 2026-12-21 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place already pointed at this repository with push access. Office not updated: no artifact tools were offered to this run, so the four Growth seats and the orders check were not written or read.

**Marketing Lead**
- Drafted 1 piece from a real change (commit 6808023, 2026-12-20: a contractor can attach a photo or PDF of site-visit notes and Studwise plans the job from them):
  `company/drafts/2026-12-21-post-site-notes-to-quote.md` (post, 30-second video script). Draft only, nothing posted.
- Its first check before posting: confirm the feature is on the live app (the phone build is the CEO's to start), then open New estimate and see the two buttons.

**SEO and AI Visibility**
- Fixed one issue: the 404 page (served for every unknown address) had no description and could be indexed. It now carries `noindex` and the home page's description. `docs/404.html` is patched, and `scripts/build-web-hosted.mjs` now adds the same two tags whenever it rebuilds the page, so the next web build keeps them.
  Test first in `src/site/siteIndex.test.ts` (two new tests in a "404 page" block; both failed before the change).
- Render check: `npm test` 501 passed, `npx tsc --noEmit` clean after `npm install`.
- The live site could NOT be read from this run; live rendering, robots.txt, sitemap.xml, llms.txt and indexing are still NOT confirmed by any shift.
- Left for next runs, one per run: FAQ structured data on the help page.

**App Store Manager**
- Listing draft (Studwell project) compared with the shipped app and site. No edit. One line may need to change once the phone build carries site notes: the description's "Say or type what the job is, or add photos" could also name the site notes. That is for the CEO to decide before Submit for Review.
- App Store Connect still holds the old language sentence: the CEO pastes the new one before Submit for Review.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages (table `support_tickets`, count only): 0 in total, 0 in the last 24 hours. Nothing to tag for the UX Researcher; help page unchanged.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: seven drafts now wait for the CEO in `company/drafts/` (the six listed on 2026-12-18 plus 2026-12-21 site notes to quote).
- Report: the live site is still unchecked, and the office page was not updated by Growth (no tools in this run).
- Release: this push changes `docs/404.html` (two lines in the head) and the build script; the 404 page carries `noindex` after the Pages deploy.
- Quality: please check that the new 404 head reads as a privacy reviewer would (it holds only the home page's printed description).
- Tests 501 passed, `npx tsc --noEmit` clean.

## 2026-12-22 (mode: build)

Note: the tool that attaches the repository (add_repo) was not offered to this run; the checkout in place already pointed at this repository and was on main, up to date. Working directory was detached at main; switched to main and pulled. Office seats written with the artifact tools (db_write, four seats); no CEO orders were waiting.

**Marketing Lead**
- Drafted 1 piece from a real change (commit abaf0e6, 2026-12-20, backlog 24: roof jobs protect landscaping and siding, small roofs get a 10-yard dumpster):
  `company/drafts/2026-12-22-post-roof-job-plan.md` (post, 25-second video script). Draft only, nothing posted. No prices in the draft.
- Its first check before posting: a roofing estimate shows the roof protection line and a small roof shows the 10-yard dumpster on the live app.

**SEO and AI Visibility**
- Added FAQ structured data (schema.org FAQPage) to the help page, one entry for each of the 19 questions on it, with the answers as they appear on the page.
  Test first in `src/site/siteIndex.test.ts` ("help page structured data": three tests; all failed before the change, then passed).
- Render check: `npm test` 528 passed (50 files), `npx tsc --noEmit` clean after `npm install`.
- The live site could NOT be read from this run; live rendering, robots.txt, sitemap.xml, llms.txt and indexing are still NOT confirmed by any shift.
- Left for next runs, one per run: Organization and SoftwareApplication structured data on the home page is reported as planned in the seat; check it is not already there before starting.

**App Store Manager**
- Listing draft (Studwell project) compared with the shipped app and site. No edit.
- The description's line about site notes is still for the CEO to decide before Submit for Review.
- App Store Connect still needs the new language sentence pasted by the CEO.
- The 6 pre-redesign screenshots are still in `store/screenshots/` (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages (table `support_tickets`, count only): 0 in total, 0 in the last 24 hours. Nothing to tag for the UX Researcher; help page content unchanged apart from the structured data above.
- Gmail not touched (the inbox task owns it).

**Next shift must know**
- Report: eight drafts now wait for the CEO in `company/drafts/` (the six from 2026-12-13 to 2026-12-18, the site-notes draft of 2026-12-21, and the roof draft of 2026-12-22).
- Report: the live site is still unchecked by any shift, and the CEO's office page had no new orders.
- Release: this push changes `docs/help.html` (one JSON-LD block in the head) and `docs/404.html` is unchanged this run. The help page carries the FAQ data after the Pages deploy.
- Quality: check that the FAQ answers in the help page's structured data still match the visible text after any help-page edit (the test checks the first 60 characters of each answer).
- Tests 528 passed, `npx tsc --noEmit` clean.

## 2026-12-23 (mode: build)

Note: the tool that attaches the repository (add_repo) was not offered to this run; the checkout already pointed at this repository and was on main, up to date with origin. No code change this run.

**Marketing Lead**
- Drafted 1 piece from a real change (commit bca163f, backlog 4, DONE-NOT-RELEASED): `company/drafts/2026-12-23-post-ai-stop-in-your-language.md` (post and 20-second script). Draft only. Do not post until backlog 4 is RELEASED.

**SEO and AI Visibility**
- Checked the home page structured data: Organization and SoftwareApplication blocks are already there and covered by tests in `src/site/siteIndex.test.ts`. Nothing to fix this run; no commit.
- The live site could NOT be read from this run; indexing, robots.txt, sitemap.xml and llms.txt are still NOT confirmed by any shift.

**App Store Manager**
- Listing draft compared with the shipped app and site: no change since 2026-12-22. No edit.
- Still waiting on the CEO: the new language sentence in App Store Connect, the description line about site notes, and the 6 pre-redesign screenshots (backlog 11).
- Review status not readable: store sign-in is the CEO's.

**Customer Support and Success**
- In-app support messages (table `support_tickets`, count only): 0 in total, 0 in the last 24 hours. Nothing to tag for the UX Researcher. Gmail not touched.

**Office**
- Seats written for the four roles on this shift (marketing-lead, seo-specialist, app-store-manager, customer-support). No CEO orders were waiting in the office page.

**Next shift must know**
- Report: nine drafts now wait for the CEO in `company/drafts/` (the 2026-12-22 roof draft and the new 2026-12-23 AI stop draft are the latest).
- Report: the live site is still unchecked by any shift.
- Quality: the new draft quotes the AI stop wording only in general terms; check it once backlog 4 is live on the web app.

## 2026-12-24 (mode: build)

Note: the tool that attaches the repository was not offered to this run; the checkout in place (origin matches this repository) was pulled and used. No PAUSED file.

**Marketing Lead**
- Drafted 1 piece from backlog 16 (44-point tap targets, DONE-NOT-RELEASED): `company/drafts/2026-12-24-post-bigger-tap-targets.md` (post and 20-second script). Draft only, nothing posted. Do not post until 16 is released.

**SEO and AI Visibility**
- Re-checked the public pages in the repository: no on-page issue found, no commit.
- The live site could NOT be read from this run; indexing and rendering are still NOT confirmed.

**App Store Manager**
- Listing draft: no change since 2026-12-23. No edit.
- Still waiting on the CEO: the new language sentence and the description line in App Store Connect. Review status not readable (store sign-in is the CEO's).

**Customer Support and Success**
- In-app support messages (table `support_tickets`, counts only): 0 in total, 0 in the last 24 hours. Nothing to tag for the UX Researcher. Gmail not touched.

**Office**
- Seats written for the four roles on this shift. No CEO orders in the `orders` collection (empty).

**Next shift must know**
- Report: one new draft (2026-12-24 tap targets) waits for the CEO alongside the earlier ones in `company/drafts/`.
- Product: backlog 7 is the only READY item left; 15 and 16 are built and waiting for release.
- The live site is still unchecked by any shift from the automated run.

## 2026-12-25 (mode: build)

Note: the tool that attaches the repository (add_repo) was not offered to this run. The checkout in place (origin matches this repository) was moved from a detached HEAD to main at origin/main and used. No PAUSED file.

**Marketing Lead**
- Drafted 1 piece from backlog 6 (first-run screens in the Studwise look, DONE-NOT-RELEASED): `company/drafts/2026-12-25-post-first-screens-match-site.md` (post and 20-second script). Draft only, nothing posted. Do not post until 6 is released.

**SEO and AI Visibility**
- Checked page titles and descriptions in `docs/`. The noindex pages (reset, sign, 404) are intentional and left alone. No on-page fix committed this run.
- Found, not fixed: `docs/app/index.html` (the hosted web app) is indexable with the generic title "Studwise AI" and has no meta description. The build script `scripts/build-web-hosted.mjs` adds a description only to the 404 page. A fix belongs in that build step with a test first (Engineering). Candidate for the backlog.
- The live site could NOT be read from this run; indexing and rendering are still NOT confirmed.

**App Store Manager**
- Listing draft compared with the backlog: no change needed in this run. No edit.
- Still waiting on the CEO: the new language sentence and the description line in App Store Connect. Review status not readable (store sign-in is the CEO's).

**Customer Support and Success**
- In-app support messages (table `support_tickets`, counts only): 0 in total, 0 in the last 24 hours. Nothing to tag for the UX Researcher. Gmail not touched.

**Office**
- Seats written for the four roles on this shift. No CEO orders in the `orders` collection (empty).

**Next shift must know**
- Report: a new draft (2026-12-25 first screens) waits for the CEO alongside the earlier ones in `company/drafts/`.
- Engineering or Product: the hosted web app `/app/` has no meta description and a generic title (see SEO note above).
- The live site is still unchecked by any shift from the automated run.

## 2026-12-26 (mode: build)

Note: the tool that attaches the repository (add_repo) was not offered to this run. The checkout in place (origin matches this repository) was reset to origin/main and used. No PAUSED file. No code changed, so no tests were run.

**Marketing Lead**
- Drafted 1 piece from backlog 20 (interior paint: trim and doors, DONE-NOT-RELEASED): `company/drafts/2026-12-26-post-trim-and-doors-in-paint-quote.md` (post and 20-second script). Draft only, nothing posted. Do not post until 20 is RELEASED. The draft names no prices and does not mention primer, which stays IDEA.
- Twelve drafts now wait for the CEO in `company/drafts/`.

**SEO and AI Visibility**
- Re-checked the hosted web app page: still no meta description and a generic title. Not fixed: the description is added in `scripts/build-web-hosted.mjs` and needs a web app rebuild (`expo export`), which is Engineering's step. Candidate for the backlog, same as the 2026-12-25 note.
- studwise.ai could NOT be read from this run (blocked from the scheduled environment). Indexing and rendering are still NOT confirmed.

**App Store Manager**
- Listing draft matches the shipped app as far as the repository shows. No edit. Review status not readable (store sign-in is the CEO's).
- Backlog 11 (old screenshots removal) is done and waits for release; no screenshot upload was touched.

**Customer Support and Success**
- In-app support messages (table `support_tickets`, counts only): 0 total, 0 in 24 hours, 0 in 7 days. Nothing to tag for the UX Researcher. Gmail not touched.

**Office**
- Seats written for the four roles on this shift. No CEO orders (the `orders` collection is empty).

**Next shift must know**
- Report: twelve drafts wait for the CEO; the newest is 2026-12-26 (trim and doors), tied to backlog 20.
- Engineering or Product: the hosted web app `/app/` still has no meta description and a generic title (see SEO note above).
- The live site is still unchecked by any shift from the automated run.

## 2026-12-27 (mode: build)

Note: the tool that attaches the repository (add_repo) was not offered to this run. The checkout in place (origin matches this repository) was moved from a detached HEAD to main at origin/main and used. No PAUSED file. No code changed, so no tests were run.

**Marketing Lead**
- Drafted 1 piece from backlog 23 (basement slab and outside-wall paint, RELEASED on the web, DONE-NOT-RELEASED on phones): `company/drafts/2026-12-27-post-basement-floor-and-outside-walls.md` (post and 20-second script). Draft only, nothing posted. Do not post until backlog 23 is released on phones; the CEO decides on web-only posting.
- Thirteen drafts now wait for the CEO in `company/drafts/`.

**SEO and AI Visibility**
- The hosted web app page (`docs/app/index.html`) still has no meta description and a generic title. Third shift in a row. Not fixed: the description is added in `scripts/build-web-hosted.mjs` and needs a web app rebuild, which is Engineering's step. Candidate for the backlog, same as the 2026-12-25 and 2026-12-26 notes.
- studwise.ai could NOT be read from this run. Indexing and rendering are still NOT confirmed.

**App Store Manager**
- Listing draft matches the shipped app as far as the repository shows. No edit. Review status not readable (store sign-in is the CEO's).
- Backlog 11 (old screenshots removal) is done and waits for release.

**Customer Support and Success**
- In-app support messages (table `support_tickets`, counts only): 0 total, 0 in 24 hours, 0 in 7 days. Nothing to tag for the UX Researcher. Gmail not touched.

**Office**
- Seats written for the four roles on this shift. No CEO orders in the `orders` collection (empty).

**Next shift must know**
- Report: thirteen drafts wait for the CEO; the newest is 2026-12-27 (basement slab and outside walls), tied to backlog 23 phone release.
- Engineering or Product: the hosted web app `/app/` still has no meta description and a generic title (see SEO note above). Needs a backlog item.
- The live site is still unchecked by any shift from the automated run.
