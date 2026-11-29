/**
 * Features that are built but switched off until the service behind them is set up.
 *
 * roofSatellite: "Measure from satellite" on roofing jobs. It needs a Google Maps Platform key on the server
 * (GOOGLE_MAPS_API_KEY for the `roof` function). Without one every tap ends in "not set up", so the panel stays
 * hidden; App Review would otherwise meet a button that cannot work. Turn it on once the key is in place.
 */
export const FEATURES = {
  roofSatellite: false,
};
