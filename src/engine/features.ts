/**
 * Features that are built but switched off until the service behind them is set up.
 *
 * roofSatellite: "Measure from satellite" on roofing jobs. It needs a Google Maps Platform key on the server
 * (GOOGLE_MAPS_API_KEY for the `roof` function). Without one every tap ends in "not set up", so the panel stays
 * hidden; App Review would otherwise meet a button that cannot work. Turn it on once the key is in place.
 *
 * house3d: "3D from drawings" (web only, src/ui/web/House3D.tsx). It needs the 20261228000000_house_models migration, the
 * `house` function with HOUSE_3D_ON=1, and docs/model.html on the site. A web build turns it on with EXPO_PUBLIC_HOUSE3D=1,
 * or one browser does with ?try3d=1 (the server still decides who may read drawings).
 *
 * houseRenders: photo-real pictures of a room. It needs a paid image service (src/engine/house/render.ts).
 */
type Box = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
/** Lets the owner try 3D on the live site before it is on for everyone: open the app once with ?try3d=1 (0 switches it off). */
export function tryHouse3d(search: string, store: Box | undefined): boolean {
  if (!store) return false;
  const asked = new URLSearchParams(search).get('try3d');
  if (asked === '1') store.setItem('studwise.try3d', '1');
  if (asked === '0') store.removeItem('studwise.try3d');
  return store.getItem('studwise.try3d') === '1';
}
/** Phones have no page address or localStorage; a private window can refuse storage. */
function tryingNow(): boolean {
  try { return typeof window !== 'undefined' && !!window.location && tryHouse3d(window.location.search, window.localStorage); } catch { return false; }
}

export const FEATURES = {
  roofSatellite: false,
  house3d: process.env.EXPO_PUBLIC_HOUSE3D === '1' || tryingNow(),
  houseRenders: false,
};
