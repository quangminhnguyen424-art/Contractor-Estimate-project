// "See it in your room": writes the house as a USDZ file for iPhone's AR viewer. Loaded only when asked for.
import { USDZExporter } from 'three/addons/exporters/USDZExporter.js';
import type { Scene } from 'three';

(window as unknown as { studwiseAR: (s: Scene) => Promise<Blob> }).studwiseAR = async (scene) =>
  new Blob([(await new USDZExporter().parseAsync(scene, { quickLookCompatible: true, maxTextureSize: 512 })) as Uint8Array<ArrayBuffer>], { type: 'model/vnd.usdz+zip' });
