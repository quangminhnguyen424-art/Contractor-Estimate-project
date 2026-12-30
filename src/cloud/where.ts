// The phone's position, asked for only at the moment of clocking in or out. Never watched in the background.
import { Platform } from 'react-native';

export interface Place { lat: number; lng: number; acc: number | null }
const WAIT_MS = 20_000;
const within = <T,>(p: Promise<T>): Promise<T | null> => Promise.race([p, new Promise<null>((f) => setTimeout(() => f(null), WAIT_MS))]);
/** Older installed apps have no location module; asking them must not crash. */
function native(): typeof import('expo-location') | null {
  try { return require('expo-location') as typeof import('expo-location'); } catch { return null; }
}

/** null when the person says no or the phone cannot tell; clocking in still works and says so to the boss. */
export async function whereAmI(): Promise<Place | null> {
  try {
    if (Platform.OS === 'web') {
      if (!navigator.geolocation) return null;
      return await within(new Promise<Place | null>((done) => navigator.geolocation.getCurrentPosition(
        (p) => done({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }), () => done(null), { enableHighAccuracy: true, timeout: WAIT_MS, maximumAge: 30_000 })));
    }
    const L = native(); if (!L) return null;
    if (!(await L.requestForegroundPermissionsAsync()).granted) return null;
    const p = await within(L.getCurrentPositionAsync({ accuracy: L.Accuracy.High }));
    return p ? { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy } : null;
  } catch { return null; }
}

/** The map point of a street address, on phones only. */
export async function placeOfAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  if (Platform.OS === 'web' || !address.trim()) return null;
  try {
    const L = native(); if (!L) return null;
    if (!(await L.getForegroundPermissionsAsync()).granted) return null;
    const hit = (await within(L.geocodeAsync(address)))?.[0];
    return hit ? { lat: hit.latitude, lng: hit.longitude } : null;
  } catch { return null; }
}
