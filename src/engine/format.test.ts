import { describe, expect, it } from 'vitest';

import { splitMoney } from './format';

describe('splitMoney: the $ sign apart from the number, for the big serif amounts', () => {
  it('splits a dollar amount', () => {
    expect(splitMoney('$4,628')).toEqual({ sign: '$', body: '4,628' });
  });
  it('keeps the minus with the sign', () => {
    expect(splitMoney('-$250.50')).toEqual({ sign: '-$', body: '250.50' });
  });
  it('leaves anything that is not a dollar amount alone', () => {
    expect(splitMoney('45 SF')).toEqual({ sign: '', body: '45 SF' });
  });
});
