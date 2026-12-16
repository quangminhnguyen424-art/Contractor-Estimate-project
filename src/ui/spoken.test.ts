import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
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
