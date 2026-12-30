// The automatic tour: which rooms, in what order, and how long to look around each.
import type { HouseSpec, RoomType } from './spec';

export interface TourStop { room: string; for: number }
const ORDER: RoomType[] = ['entry', 'living', 'dining', 'kitchen', 'office', 'loft', 'bedroom', 'bath', 'laundry', 'garage', 'other'];
const LOOK: Partial<Record<RoomType, number>> = { living: 6, kitchen: 6, dining: 4.5, bedroom: 4.5 };

export function tourStops(s: HouseSpec): TourStop[] {
  const lv = (id: string) => s.levels.findIndex((l) => l.id === id);
  const seen = s.rooms.filter((r) => ORDER.includes(r.type)).sort((a, b) => lv(a.level) - lv(b.level) || ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
  return (seen.length ? seen : s.rooms).map((r) => ({ room: r.id, for: LOOK[r.type] ?? 3.5 }));
}
export const tourLength = (stops: TourStop[]) => stops.reduce((n, s) => n + s.for, 0);
/** The stop at a moment, and how far through it (0..1), which is how far the head has turned. */
export function tourAt(stops: TourStop[], t: number): { stop: TourStop; turn: number; index: number } {
  let left = t;
  for (let i = 0; i < stops.length; i++) { if (left < stops[i].for) return { stop: stops[i], turn: Math.max(0, left / stops[i].for), index: i }; left -= stops[i].for; }
  return { stop: stops[stops.length - 1], turn: 1, index: stops.length - 1 };
}
