import { Redirect } from 'expo-router';
import { lazy, Suspense } from 'react';
import { ActivityIndicator } from 'react-native';

import { FEATURES } from '@/engine/features';
import { C } from '@/ui/theme';

// Loaded when the page is opened, so the web app's start does not carry it.
const House3D = lazy(() => import('@/ui/web/House3D').then((m) => ({ default: m.House3D })));

/** 3D from drawings: a drawing set becomes a model the contractor checks, prices from and sends to the client. */
export default function Model3d() {
  if (!FEATURES.house3d) return <Redirect href="/" />;
  return <Suspense fallback={<ActivityIndicator color={C.accent} style={{ marginTop: 60 }} />}><House3D /></Suspense>;
}
