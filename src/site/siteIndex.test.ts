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
