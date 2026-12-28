import { Redirect } from 'expo-router';

import { FEATURES } from '@/engine/features';
import { House3D } from '@/ui/web/House3D';

/** 3D from drawings: a drawing set becomes a model the contractor checks, prices from and sends to the client. */
export default function Model3d() {
  return FEATURES.house3d ? <House3D /> : <Redirect href="/" />;
}
