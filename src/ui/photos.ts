import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import type { ImageInput } from '@/engine/ai';

/**
 * Shrinks one job photo and returns it as base64 JPEG for Claude. 1440 px wide keeps small things readable (a panel
 * label, a crack, a tape measure) without a slow upload; pages of handwritten notes ask for more.
 */
export async function toAiImage(uri: string, opts: { width?: number; compress?: number } = {}): Promise<ImageInput | null> {
  let ctx: ReturnType<typeof ImageManipulator.manipulate>;
  try {
    ctx = ImageManipulator.manipulate(uri);
  } catch {
    return null;
  }
  let ref: Awaited<ReturnType<typeof ctx.renderAsync>> | null = null;
  try {
    ctx.resize({ width: opts.width ?? 1440 });
    ref = await ctx.renderAsync();
    const out = await ref.saveAsync({ base64: true, compress: opts.compress ?? 0.72, format: SaveFormat.JPEG });
    return out.base64 ? { mediaType: 'image/jpeg', base64: out.base64 } : null;
  } catch {
    return null;
  } finally {
    // Free the full-size image right away; phones run out of memory with several 12 MP photos.
    try { ref?.release(); } catch { /* already released */ }
    try { ctx.release(); } catch { /* already released */ }
  }
}

/** Converts photos one at a time (never all at once) and reports how many could not be used. */
export async function toAiImages(uris: string[], max = 8): Promise<{ images: ImageInput[]; failed: number }> {
  const images: ImageInput[] = [];
  let failed = 0;
  for (const [i, uri] of uris.slice(0, max).entries()) {
    const img = await toAiImage(uri);
    // Labeled by its place among the contractor's photos, so "Photo 3" always means the third photo.
    if (img) images.push({ ...img, label: `Photo ${i + 1}` });
    else failed++;
  }
  return { images, failed };
}

/** Pages of the contractor's handwritten site notes: sharper than a job photo, so small writing stays readable. */
export async function toAiNotePages(uris: string[], label: (n: number) => string): Promise<{ images: ImageInput[]; failed: number }> {
  const images: ImageInput[] = [];
  let failed = 0;
  for (const [i, uri] of uris.entries()) {
    const img = await toAiImage(uri, { width: 1568, compress: 0.8 });
    if (img) images.push({ ...img, label: label(i + 1) });
    else failed++;
  }
  return { images, failed };
}
