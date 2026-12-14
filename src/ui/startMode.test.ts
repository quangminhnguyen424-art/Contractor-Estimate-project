import { describe, expect, it } from 'vitest';
import { arrival, startMode } from './startMode';

// The website's "Start 14-day free trial" buttons open the web app at /app/?start=trial.
describe('which side of the front door opens first', () => {
  it('a trial button opens Create account', () => {
    expect(startMode('?start=trial')).toBe('up');
    expect(startMode('?lang=vi&start=trial')).toBe('up');
    expect(startMode('?start=trial&utm_source=site')).toBe('up');
  });
  it('everything else opens Log in', () => {
    for (const s of ['', '?', '?start=other', '?start=', '?start=trials', '?restart=trial', '?x=start=trial', 'start=trial#', '?START=TRIAL'])
      expect(startMode(s), s).toBe('in');
  });
});

// The address is read once, when the page loads: the router may rewrite it while "Your language" is on screen.
describe('how the visitor arrived', () => {
  it('is remembered for the page, then forgotten once they are in', () => {
    const a = arrival('?start=trial');
    expect(a.mode()).toBe('up');
    expect(a.trial()).toBe(true);
    expect(a.mode()).toBe('up'); // still there after "Your language" and a second look
    a.forget();
    expect(a.mode()).toBe('in');
    expect(a.trial()).toBe(false);
  });
  it('a plain visit is Log in', () => {
    const a = arrival('');
    expect(a.mode()).toBe('in');
    expect(a.trial()).toBe(false);
  });
});
