// Quantities measured from the 3D model, and how they become the work list of an estimate.
// Quantities only: no price is stored or suggested here. A line gets money from the contractor's own price book when
// they set every price behind it, or from a unit price they type; otherwise it goes in with its quantity and no money.
import { ASSEMBLY_BY_ID } from '../catalog';
import type { FinishLevel, PriceBook, WorkItem, WorkSection } from '../types';
import { taskUnitCost } from '../workPlan';
import { covers, overhangs, panelArea, roofZ, wallPanels } from './shape';
import { boundsOf, levelOf, polyArea, wallLength, type HouseRoof, type HouseRoom, type HouseSpec, type Pt, type RoomType } from './spec';

export interface RoomTakeoff {
  id: string; name: string; type: RoomType; level: string; width: number; depth: number; ceiling: number;
  floorSf: number; wallSf: number; ceilingSf: number; baseboardLf: number; doors: number; windows: number;
}
const r1 = (n: number) => Math.round(n * 10) / 10;

/** A stair's opening in the floor upstairs: there is no floor to finish there. */
export const isStairWell = (s: HouseSpec, r: HouseRoom) => r.type === 'stair' && s.levels[0]?.id !== r.level;

const slope = (r: HouseRoof) => Math.sqrt(1 + (r.pitch / 12) ** 2);

export function roomTakeoff(s: HouseSpec, id: string): RoomTakeoff | null {
  const r = s.rooms.find((x) => x.id === id);
  if (!r) return null;
  const level = levelOf(s, r.level); const cap = level.elevation + level.height;
  const walls = s.walls.filter((w) => w.rooms.includes(id));
  const onWalls = s.openings.filter((o) => walls.some((w) => w.id === o.wall));
  const [x0, y0, x1, y1] = boundsOf(r.poly);
  const floor = polyArea(r.poly);
  const mid: Pt = [(x0 + x1) / 2, (y0 + y1) / 2];
  const over = r.vaulted ? s.roofs.filter((f) => covers(f, mid)).sort((a, b) => roofZ(b, ...mid) - roofZ(a, ...mid))[0] : undefined;
  return {
    id, name: r.name, type: r.type, level: r.level, width: r1(x1 - x0), depth: r1(y1 - y0), ceiling: level.height,
    floorSf: isStairWell(s, r) ? 0 : Math.round(floor),
    wallSf: Math.round(walls.reduce((t, w) => t + wallPanels(s, w, r.vaulted ? {} : { cap }).reduce((n, p) => n + panelArea(p), 0), 0)),
    ceilingSf: Math.round(floor * (over ? slope(over) : 1)),
    baseboardLf: Math.round(Math.max(0, walls.reduce((t, w) => t + wallLength(w), 0) - onWalls.filter((o) => o.kind !== 'window' && o.sill < 0.5).reduce((t, o) => t + o.width, 0))),
    doors: onWalls.filter((o) => o.kind === 'door').length,
    windows: onWalls.filter((o) => o.kind === 'window').length,
  };
}

export type QuantityGroup = 'Floors' | 'Structure' | 'Walls and ceilings' | 'Exterior' | 'Roof' | 'Doors and windows';
export interface Quantity {
  id: string; group: QuantityGroup; name: string; vi: string; qty: number; unit: string;
  /** Where the number comes from, in a few words. */
  how: string;
  /** The price-book task that is this same work in this same unit. */
  assemblyId?: string;
  /** A fact about the house, not a piece of work. */
  fact?: boolean;
}

/** Roof surface in SF with overhangs, each spot counted once (the highest roof wins where two overlap). */
export function roofArea(s: HouseSpec): { total: number; byRoof: Record<string, number> } {
  const sized = s.roofs.map((r) => { const o = overhangs(s, r); return { r, rect: [r.rect[0] - o.w, r.rect[1] - o.s, r.rect[2] + o.e, r.rect[3] + o.n] as const }; });
  const byRoof: Record<string, number> = {};
  for (const a of sized) {
    const [x0, y0, x1, y1] = a.rect;
    const rivals = sized.filter((b) => b !== a && b.rect[0] < x1 && b.rect[2] > x0 && b.rect[1] < y1 && b.rect[3] > y0);
    let share = 1;
    if (rivals.length) { // count the part of this roof that is on top, on a fine grid
      const n = 160; let seen = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = x0 + ((i + 0.5) / n) * (x1 - x0); const y = y0 + ((j + 0.5) / n) * (y1 - y0); const z = roofZ(a.r, x, y);
        if (!rivals.some((b) => x > b.rect[0] && x < b.rect[2] && y > b.rect[1] && y < b.rect[3] && (roofZ(b.r, x, y) > z + 1e-6 || (Math.abs(roofZ(b.r, x, y) - z) <= 1e-6 && sized.indexOf(b) < sized.indexOf(a))))) seen++;
      }
      share = seen / (n * n);
    }
    byRoof[a.r.id] = (x1 - x0) * (y1 - y0) * slope(a.r) * share;
  }
  return { total: Object.values(byRoof).reduce((t, v) => t + v, 0), byRoof };
}

/** Which floor a room gets: wet rooms are tile, garages and utility rooms concrete, the rest the floor picked for the house. */
export function roomFloor(s: HouseSpec, r: HouseRoom): HouseSpec['finishes']['floor']['style'] {
  if (r.type === 'garage' || r.type === 'utility') return 'concrete';
  if (r.type === 'bath' || r.type === 'laundry') return 'tile';
  return s.finishes.floor.style;
}
const FLOOR_NAMES = {
  wood: ['Hardwood floor', 'Sàn gỗ'], lvp: ['LVP floor', 'Sàn vinyl LVP'], tile: ['Tile floor', 'Lát gạch sàn'], carpet: ['Carpet', 'Thảm'], concrete: ['Concrete floor, sealed', 'Sàn bê tông, phủ bảo vệ'],
} as const;
const FLOOR_TASK: Partial<Record<keyof typeof FLOOR_NAMES, string>> = { lvp: 'lvp_floor', tile: 'tile_floor' };

/** Everything the model can measure, grouped the way a contractor prices it. Net: no waste added. */
export function houseTakeoff(s: HouseSpec): Quantity[] {
  const out: Quantity[] = [];
  const add = (group: QuantityGroup, id: string, name: string, vi: string, qty: number, unit: string, how: string, assemblyId?: string, fact?: boolean) => {
    const v = unit === 'SQ' ? r1(qty) : Math.round(qty);
    if (v > 0) out.push({ id, group, name, vi, qty: v, unit, how, ...(assemblyId ? { assemblyId } : {}), ...(fact ? { fact } : {}) });
  };
  const rooms = s.rooms.map((r) => ({ r, t: roomTakeoff(s, r.id)! }));
  const inside = rooms.filter(({ r }) => r.type !== 'garage');
  const sum = (list: typeof rooms, k: 'floorSf' | 'wallSf' | 'ceilingSf' | 'baseboardLf') => list.reduce((t, x) => t + x.t[k], 0);
  const len = (kind: 'exterior' | 'interior') => s.walls.filter((w) => w.kind === kind).reduce((t, w) => t + wallLength(w), 0);

  add('Floors', 'floor-area', 'Total floor area', 'Tổng diện tích sàn', sum(inside, 'floorSf'), 'SF', 'All rooms without the garage, to the middle of the walls', undefined, true);
  for (const style of Object.keys(FLOOR_NAMES) as (keyof typeof FLOOR_NAMES)[]) {
    add('Floors', `floor-${style}`, FLOOR_NAMES[style][0], FLOOR_NAMES[style][1], sum(rooms.filter(({ r }) => roomFloor(s, r) === style), 'floorSf'), 'SF', 'Floor of each room with this finish', FLOOR_TASK[style]);
  }
  add('Floors', 'baseboard', 'Baseboard', 'Len chân tường', sum(inside, 'baseboardLf'), 'LF', 'Around each room, less doors', 'baseboard');

  const ground = s.rooms.filter((r) => r.level === s.levels[0].id).reduce((t, r) => t + polyArea(r.poly), 0);
  add('Structure', 'slab', 'Foundation footprint', 'Diện tích móng', ground, 'SF', 'First floor, garage included');
  add('Structure', 'upper-floor', 'Upper floor framing', 'Khung sàn tầng trên', s.rooms.filter((r) => r.level !== s.levels[0].id && r.type !== 'stair').reduce((t, r) => t + polyArea(r.poly), 0), 'SF', 'Floors above the first, less stairs');
  add('Structure', 'ext-walls', 'Frame exterior walls', 'Dựng khung tường ngoài', len('exterior'), 'LF', 'Every outside wall on every floor');
  add('Structure', 'int-walls', 'Frame interior walls', 'Dựng khung tường trong', len('interior'), 'LF', 'Every wall between rooms', s.levels.every((l) => l.height <= 8.5) ? 'frame_wall' : undefined);

  add('Walls and ceilings', 'drywall-walls', 'Drywall, walls', 'Thạch cao tường', sum(rooms, 'wallSf'), 'SF', 'Each side facing a room, less doors and windows');
  add('Walls and ceilings', 'drywall-ceilings', 'Drywall, ceilings', 'Thạch cao trần', sum(rooms, 'ceilingSf'), 'SF', 'Ceiling of each room');
  add('Walls and ceilings', 'paint-walls', 'Paint walls', 'Sơn tường', sum(inside, 'wallSf'), 'SF', 'Same walls as the drywall, without the garage');
  add('Walls and ceilings', 'paint-ceilings', 'Paint ceilings', 'Sơn trần', sum(inside, 'ceilingSf'), 'SF', 'Same ceilings as the drywall, without the garage', 'paint_ceiling');

  const siding = s.walls.filter((w) => w.kind === 'exterior').reduce((t, w) => t + wallPanels(s, w).reduce((n, p) => n + panelArea(p), 0), 0);
  add('Exterior', 'siding', 'Siding', 'Ốp tường ngoài', siding, 'SF', 'Outside walls and gables, less doors and windows');
  add('Exterior', 'decks', 'Porches and patios', 'Hiên và sân', s.decks.reduce((t, d) => t + (d.rect[2] - d.rect[0]) * (d.rect[3] - d.rect[1]), 0), 'SF', 'Each porch, deck and patio');

  const metal = s.finishes.roof.style === 'metal';
  add('Roof', 'roofing', metal ? 'Metal roof' : 'Shingle roof', metal ? 'Mái kim loại' : 'Mái ngói asphalt', roofArea(s).total / 100, 'SQ', 'On the slope, with overhangs', metal ? 'roof_metal' : 'roof_shingles');
  let eave = 0; let rake = 0; let ridge = 0;
  for (const r of s.roofs) {
    const o = overhangs(s, r); const w = r.rect[2] - r.rect[0] + o.w + o.e; const d = r.rect[3] - r.rect[1] + o.s + o.n; const k = slope(r);
    if (r.type === 'hip') { eave += 2 * (w + d); ridge += Math.abs(w - d) + 4 * Math.hypot(Math.min(w, d) / 2, Math.min(w, d) / 2, (Math.min(w, d) / 2) * (r.pitch / 12)); }
    else if (r.type === 'flat') eave += 2 * (w + d);
    else if (r.type === 'shed') { const run = r.high === 'n' || r.high === 's' ? w : d; eave += run; rake += 2 * (w + d - run) * k; }
    else { const run = r.ridge === 'x' ? w : d; eave += 2 * run; ridge += run; rake += 2 * (w + d - run) * k; }
  }
  add('Roof', 'gutters', 'Gutters', 'Máng xối', eave, 'LF', 'Low edges of every roof');
  add('Roof', 'drip-edge', 'Drip edge', 'Viền nhỏ giọt', eave + rake, 'LF', 'All roof edges', 'roof_drip_edge');
  add('Roof', 'ridge', 'Ridge and hips', 'Nóc và sống mái', ridge, 'LF', 'Along every ridge and hip', metal ? undefined : 'roof_ridge_cap');

  const outside = new Set(s.walls.filter((w) => w.kind === 'exterior').map((w) => w.id));
  const count = (kind: string, ext?: boolean) => s.openings.filter((o) => o.kind === kind && o.wall && (ext === undefined || outside.has(o.wall) === ext)).length;
  add('Doors and windows', 'windows', 'Windows', 'Cửa sổ', count('window'), 'EA', 'Counted on the model');
  add('Doors and windows', 'doors-ext', 'Exterior doors', 'Cửa ngoài', count('door', true), 'EA', 'Counted on the model');
  add('Doors and windows', 'doors-int', 'Interior doors', 'Cửa trong nhà', count('door', false), 'EA', 'Counted on the model', 'door_interior');
  add('Doors and windows', 'doors-garage', 'Garage doors', 'Cửa garage', count('garage'), 'EA', 'Counted on the model');
  return out;
}

/** What a price-book task costs per unit, only when the contractor set every price in it themselves; otherwise null. */
export function ownUnitCost(assemblyId: string | undefined, pb: PriceBook, finish: FinishLevel): number | null {
  const a = assemblyId ? ASSEMBLY_BY_ID[assemblyId] : undefined;
  if (!a) return null;
  const mine = (a.labor === 0 || pb.labor[a.id] !== undefined) && a.materials.every((m) => pb.materials[m.materialId] !== undefined);
  return mine ? taskUnitCost(a.id, pb, finish) : null;
}

/** The takeoff as the estimate's work list. `unitPrices` are the contractor's own costs per unit, by quantity id. */
export function sectionsFromTakeoff(rows: Quantity[], unitPrices: Record<string, number>, pb: PriceBook, finish: FinishLevel): { work: WorkSection[]; unpriced: number; sizeSf: number } {
  let unpriced = 0;
  const groups = [...new Set(rows.filter((r) => !r.fact).map((r) => r.group))];
  const work = groups.map((g, i): WorkSection => ({
    key: `s${i + 1}`, title: g, vi: GROUP_VI[g],
    items: rows.filter((r) => r.group === g && !r.fact).map((r): WorkItem => {
      const base = { id: `h_${r.id}`, name: r.name, vi: r.vi, qty: r.qty, unit: r.unit, from: 'you' as const };
      const typed = unitPrices[r.id];
      if (Number.isFinite(typed) && typed > 0) return { ...base, hours: 0, materials: Math.round(typed * r.qty * 100) / 100 };
      if (ownUnitCost(r.assemblyId, pb, finish) !== null) return { ...base, assemblyId: r.assemblyId };
      unpriced++;
      return { ...base, hours: 0, materials: 0 };
    }),
  }));
  return { work, unpriced, sizeSf: rows.find((r) => r.id === 'floor-area')?.qty ?? 0 };
}
export const GROUP_VI: Record<QuantityGroup, string> = {
  Floors: 'Sàn', Structure: 'Kết cấu', 'Walls and ceilings': 'Tường và trần', Exterior: 'Ngoại thất', Roof: 'Mái', 'Doors and windows': 'Cửa đi và cửa sổ',
};
