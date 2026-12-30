import { lazy, Suspense } from 'react';
import { ActivityIndicator } from 'react-native';

// Loaded when someone opens the time clock, so it adds nothing to what a phone downloads before the first screen.
const Screen = lazy(() => import('./TimeClock').then((m) => ({ default: m.TimeClock })));

export function TimeClockLazy({ alone }: { alone?: boolean }) {
  return <Suspense fallback={<ActivityIndicator style={{ marginTop: 40 }} />}><Screen alone={alone} /></Suspense>;
}
