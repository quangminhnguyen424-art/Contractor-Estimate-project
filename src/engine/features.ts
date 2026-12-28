/**
 * Features that are built but switched off until the service behind them is set up.
 *
 * roofSatellite: "Measure from satellite" on roofing jobs. It needs a Google Maps Platform key on the server
 * (GOOGLE_MAPS_API_KEY for the `roof` function). Without one every tap ends in "not set up", so the panel stays
 * hidden; App Review would otherwise meet a button that cannot work. Turn it on once the key is in place.
 *
 * house3d: "3D from drawings" (web only, src/ui/web/House3D.tsx). It needs the 20261228000000_house_models migration, the
 * `house` function with HOUSE_3D_ON=1, and docs/model.html on the site. A web build turns it on with EXPO_PUBLIC_HOUSE3D=1.
 *
 * houseRenders: photo-real pictures of a room. It needs a paid image service (src/engine/house/render.ts).
 */
export const FEATURES = {
  roofSatellite: false,
  house3d: process.env.EXPO_PUBLIC_HOUSE3D === '1',
  houseRenders: false,
};
