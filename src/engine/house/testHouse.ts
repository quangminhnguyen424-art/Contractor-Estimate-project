// A tiny house whose every number can be worked out by hand (used by the tests only).
import { cleanHouse, rebuild, type HouseSpec } from './spec';

/** Two rooms side by side, 20 x 10 in all, one level, a 6/12 gable with its ridge along x. */
export const tiny = (): HouseSpec => rebuild(cleanHouse({
  name: 'Tiny',
  levels: [{ id: 'L1', name: 'First floor', elevation: 0, height: 8 }],
  rooms: [
    { id: 'a', level: 'L1', name: 'Living', type: 'living', poly: [[0, 0], [12, 0], [12, 10], [0, 10]] },
    { id: 'b', level: 'L1', name: 'Bedroom', type: 'bedroom', poly: [[12, 0], [20, 0], [20, 10], [12, 10]] },
  ],
  openings: [
    { id: 'd1', level: 'L1', kind: 'door', at: [4, 0], width: 3, height: 7, sill: 0 },
    { id: 'd2', level: 'L1', kind: 'door', at: [12, 5], width: 2.5, height: 6.8, sill: 0 },
    { id: 'w1', level: 'L1', kind: 'window', at: [16, 10], width: 4, height: 4, sill: 3 },
  ],
  roofs: [{ id: 'r1', type: 'gable', rect: [0, 0, 20, 10], eave: 8, pitch: 6, overhang: 1, ridge: 'x' }],
})!);
