import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// studwise.ai is served from docs/. Search engines need a robots.txt that points to a sitemap,
// and the sitemap must list the public pages and none of the private ones.
const docs = join(__dirname, '..', '..', 'docs');
const read = (f: string) => (existsSync(join(docs, f)) ? readFileSync(join(docs, f), 'utf8') : '');
const ORIGIN = 'https://studwise.ai';
const PUBLIC = ['/', '/help.html', '/support.html', '/adu.html', '/privacy.html', '/terms.html', '/delete-account.html'];

describe('site indexing files', () => {
  const robots = read('robots.txt');
  const sitemap = read('sitemap.xml');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  it('robots.txt allows crawling and names the sitemap', () => {
    expect(robots).toMatch(/^User-agent: \*$/m);
    expect(robots).not.toMatch(/^Disallow: \/$/m);
    expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
  });

  it('sitemap lists every public page', () => {
    for (const p of PUBLIC) expect(locs).toContain(ORIGIN + p);
  });

  it('every sitemap page exists and is not marked noindex', () => {
    expect(locs.length).toBeGreaterThan(0);
    for (const loc of locs) {
      const path = loc.slice(ORIGIN.length);
      const html = read(path === '/' ? 'index.html' : path.slice(1));
      expect(html, loc).not.toBe('');
      expect(html, loc).not.toMatch(/<meta name="robots" content="noindex/);
    }
  });

  // One canonical address per page, so Google and AI crawlers count studwise.ai/x, www and the github.io copy as one page.
  it('every sitemap page names itself as the canonical address, once', () => {
    for (const loc of locs) {
      const path = loc.slice(ORIGIN.length);
      const html = read(path === '/' ? 'index.html' : path.slice(1));
      const found = [...html.matchAll(/<link rel="canonical" href="([^"]*)">/g)].map((m) => m[1]);
      expect(found, loc).toEqual([loc]);
    }
  });

  it('pages built from scripts/site-parts.mjs keep their canonical link when rebuilt', () => {
    const parts = readFileSync(join(docs, '..', 'scripts', 'site-parts.mjs'), 'utf8');
    expect(parts).toContain('<link rel="canonical" href="https://studwise.ai${path}">');
    const help = readFileSync(join(docs, '..', 'scripts', 'build-help-page.mjs'), 'utf8');
    expect(help).toContain("'/help.html')");
  });
});

// Open Graph tags decide what a link to studwise.ai looks like when a contractor pastes it in Messages,
// Facebook, Zalo or a group chat: a title, one sentence and a picture instead of a bare address.
describe('link previews (Open Graph)', () => {
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const page = (loc: string) => read(loc === `${ORIGIN}/` ? 'index.html' : loc.slice(ORIGIN.length + 1));
  const meta = (html: string, key: string) =>
    [...html.matchAll(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)">`, 'g'))].map((m) => m[1]);

  it('every sitemap page carries its own title, sentence and address, once', () => {
    for (const loc of locs) {
      const html = page(loc);
      const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
      const desc = /<meta name="description" content="([^"]*)">/.exec(html)?.[1];
      expect(meta(html, 'og:title'), loc).toEqual([title]);
      expect(meta(html, 'og:description'), loc).toEqual([desc]);
      expect(meta(html, 'og:url'), loc).toEqual([loc]);
      expect(meta(html, 'og:type'), loc).toEqual(['website']);
      expect(meta(html, 'og:site_name'), loc).toEqual(['Studwise AI']);
    }
  });

  it('every sitemap page shows a large picture that is really on the site', () => {
    for (const loc of locs) {
      const html = page(loc);
      const [image] = meta(html, 'og:image');
      expect(image, loc).toMatch(/^https:\/\/studwise\.ai\/assets\/img\/[\w.-]+\.png$/);
      expect(existsSync(join(docs, image.slice(ORIGIN.length + 1))), image).toBe(true);
      expect(meta(html, 'og:image:width'), loc).toEqual(['1024']);
      expect(meta(html, 'og:image:height'), loc).toEqual(['500']);
      expect(meta(html, 'og:image:alt')[0], loc).toBeTruthy();
      expect(meta(html, 'twitter:card'), loc).toEqual(['summary_large_image']);
    }
  });

  it('pages built from scripts/site-parts.mjs keep their link preview when rebuilt', () => {
    const parts = readFileSync(join(docs, '..', 'scripts', 'site-parts.mjs'), 'utf8');
    for (const key of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) expect(parts).toContain(`"${key}"`);
  });
});

// llms.txt is the short plain-text guide AI assistants read first (llmstxt.org): a title, a one-paragraph
// summary and links to the pages worth citing. It must point at public pages only and state no prices
// (the Plans section of the home page is the one place a price lives).
describe('llms.txt', () => {
  const llms = read('llms.txt');
  const links = [...llms.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
  const sitemapLocs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  it('starts with the name and a one-paragraph summary', () => {
    const lines = llms.split('\n');
    expect(lines[0]).toBe('# Studwise AI');
    expect(lines.find((l) => l.startsWith('> '))).toBeTruthy();
  });

  it('links every public page', () => {
    for (const p of PUBLIC) expect(links).toContain(ORIGIN + p);
  });

  it('links only studwise.ai pages that are public or the app front door', () => {
    expect(links.length).toBeGreaterThan(0);
    const allowed = new Set([...sitemapLocs, `${ORIGIN}/#how`, `${ORIGIN}/#plans`, `${ORIGIN}/app/`, `${ORIGIN}/app/?start=trial`]);
    for (const l of links) expect(allowed.has(l), l).toBe(true);
  });

  it('states no price and names the languages the app really offers', () => {
    expect(llms).not.toMatch(/\$\s?\d/);
    expect(llms).toContain('English');
    expect(llms).toContain('Vietnamese');
  });

  it('robots.txt does not hide it', () => {
    expect(read('robots.txt')).not.toMatch(/^Disallow: \/llms\.txt/m);
  });
});
