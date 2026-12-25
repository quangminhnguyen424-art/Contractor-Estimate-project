import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import catalogJson from '../i18n/catalog.json';
import { createTranslator, type Catalog, type Dict } from '../i18n/core';
import viJson from '../i18n/vi.json';
import { spokenLabel, spokenRow } from './spoken';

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

// Backlog 7: the words a screen reader says must come from the same catalog as the words on screen.
describe('what a screen reader says for a button or a field, in the user\'s language', () => {
  const vi = createTranslator(catalogJson as Catalog, viJson as Dict).translate;
  const en = createTranslator(catalogJson as Catalog, {}).translate;
  it('the label is the translated words', () => {
    expect(spokenLabel('Create account', vi)).toBe('Tạo tài khoản');
    expect(spokenLabel('Back to log in', vi)).toBe('Về trang đăng nhập');
    expect(spokenLabel('Create account', en)).toBe('Create account');
  });
  it('the sign-up fields are announced in Vietnamese', () => {
    expect(spokenLabel('Password', vi)).toBe('Mật khẩu');
    expect(spokenLabel('Type the password again', vi)).toBe('Gõ lại mật khẩu');
    expect(spokenLabel('Email', vi)).toBe('Email');
  });
  it('a drop-down says its label and its current choice, each translated', () => {
    expect(spokenLabel('Type of work: Bathroom remodel', vi)).toContain('Loại công việc');
  });
  it('each label the composer and the drop-down speak is in the catalog and in Vietnamese', () => {
    for (const w of ['More options', 'Talk', 'Stop listening', 'Describe the job', 'Type of work']) {
      expect(vi(w), w).not.toBe(w);
    }
  });
  it('Button, Field, Select and the Composer set their labels through the translator', () => {
    const kit = readFileSync(join(__dirname, 'kit.tsx'), 'utf8');
    const btn = kit.slice(kit.indexOf('export function Button('), kit.indexOf('export function Field('));
    const field = kit.slice(kit.indexOf('export function Field('), kit.indexOf('export type IconName'));
    const select = kit.slice(kit.indexOf('export function Select<'), kit.indexOf('export function Select<') + 1500);
    expect(btn).toContain('spokenLabel(accessibilityLabel ?? title, t)');
    expect(btn).not.toContain('accessibilityLabel={accessibilityLabel ?? title}');
    expect(field).toContain('accessibilityLabel={spokenLabel(label, t)}');
    expect(select).toContain('spokenLabel(');
    const comp = readFileSync(join(__dirname, 'Composer.tsx'), 'utf8');
    expect(comp).toContain("accessibilityLabel={t('More options')}");
    expect(comp).toContain("t('Stop listening')");
    expect(comp).toContain("t('Talk')");
    expect(comp).toContain('accessibilityLabel={spokenLabel(inputLabel, t)}');
    expect(comp).toContain('accessibilityLabel={spokenLabel(sendLabel, t)}');
  });
});
