import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LANGUAGES, spokenName } from './languages';

// A screen reader reads the row's label, not the words on it. Someone looking for "Tiếng Việt" must hear
// "Tiếng Việt", not only "Vietnamese": the label starts with the words that are shown.
describe('the name a screen reader says for a language', () => {
  it('starts with the language named in itself, then the English name', () => {
    const vi = LANGUAGES.find((l) => l.code === 'vi-VN')!;
    expect(spokenName(vi)).toBe('Tiếng Việt, Vietnamese');
    for (const l of LANGUAGES) expect(spokenName(l).startsWith(l.name), l.code).toBe(true);
  });
  it('says a name once when both are the same', () => {
    expect(spokenName(LANGUAGES.find((l) => l.code === 'en-US')!)).toBe('English');
    expect(spokenName(LANGUAGES.find((l) => l.code === 'tl-PH')!)).toBe('Tagalog');
  });
  it('the "Your language" list uses it, inside a radio group', () => {
    const src = readFileSync(join(__dirname, '..', 'ui', 'LanguageScreen.tsx'), 'utf8');
    expect(src).toContain('accessibilityLabel={spokenName(l)}');
    expect(src).toContain('accessibilityRole="radiogroup"');
  });
});
