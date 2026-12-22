import { describe, expect, it } from 'vitest';
import { PASSWORD_RULES, passwordOk } from './passwordRules';

// What a new password needs in the app (Create account, Change password) and on the reset page.
describe('the password rule', () => {
  const GOOD = ['Abcdef12', 'Passw0rd!', 'Zz9zzzzz', 'A1' + 'b'.repeat(70)];
  const BAD = ['', 'abcdef12', 'ABCDEF12', 'Abcdefgh', 'Abcdef1', 'Abc12', '12345678', 'password'];
  it.each(GOOD)('accepts %s', (p) => expect(passwordOk(p)).toBe(true));
  it.each(BAD)('refuses "%s"', (p) => expect(passwordOk(p)).toBe(false));
  it('lists the four things the checklist shows', () => {
    expect(PASSWORD_RULES.map((r) => r.label)).toEqual(['At least 8 characters', '1 uppercase letter', '1 lowercase letter', '1 number']);
  });
});
