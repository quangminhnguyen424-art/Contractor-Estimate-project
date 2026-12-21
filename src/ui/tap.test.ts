import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TAP, TAP_MIN } from './tap';

// A finger in a work glove needs room: every control is at least 44 points tall and wide.
// `hitSlop` does nothing on the web app, so the size has to be in the style itself.
describe('touch targets', () => {
  it('the smallest control is 44 points each way', () => {
    expect(TAP_MIN).toBeGreaterThanOrEqual(44);
    expect(TAP).toMatchObject({ minHeight: TAP_MIN, minWidth: TAP_MIN, justifyContent: 'center' });
  });
  it('every small link and icon button on the Log in screen uses it', () => {
    const src = readFileSync(join(__dirname, 'LoginScreen.tsx'), 'utf8');
    const pressables = [...src.matchAll(/<Pressable\b[\s\S]*?>\n/g)].map((m) => m[0]);
    expect(pressables.length).toBeGreaterThanOrEqual(3);
    for (const p of pressables) expect(p, p.slice(0, 80)).toContain('TAP');
  });
  it('the section name on the work list is a 44 point button (read from source)', () => {
    const src = readFileSync(join(__dirname, '..', 'app', 'work.tsx'), 'utf8');
    const rename = src.match(/<Pressable[^>]*accessibilityLabel=\{`Rename [^>]*>/);
    expect(rename, 'section name button not found').not.toBeNull();
    expect(rename![0]).toContain('TAP');
  });
});
