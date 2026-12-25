import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LANGUAGES, matchDevice } from '../i18n/languages';
import { firstRunLanguage, showsAccountNote } from './firstRun';

const lang = (code: string) => LANGUAGES.find((l) => l.code === code)!;
const read = (...p: string[]) => readFileSync(join(__dirname, '..', ...p), 'utf8');

// Backlog 6: the first screen a visitor sees must already speak their phone's language, and look like Studwise.
describe('the language the first screen opens in', () => {
  it('is the phone\'s own language when it is built in', () => {
    expect(firstRunLanguage(matchDevice('vi-VN'))?.code).toBe('vi-VN');
    expect(firstRunLanguage(matchDevice('vi'))?.code).toBe('vi-VN');
    expect(firstRunLanguage(matchDevice('es-MX'))?.code).toBe('es-US');
    expect(firstRunLanguage(matchDevice('en-GB'))?.code).toBe('en-US');
  });
  it('is English when the phone\'s language is not built in, or unknown', () => {
    expect(firstRunLanguage(lang('zh-CN'))?.code).toBe('en-US');
    expect(firstRunLanguage(null).code).toBe('en-US');
  });
});

describe('which sign-in mode shows the account note', () => {
  it('only Create account: the note is about a new account', () => {
    expect(showsAccountNote('up')).toBe(true);
    expect(showsAccountNote('in')).toBe(false);
    expect(showsAccountNote('forgot')).toBe(false);
  });
  it('Login screen draws the note only through that helper', () => {
    const src = read('ui', 'LoginScreen.tsx');
    expect(src).toContain('showsAccountNote(mode)');
  });
});

describe('the first-run screens look like Studwise', () => {
  it('"Your language" and "Pick your plan" use the serif page title, as Log in does', () => {
    const language = read('ui', 'LanguageScreen.tsx');
    const layout = read('app', '_layout.tsx');
    expect(language).toMatch(/fontFamily: SERIF_TITLE[^\n]*>Your language</);
    expect(layout).toMatch(/fontFamily: SERIF_TITLE[^\n]*>Pick your plan</);
    expect(language).not.toMatch(/fontWeight: '700'[^\n]*>Your language</);
    expect(layout).not.toMatch(/fontWeight: '800'[^\n]*>Pick your plan</);
  });
  it('the brand mark and "Studwise" show above "Your language" on first run only', () => {
    const language = read('ui', 'LanguageScreen.tsx');
    expect(language).toContain('<BrandMark');
    expect(language).toMatch(/first \? \(\s*<View[^]*<BrandMark/);
  });
  it('the language screen opens in the first-run language from the start', () => {
    const language = read('ui', 'LanguageScreen.tsx');
    expect(language).toContain('firstRunLanguage(');
    expect(language).toContain('previewLanguage(');
  });
});
