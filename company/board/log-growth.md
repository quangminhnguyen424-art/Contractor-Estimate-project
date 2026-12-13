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
