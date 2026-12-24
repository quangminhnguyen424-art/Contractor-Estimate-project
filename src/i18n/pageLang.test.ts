// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { LANGUAGES, customLanguage } from './languages';
import { applyPageLanguage, pageLangTag } from './pageLang';

// A screen reader picks its voice from <html lang>. The app changes language without reloading the page,
// so the page must be told each time (web only).
describe('the page language a screen reader hears', () => {
  it('maps the common languages to their short tag', () => {
    expect(pageLangTag(LANGUAGES.find((l) => l.code === 'vi-VN'))).toBe('vi');
    expect(pageLangTag(LANGUAGES.find((l) => l.code === 'es-US'))).toBe('es');
    expect(pageLangTag(LANGUAGES.find((l) => l.code === 'en-US'))).toBe('en');
  });
  it('has a tag for every language in the catalog', () => {
    for (const l of LANGUAGES) expect(pageLangTag(l), l.code).toMatch(/^[a-z]{2,3}$/);
  });
  it('is English before a language is chosen', () => {
    expect(pageLangTag(null)).toBe('en');
  });
  it('is empty (unknown) for a language the user typed in', () => {
    expect(pageLangTag(customLanguage('Lao'))).toBe('');
  });
  it('sets <html lang> on the web and does nothing without a document', () => {
    expect(() => applyPageLanguage(LANGUAGES[1], undefined)).not.toThrow();
    const doc = { documentElement: { lang: 'en' } };
    applyPageLanguage(LANGUAGES[1], doc);
    expect(doc.documentElement.lang).toBe('vi');
    applyPageLanguage(LANGUAGES[0], doc);
    expect(doc.documentElement.lang).toBe('en');
  });
});

// The hosted web app is built into docs/app: the language change must be in the built script, and the page starts as English.
describe('the built web app', () => {
  it('starts as English and sets the page language from the app language', async () => {
    const { readFileSync, readdirSync } = await import('node:fs');
    const { join } = await import('node:path');
    const root = join(__dirname, '..', '..', 'docs', 'app');
    expect(readFileSync(join(root, 'index.html'), 'utf8')).toMatch(/<html lang="en"/);
    const dir = join(root, '_expo', 'static', 'js', 'web');
    const scripts = readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(dir, f), 'utf8'));
    expect(scripts.some((s) => /documentElement\.lang\s*=/.test(s))).toBe(true);
  });
});
