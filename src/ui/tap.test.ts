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
  it('the Banner draws its action as a link with a 44 point box', () => {
    const src = readFileSync(join(__dirname, 'kit.tsx'), 'utf8');
    const banner = src.slice(src.indexOf('export function Banner'), src.indexOf('export function Row'));
    expect(banner).toContain('action');
    expect(banner).toContain('accessibilityRole="link"');
    expect(banner).toContain('TAP');
  });
  it('the three underlined words on New estimate are Banner actions, not loose text', () => {
    const src = readFileSync(join(__dirname, '..', 'app', '(tabs)', 'new.tsx'), 'utf8');
    expect(src).not.toContain("textDecorationLine: 'underline'");
    expect(src.match(/action=\{\{/g)?.length).toBe(3);
  });
  it('the language pill on the signing page is 44 px high, in the page the site serves and its copy', () => {
    for (const dir of ['docs', 'public']) {
      const html = readFileSync(join(__dirname, '..', '..', dir, 'sign.html'), 'utf8');
      const rule = html.match(/\.lang \{[^}]*\}/)![0];
      expect(rule, dir).toMatch(/min-height:\s*44px|[^-]height:\s*44px/);
    }
  });
  it('the work list rows read quantity, unit and cost', () => {
    const src = readFileSync(join(__dirname, '..', 'app', 'work.tsx'), 'utf8');
    expect(src).toMatch(/accessibilityLabel=\{spokenWork\(/);
  });
});
