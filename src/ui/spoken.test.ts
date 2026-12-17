import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import catalogJson from '../i18n/catalog.json';
import { createTranslator, type Catalog, type Dict } from '../i18n/core';
import viJson from '../i18n/vi.json';
import { spokenRow } from './spoken';

// A screen reader says a row's label instead of the words on it. So the label must hold everything the row shows:
// the title, the line under it and the value on the right ("Backup, This phone only"), in the user's language.
describe('what a screen reader says for a list row', () => {
  it('the title alone when the row shows nothing else', () => {
    expect(spokenRow('Help and support')).toBe('Help and support');
    expect(spokenRow('Help and support', undefined, '')).toBe('Help and support');
  });
  it('the title, then the line under it, then the value on the right', () => {
    expect(spokenRow('Backup', undefined, 'This phone only')).toBe('Backup, This phone only');
    expect(spokenRow('Receipts', 'Mail them in', '3 to sort')).toBe('Receipts, Mail them in, 3 to sort');
  });
  it('the row in the kit says all three, in the words on the screen (translated)', () => {
    const src = readFileSync(join(__dirname, 'kit.tsx'), 'utf8');
    const row = src.slice(src.indexOf('export function ListRow'), src.indexOf('export function Empty'));
    expect(row).toContain('accessibilityLabel={spokenRow(t(title), sub ? t(sub) : undefined, right ? t(right) : undefined)}');
    expect(row).not.toContain('accessibilityLabel={title}');
  });
});

// New estimate: each photo under the form is a button that takes that photo off the estimate. With five photos
// a screen reader heard "Remove photo" five times, in English, and not as a button.
describe('what a screen reader says for a photo on New estimate', () => {
  const src = readFileSync(join(__dirname, '..', 'app', '(tabs)', 'new.tsx'), 'utf8');
  it('says what the button does and which photo it is, in words the app already translates', () => {
    expect(spokenRow('Remove', 'Photo 2')).toBe('Remove, Photo 2');
    const t = createTranslator(catalogJson as Catalog, viJson as Dict).translate;
    expect(spokenRow(t('Remove'), t('Photo 2'))).toBe('Gỡ, Ảnh 2');
  });
  it('the photo is a button whose label names its place in the row', () => {
    expect(src).toContain("accessibilityRole=\"button\" accessibilityLabel={spokenRow(t('Remove'), t(`Photo ${i + 1}`))}");
    expect(src).not.toContain('accessibilityLabel="Remove photo"');
  });
});
