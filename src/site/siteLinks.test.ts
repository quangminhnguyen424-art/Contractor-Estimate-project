import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// A "Start ..." button promises a free trial, so it opens the app on Create account (/app/?start=trial).
// "Open Studwise" is for people who already have an account: it opens the app as it is (/app/).
const docs = join(__dirname, '..', '..', 'docs');
const pages = readdirSync(docs).filter((f) => f.endsWith('.html'));
const links = (html: string) => [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([^<]*)<\/a>/g)].map((m) => ({ href: m[1], text: m[2].trim() }));

describe('links from studwise.ai into the app', () => {
  it('the home page and the pages built from site-parts are checked', () => {
    expect(pages).toEqual(expect.arrayContaining(['index.html', 'help.html', 'support.html', 'privacy.html', 'terms.html']));
  });
  it('every "Start ..." link opens the app on Create account', () => {
    let seen = 0;
    for (const p of pages) for (const l of links(readFileSync(join(docs, p), 'utf8'))) {
      if (!/^Start\b/.test(l.text)) continue;
      seen++;
      expect(l.href, `${p}: ${l.text}`).toBe('/app/?start=trial');
    }
    expect(seen).toBeGreaterThanOrEqual(7);
  });
  it('every "Open Studwise" link still opens the app as it is', () => {
    let seen = 0;
    for (const p of pages) for (const l of links(readFileSync(join(docs, p), 'utf8'))) {
      if (l.text !== 'Open Studwise') continue;
      seen++;
      expect(l.href, p).toBe('/app/');
    }
    expect(seen).toBeGreaterThan(0);
  });
  it('the shared footer in scripts/site-parts.mjs carries the trial link', () => {
    const src = readFileSync(join(docs, '..', 'scripts', 'site-parts.mjs'), 'utf8');
    for (const l of links(src)) if (/^Start\b/.test(l.text)) expect(l.href).toBe('/app/?start=trial');
    expect(src).toContain('href="/app/?start=trial">Start 14-day free trial</a>');
  });
});
