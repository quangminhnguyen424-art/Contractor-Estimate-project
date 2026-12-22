import { describe, expect, it } from 'vitest';
import { showLearningPill } from './learningPill';

// "Studwise is learning <language>" must not sit on the front door: the visitor has no account yet.
describe('when the "learning" note shows', () => {
  it('never before sign-in, whatever the language or the work waiting', () => {
    for (const lang of [null, { name: 'Español' }, { name: 'Tiếng Việt' }])
      expect(showLearningPill(lang, { done: 0, total: 40 }, false), String(lang?.name)).toBe(false);
  });
  it('after sign-in, when a language is chosen and translation work is waiting', () => {
    expect(showLearningPill({ name: 'Español' }, { done: 0, total: 40 }, true)).toBe(true);
    expect(showLearningPill({ name: 'Español' }, { done: 39, total: 40 }, true)).toBe(true);
  });
  it('not when no language is chosen, nothing to translate, or the work is done', () => {
    expect(showLearningPill(null, { done: 0, total: 40 }, true)).toBe(false);
    expect(showLearningPill({ name: 'Español' }, { done: 0, total: 0 }, true)).toBe(false);
    expect(showLearningPill({ name: 'Español' }, { done: 40, total: 40 }, true)).toBe(false);
  });
});
