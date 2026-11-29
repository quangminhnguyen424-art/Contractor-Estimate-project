import { describe, expect, it } from 'vitest';

import { HELP_ROUTES, HELP_TOPICS, helpSystem, helpTopicsFor, parseHelpReply, searchHelp } from './help';

describe('help', () => {
  it('finds the right how-to without the AI, in English and Vietnamese', () => {
    expect(searchHelp('how do I reset my password')[0].id).toBe('password');
    expect(searchHelp('đo mái bằng vệ tinh', 3, HELP_TOPICS)[0].id).toBe('roof-satellite');
    expect(searchHelp('add a change order')[0].id).toBe('change-order');
    expect(searchHelp('')).toEqual([]);
  });

  it('leaves out how-tos for features that are switched off', () => {
    expect(helpTopicsFor({ roofSatellite: false }).some((t) => t.id === 'roof-satellite')).toBe(false);
    expect(helpTopicsFor({ roofSatellite: true }).some((t) => t.id === 'roof-satellite')).toBe(true);
    expect(helpTopicsFor({ roofSatellite: false }).length).toBe(HELP_TOPICS.length - 1);
  });

  it('search and the help chat only offer what is switched on', () => {
    expect(searchHelp('đo mái bằng vệ tinh', 3, helpTopicsFor({ roofSatellite: false })).some((t) => t.id === 'roof-satellite')).toBe(false);
    expect(helpSystem({}, helpTopicsFor({ roofSatellite: false }))).not.toContain('Measure a roof from satellite');
  });

  it('keeps only real screens from the assistant reply', () => {
    const p = parseHelpReply('Tap the + to start. [[open:/new]] [[open:/hack]] [[open:/new]]');
    expect(p.text).toBe('Tap the + to start.');
    expect(p.links).toEqual([{ route: '/new', label: 'New estimate' }]);
  });

  it('every topic links to a real screen and the instructions list them', () => {
    for (const t of HELP_TOPICS) expect(HELP_ROUTES[t.route]).toBeTruthy();
    const sys = helpSystem({ company: 'Upgrade Home' });
    expect(sys).toContain('Upgrade Home');
    expect(sys).toContain('Never ask for passwords');
  });
});
