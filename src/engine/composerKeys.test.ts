import { describe, expect, it } from 'vitest';

import { enterSends } from './composerKeys';

describe('Enter in the message box on a computer', () => {
  it('sends on Enter alone', () => { expect(enterSends({ key: 'Enter' }, 'web')).toBe(true); });
  it('makes a new line with Shift+Enter', () => { expect(enterSends({ key: 'Enter', shiftKey: true }, 'web')).toBe(false); });
  it('does not send while a Vietnamese or Chinese word is still being composed', () => { expect(enterSends({ key: 'Enter', isComposing: true }, 'web')).toBe(false); });
  it('leaves other keys alone', () => { expect(enterSends({ key: 'a' }, 'web')).toBe(false); });
  it('on a phone, Enter is a new line', () => { expect(enterSends({ key: 'Enter' }, 'ios')).toBe(false); });
});
