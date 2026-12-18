import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// "Choose a new password" (studwise.ai/reset.html) is opened from the reset email, often on a phone on a jobsite.
// With no signal the browser's own words ("Failed to fetch") must never reach the contractor.
const root = join(__dirname, '..', '..');
const page = (dir: string) => readFileSync(join(root, dir, 'reset.html'), 'utf8');

describe('Choose a new password page', () => {
  it('says there is no connection in the same words as Log in, not in the browser\'s', () => {
    const html = page('docs');
    expect(html).toContain('No internet connection. Check your signal and try again.');
    // A failed request is a TypeError in every browser; it is answered before any server message is shown.
    expect(html).toMatch(/err instanceof TypeError[^\n]*No internet connection/);
  });
  it('the copy in public/ is the page the site serves', () => {
    expect(page('public')).toBe(page('docs'));
  });
});
