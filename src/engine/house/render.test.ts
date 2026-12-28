import { describe, expect, it } from 'vitest';

import { noRenderer, renderRequest } from './render';
import { SAMPLE_HOUSE } from './sample';

describe('photo-real pictures (not connected)', () => {
  const guide = 'data:image/jpeg;base64,AAAA';
  it('says plainly that no service is set up', async () => { await expect(noRenderer.render(renderRequest(SAMPLE_HOUSE, 'kitchen', guide)!)).rejects.toThrow(/not set up/); });
  it('describes the room with the picked finishes and nothing that names anyone', () => {
    const named = { ...SAMPLE_HOUSE, name: '12 Example St, Pat Client', rooms: SAMPLE_HOUSE.rooms.map((r) => (r.id === 'kitchen' ? { ...r, name: 'Pat’s kitchen' } : r)) };
    const r = renderRequest(named, 'kitchen', guide)!;
    expect(r.prompt).toMatch(/kitchen, 14 by 12 feet with a 9 foot ceiling/); expect(r.prompt).toMatch(/Forest shaker cabinets/); expect(r.prompt).not.toMatch(/Pat|Example/);
  });
  it('needs the picture from the viewer', () => expect(renderRequest(SAMPLE_HOUSE, 'kitchen', 'https://example.com/x.jpg')).toBeNull());
});
