import { describe, expect, it } from 'vitest';

import catalogJson from './catalog.json';
import { createTranslator, keepsSlots, type Catalog, type Dict } from './core';
import esJson from './es.json';
import { customLanguage, findLanguage, isRtl, LANGUAGES, matchDevice, voiceTag } from './languages';
import viJson from './vi.json';

const catalog = catalogJson as Catalog;
const all = [...catalog.exact, ...catalog.patterns];

describe('the built-in languages', () => {
  it('Tiếng Việt covers the whole app', () => {
    const vi = viJson as Dict;
    const missing = all.filter((s) => vi[s] === undefined);
    // New wording added to the app shows in English until it is translated here; keep that list short.
    expect(missing.length).toBeLessThan(40);
  });

  it.each([['vi', viJson as Dict], ['es', esJson as Dict]])('%s keeps every value of every sentence', (_name, dict) => {
    const broken = Object.entries(dict).filter(([src, t]) => !keepsSlots(src, t)).map(([src]) => src);
    expect(broken).toEqual([]);
  });

  it('reads like the app in Vietnamese', () => {
    const t = createTranslator(catalog, viJson as Dict).translate;
    expect(t('New estimate')).toBe('Estimate mới');
    expect(t('3 of 5 to-dos done')).toBe('Xong 3 trên 5 việc');
    expect(t('Waiting for Mrs Kim to sign')).toBe('Đang chờ Mrs Kim ký');
    expect(t('Paid $1,200 of $16,916')).toBe('Đã trả $1,200 trên $16,916');
    expect(t('Mrs Kim · 12 Main St, Kent')).toBe('Mrs Kim · 12 Main St, Kent');
    expect(t('Evening, Minh')).toBe('Chào buổi tối, Minh');
  });

  it('Español covers the green front door a new visitor sees before signing in', () => {
    const es = esJson as Dict;
    const door = ['Know what you made.', 'Estimates with your own prices, signed from a link, with every dollar tracked to the job.',
      'Lee kitchen remodel', 'Planned profit', 'Signed'];
    expect(door.filter((s) => !all.includes(s))).toEqual([]);
    expect(door.filter((s) => es[s] === undefined)).toEqual([]);
  });

  it('Español covers what Log in can answer before anyone is signed in (no signal, unconfirmed email, too many tries)', () => {
    const es = esJson as Dict;
    const answers = ['No internet connection. Check your signal and try again.', 'Too many tries. Wait a minute and try again.',
      'Confirm your email first: open the email from Studwise and tap the link, then log in. If it is not there, check spam or create the account again to get a new email.',
      'Email or password is wrong.', 'That email already has an account. Sign in instead.'];
    expect(answers.filter((s) => !all.includes(s))).toEqual([]);
    expect(answers.filter((s) => es[s] === undefined)).toEqual([]);
  });

  it('Español speaks to the user one way: the informal "tú", never "usted"', () => {
    const formal = /(^|[^\p{L}])(usted|ustedes|diga|dígalo|escriba|escríbalo|cotice|configure|revíselo|quiera|sus? (precios|cotizaciones|empresa|primer))(?!\p{L})/iu;
    const mixed = Object.entries(esJson as Dict).filter(([, t]) => formal.test(t)).map(([src]) => src);
    expect(mixed).toEqual([]);
  });

  it('Tiếng Việt has the wording added with backlog 5 (vapor barrier under LVP)', () => {
    const vi = viJson as Dict;
    const added: Record<string, string> = {
      'Underlayment / vapor barrier under LVP': 'Lớp lót / màng chống ẩm dưới sàn LVP',
      'Floor leveling beyond minor patching': 'Cân bằng sàn ngoài việc vá nhỏ',
      'Painting new baseboard (supplied primed)': 'Sơn len chân tường mới (đã sơn lót sẵn)',
    };
    expect(Object.keys(added).filter((s) => !all.includes(s))).toEqual([]);
    for (const [en, want] of Object.entries(added)) expect(vi[en]).toBe(want);
    expect(vi['Underlayment / vapor barrier (LVP over concrete)']).toBeTruthy();
  });

  it('Tiếng Việt has the wording added with backlog 23 (basement outside walls)', () => {
    const vi = viJson as Dict;
    const added: Record<string, string> = {
      'Paint and baseboard on those walls': 'Sơn và len chân tường cho các tường đó',
      'Prime and paint new wall (one side)': 'Sơn lót và sơn tường mới (một mặt)',
    };
    expect(Object.keys(added).filter((s) => !all.includes(s))).toEqual([]);
    for (const [en, want] of Object.entries(added)) expect(vi[en]).toBe(want);
  });

  it('Tiếng Việt has the wording added with backlog 19 (a small or a large job with the right price)', () => {
    const t = createTranslator(catalog, viJson as Dict);
    expect(t.translate('25% above your preset ($300/SF). Normal for a small job: fixed costs are spread over less work.'))
      .toBe('Cao hơn mức giá đã đặt 25% ($300/SF). Bình thường với việc nhỏ: chi phí cố định chia trên ít khối lượng hơn.');
    expect(t.translate('25% below your preset ($16/SF). Normal for a large job: fixed costs are spread over more work.'))
      .toBe('Thấp hơn mức giá đã đặt 25% ($16/SF). Bình thường với việc lớn: chi phí cố định chia trên nhiều khối lượng hơn.');
  });

  it('Tiếng Việt has the wording added with backlog 26 (a price above the preset for a reason)', () => {
    const t = createTranslator(catalog, viJson as Dict);
    expect(t.translate('155% above your preset ($16/SF). Tile runs well above a plank price per SF.'))
      .toBe('Cao hơn mức giá đã đặt 155% ($16/SF). Sàn gạch có giá mỗi SF cao hơn nhiều so với sàn ván.');
    expect(t.translate('30% above your preset ($150/SF). Finishing the outside walls adds to the price per SF.'))
      .toBe('Cao hơn mức giá đã đặt 30% ($150/SF). Hoàn thiện tường ngoài làm tăng giá mỗi SF.');
  });

  it('the catalog holds words for people, not code', () => {
    const junk = all.filter((s) => /<[a-z/!]|^\/|^data:|\.csv$|stroke=|^sms:/i.test(s));
    expect(junk).toEqual([]);
  });
});

describe('choosing a language', () => {
  it('finds the phone’s language in the list', () => {
    expect(matchDevice('vi-VN')?.name).toBe('Tiếng Việt');
    expect(matchDevice('es-MX')?.code).toBe('es-US');
    expect(matchDevice('zh-Hant-TW')?.code).toBe('zh-CN');
    expect(matchDevice('zh_CN')?.code).toBe('zh-CN');
    expect(matchDevice('xx-XX')).toBeNull();
  });

  it('accepts a language the user types in', () => {
    const l = customLanguage('  Tiếng  Mường ');
    expect(l.name).toBe('Tiếng Mường');
    expect(voiceTag(l)).toBeUndefined();
    expect(findLanguage(l.code, l.name)?.english).toBe('Tiếng Mường');
    expect(findLanguage('ko-KR')?.english).toBe('Korean');
    expect(new Set(LANGUAGES.map((x) => x.code)).size).toBe(LANGUAGES.length);
    expect(isRtl(customLanguage('Arabic'))).toBe(false); // a typed-in language has no known script
    expect(isRtl({ code: 'ar-SA', name: 'العربية', english: 'Arabic' })).toBe(true);
    expect(LANGUAGES).toHaveLength(10);
  });
});
