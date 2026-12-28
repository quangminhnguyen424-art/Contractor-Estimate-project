// Photo-real pictures of a room: the place for a paid image service, which is NOT connected. Nothing here calls anyone.
// To switch it on: the owner picks a service and approves its cost, a server function implements `RoomRenderer` with the
// key kept on the server (same budget guard as `house`), and FEATURES.houseRenders is turned on.
import { colorName } from './colors';
import { roomFloor, roomTakeoff } from './takeoff';
import type { HouseSpec } from './spec';

export interface RenderRequest {
  roomId: string;
  /** What to make, in words: only sizes, finishes and the room's use. No client name, address or file name. */
  prompt: string;
  /** The viewer's own picture from inside the room, as a JPEG data URL: the service must keep its layout. */
  guide: string;
  width: number; height: number;
}
export interface RenderResult { image: string; costUsd: number }
export interface RoomRenderer { name: string; render: (r: RenderRequest) => Promise<RenderResult> }

/** Stands in until a service is approved. */
export const noRenderer: RoomRenderer = { name: 'none', render: async () => { throw new Error('Photo-real pictures are not set up yet.'); } };

const USE: Record<string, string> = { living: 'living room', kitchen: 'kitchen', dining: 'dining room', bedroom: 'bedroom', bath: 'bathroom', laundry: 'laundry room', closet: 'walk-in closet', hall: 'hallway', entry: 'entry', office: 'home office', garage: 'garage', stair: 'staircase', loft: 'loft', utility: 'utility room', other: 'room' };
export function renderRequest(s: HouseSpec, roomId: string, guide: string): RenderRequest | null {
  const r = s.rooms.find((x) => x.id === roomId); const t = roomTakeoff(s, roomId); if (!r || !t || !/^data:image\/jpeg;base64,/.test(guide)) return null;
  const floor = roomFloor(s, r); const f = s.finishes;
  return {
    roomId, guide, width: 1536, height: 1024,
    prompt: [
      `Photograph of a finished ${USE[r.type]}, ${t.width} by ${t.depth} feet with a ${r.vaulted ? 'vaulted' : `${t.ceiling} foot`} ceiling.`,
      'Keep the layout, camera, windows, doors, cabinets and furniture exactly as in the guide picture.',
      `${floor === f.floor.style ? `${colorName('floor', f.floor.color)} ` : ''}${{ wood: 'hardwood', lvp: 'vinyl plank', tile: 'tile', carpet: 'carpet', concrete: 'sealed concrete' }[floor]} floor.`,
      r.type === 'kitchen' || r.type === 'bath' || r.type === 'laundry' ? `${colorName('cabinet', f.cabinet)} shaker cabinets, light stone counters.` : '',
      'Natural daylight, realistic materials, no people, no text.',
    ].filter(Boolean).join(' '),
  };
}
