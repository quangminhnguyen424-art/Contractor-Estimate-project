import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PASSWORD_RULES } from '../engine/passwordRules';

// "Choose a new password" (studwise.ai/reset.html) is opened from the reset email, often on a phone on a jobsite.
// With no signal the browser's own words ("Failed to fetch") must never reach the contractor.
const root = join(__dirname, '..', '..');
const page = (dir: string) => readFileSync(join(root, dir, 'reset.html'), 'utf8');

type Page = { W: Record<string, Record<string, string>>; pickLang: (c?: string) => string; passwordOk: (p: string) => boolean };
/** The page's words, language pick and password check sit between two markers so they can be run here. */
function parts(html: string): Page {
  const m = /\/\/ words:start\n([\s\S]*?)\n\s*\/\/ words:end/.exec(html);
  expect(m, 'words:start / words:end markers').not.toBeNull();
  return new Function(`${m![1]}\nreturn { W: W, pickLang: pickLang, passwordOk: passwordOk };`)() as Page;
}

describe('Choose a new password page', () => {
  const html = page('docs');
  const p = () => parts(html);

  it('says there is no connection in the same words as Log in, not in the browser\'s', () => {
    expect(p().W.en.offline).toBe('No internet connection. Check your signal and try again.');
    // A failed request is a TypeError in every browser; it is answered before any server message is shown.
    expect(html).toMatch(/err instanceof TypeError[^\n]*say\(t\('offline'\)/);
  });

  it('announces the answer to a screen reader', () => {
    for (const dir of ['docs', 'public']) {
      expect(page(dir)).toMatch(/<div id="msg" role="status" aria-live="polite"><\/div>/);
    }
  });

  it('picks the language from the browser\'s, English when it is unknown', () => {
    const { pickLang } = p();
    expect(pickLang('vi')).toBe('vi');
    expect(pickLang('vi-VN')).toBe('vi');
    expect(pickLang('es-MX')).toBe('es');
    expect(pickLang('ES')).toBe('es');
    expect(pickLang('en-US')).toBe('en');
    expect(pickLang('fr-FR')).toBe('en');
    expect(pickLang('')).toBe('en');
    expect(pickLang(undefined)).toBe('en');
  });

  it('English, Vietnamese and Spanish have every sentence', () => {
    const { W } = p();
    expect(Object.keys(W).sort()).toEqual(['en', 'es', 'vi']);
    const keys = Object.keys(W.en).sort();
    expect(keys.length).toBeGreaterThan(10);
    for (const l of ['vi', 'es']) {
      expect(Object.keys(W[l]).sort(), l).toEqual(keys);
      for (const k of keys) expect(W[l][k].trim(), `${l}.${k}`).not.toBe('');
    }
    // The translated rows are not the English row copied.
    for (const l of ['vi', 'es']) expect(W[l].title).not.toBe(W.en.title);
  });

  it('checks the same password rule as the app, with the same sample passwords', () => {
    const { passwordOk } = p();
    for (const pw of ['Abcdef12', 'Passw0rd!', 'Zz9zzzzz', '', 'abcdef12', 'ABCDEF12', 'Abcdefgh', 'Abcdef1', 'Abc12', '12345678', 'password'])
      expect(passwordOk(pw), pw).toBe(PASSWORD_RULES.every((r) => r.ok(pw)));
    expect(passwordOk('abcdef12')).toBe(false);
  });

  it('a password that fails the rule is refused before anything is sent', () => {
    const submit = html.slice(html.indexOf("form.addEventListener('submit'"));
    const refuse = submit.indexOf('if (!passwordOk(p1))');
    expect(refuse).toBeGreaterThan(-1);
    expect(refuse).toBeLessThan(submit.indexOf('fetch('));
    expect(html).not.toMatch(/minlength="8"/);
  });

  it('the label tells the rule, in the page\'s language', () => {
    const { W } = p();
    for (const l of ['en', 'vi', 'es']) expect(W[l].rule.length, l).toBeGreaterThan(20);
    expect(W.en.rule).toMatch(/8/);
    expect(W.en.rule).toMatch(/uppercase/);
  });

  it('a refusal the page does not know is one plain sentence, never the server\'s words', () => {
    expect(html).not.toMatch(/err\.message\s*\)/);
    expect(html).not.toMatch(/: err\.message/);
    // The server's text may be read to spot "same password", but it never reaches the screen.
    expect(html).not.toMatch(/say\([^\n]*(r\.j|\.msg|error_description)/);
    expect(html).toMatch(/say\(t\(err && err\.same \? 'same' : 'refused'\)/);
    expect(parts(html).W.en.refused).toBe('We could not save the password. Try again, or ask for a new link in the app.');
  });

  it('the page takes its language from the browser and sets <html lang>', () => {
    expect(html).toContain('pickLang(navigator.language)');
    expect(html).toMatch(/document\.documentElement\.lang = lang/);
  });

  it('the copy in public/ is the page the site serves', () => {
    expect(page('public')).toBe(page('docs'));
  });
});
