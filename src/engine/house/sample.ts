// A made-up two-storey house, so a contractor (or a visitor) can try the 3D model without a drawing set.
// It is not anyone's real plan: never put a client's drawing here, this repository is public.
import { cleanHouse, type HouseSpec, type Pt } from './spec';

const box = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const room = (level: string) => (id: string, name: string, type: string, poly: Pt[]) => ({ id, level, name, type, poly, from: 'drawing' });
const one = room('L1'); const two = room('L2');
const win = (level: string, x: number, y: number, width: number, height = 4.5, sill = 2.5) => ({ level, kind: 'window', at: [x, y], width, height, sill });
const door = (level: string, x: number, y: number, width = 2.67, kind = 'door', height = 6.8) => ({ level, kind, at: [x, y], width, height, sill: 0 });

export const SAMPLE_HOUSE: HouseSpec = cleanHouse({
  name: 'Sample house',
  levels: [{ id: 'L1', name: 'First floor', elevation: 0, height: 9 }, { id: 'L2', name: 'Second floor', elevation: 10, height: 8 }],
  rooms: [
    one('living', 'Living room', 'living', box(0, 0, 16, 16)), one('entry', 'Entry', 'entry', box(16, 0, 24, 10)), one('office', 'Office', 'office', box(24, 0, 36, 10)),
    one('kitchen', 'Kitchen', 'kitchen', box(0, 16, 14, 28)), one('dining', 'Dining room', 'dining', box(14, 16, 24, 28)), one('hall', 'Hall', 'hall', box(16, 10, 24, 16)),
    one('stair', 'Stairs', 'stair', box(24, 10, 36, 14)), one('mud', 'Laundry', 'laundry', box(24, 14, 36, 21)), one('powder', 'Powder room', 'bath', box(24, 21, 30, 28)),
    one('pantry', 'Storage', 'closet', box(30, 21, 36, 28)), one('garage', 'Garage', 'garage', box(36, 2, 58, 26)),
    two('primary', 'Primary bedroom', 'bedroom', box(0, 12, 16, 28)), two('pbath', 'Primary bath', 'bath', box(0, 0, 9, 12)), two('pcloset', 'Walk-in closet', 'closet', box(9, 0, 16, 12)),
    two('bed2', 'Bedroom 2', 'bedroom', box(16, 0, 28, 10)), two('closet2', 'Closet', 'closet', box(28, 0, 36, 10)), two('stair2', 'Stairs', 'stair', box(24, 10, 36, 14)),
    two('hall2', 'Upstairs hall', 'hall', [[16, 10], [24, 10], [24, 14], [36, 14], [36, 17], [16, 17]]), two('bath2', 'Hall bath', 'bath', box(16, 17, 24, 28)), two('bed3', 'Bedroom 3', 'bedroom', box(24, 17, 36, 28)),
  ],
  open: [['living', 'kitchen'], ['living', 'dining'], ['living', 'hall'], ['kitchen', 'dining'], ['dining', 'hall'], ['entry', 'hall'], ['hall', 'stair'], ['hall2', 'stair2']],
  openings: [
    win('L1', 8, 0, 8, 5.5, 2), win('L1', 0, 2.8, 3, 5.5, 2), win('L1', 0, 13.2, 3, 5.5, 2), win('L1', 30, 0, 6, 5, 2.5), win('L1', 0, 22, 3, 4, 3.5), win('L1', 6, 28, 5, 3.5, 3.5), door('L1', 19, 28, 6), win('L1', 27, 28, 2, 2.5, 4.5),
    door('L1', 20, 0, 3.5, 'door', 7.5), door('L1', 24, 5, 3), door('L1', 24, 15, 2.67), door('L1', 27, 21, 2.33), door('L1', 33, 21, 2.33), door('L1', 36, 17.5, 3),
    door('L1', 16, 5, 6, 'opening', 7.5), door('L1', 47, 2, 16, 'garage', 7.5), win('L1', 58, 14, 4, 3, 4), door('L1', 40, 26, 3),
    win('L2', 0, 20, 6), win('L2', 8, 28, 6), win('L2', 0, 6, 3, 3, 4), win('L2', 12.5, 0, 3, 4, 3), win('L2', 22, 0, 6, 5, 2), win('L2', 32, 0, 4, 4, 3), win('L2', 20, 28, 3, 3, 4), win('L2', 30, 28, 6), win('L2', 36, 23, 4),
    door('L2', 16, 14.5), door('L2', 4.5, 12), door('L2', 12.5, 12), door('L2', 21, 10), door('L2', 28, 5), door('L2', 20, 17), door('L2', 30, 17),
  ],
  stairs: [{ level: 'L1', rect: [24, 10.3, 35.5, 13.8], up: 'e' }],
  roofs: [
    { id: 'main', type: 'gable', rect: [0, 0, 36, 28], eave: 18, pitch: 7, overhang: 1.5, ridge: 'x' },
    { id: 'front', type: 'gable', rect: [16, 0, 28, 14], eave: 18, pitch: 11, overhang: 1.2, ridge: 'y' },
    { id: 'garage', type: 'gable', rect: [36, 2, 58, 26], eave: 9.6, pitch: 6, overhang: 1.2, ridge: 'x' },
    { id: 'porch', type: 'shed', rect: [14, -7, 30, 0], eave: 8, pitch: 3, overhang: 0.8, high: 'n' },
  ],
  decks: [{ id: 'porch', name: 'Front porch', rect: [14, -7, 30, 0], z: -0.3 }, { id: 'patio', name: 'Patio', rect: [10, 28, 28, 40], z: -0.4 }],
  finishes: { siding: { style: 'board', color: '#eceae3' }, roof: { style: 'metal', color: '#3b4147' }, floor: { style: 'wood', color: '#b98d5f' }, cabinet: '#3f5a4f', counter: '#efece5', trim: '#fbfaf6', wall: '#f3efe6', door: '#a5552c' },
})!;
