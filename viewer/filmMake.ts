// Saves "Watch it built" as an MP4. Every frame is drawn at its exact moment and encoded in the browser, so a slow
// computer makes the same video as a fast one, only later. Nothing is sent anywhere.
import { BufferTarget, canEncodeVideo, CanvasSource, Mp4OutputFormat, Output, QUALITY_HIGH } from 'mediabunny';

import type { HouseView } from './view';
import { filmTimes, FPS } from './film';

const SIZES = [[1920, 1080], [1280, 720]] as const;
/** The largest of the two sizes this browser can write as H.264, or null. */
export async function filmSize(): Promise<readonly [number, number] | null> {
  if (typeof VideoEncoder === 'undefined') return null;
  for (const [width, height] of SIZES) if (await canEncodeVideo('avc', { width, height }).catch(() => false)) return [width, height];
  return null;
}

export interface FilmText { /** Seconds of the room tour; 0 makes the film of the house being built. */ walk?: number; title: string; by: string; note: string; caption: (t: number) => string }
/** Words over the picture, placed by the height so both sizes look the same. */
function write(g: CanvasRenderingContext2D, w: number, h: number, t: number, progress: number, text: FilmText) {
  const u = h / 1080; const sans = 'Manrope, system-ui, sans-serif'; const serif = 'Newsreader, Georgia, serif';
  g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(15,43,36,.7)'; g.shadowBlur = 18 * u; g.textBaseline = 'alphabetic';
  g.font = `500 ${54 * u}px ${serif}`; g.fillText(text.title, 56 * u, 92 * u, w - 112 * u);
  g.font = `600 ${24 * u}px ${sans}`; if (text.by) g.fillText(text.by, 56 * u, 130 * u, w - 112 * u);
  g.font = `500 ${68 * u}px ${serif}`; g.fillText(text.caption(t), 56 * u, h - 112 * u, w - 112 * u);
  g.font = `500 ${20 * u}px ${sans}`; g.fillText(text.note, 56 * u, h - 36 * u, w - 112 * u);
  g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(56 * u, h - 82 * u, 420 * u, 7 * u); g.fillStyle = '#F2862E'; g.fillRect(56 * u, h - 82 * u, 420 * u * progress, 7 * u);
}

/** Returns the finished file, or null if the person cancelled. */
export async function makeFilm(view: HouseView, canvas: HTMLCanvasElement, size: readonly [number, number], text: FilmText, onProgress: (k: number) => void, signal: AbortSignal): Promise<Blob | null> {
  const [w, h] = size; const page = document.createElement('canvas'); page.width = w; page.height = h;
  const g = page.getContext('2d')!; const target = new BufferTarget();
  const out = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target });
  const source = new CanvasSource(page, { codec: 'avc', bitrate: QUALITY_HIGH });
  out.addVideoTrack(source, { frameRate: FPS });
  await document.fonts?.ready;
  view.beginFilm(w, h, !!text.walk);
  try {
    await out.start();
    const times = filmTimes(text.walk || view.length);
    for (let i = 0; i < times.length; i++) {
      if (signal.aborted) { await out.cancel(); return null; }
      view.renderAt(times[i]); g.drawImage(canvas, 0, 0, w, h); write(g, w, h, times[i], (i + 1) / times.length, text);
      await source.add(times[i], 1 / FPS);
      // Lets the progress bar and the cancel button answer.
      if (i % 5 === 0) { onProgress((i + 1) / times.length); await new Promise((f) => setTimeout(f, 0)); }
    }
    await out.finalize();
    return new Blob([target.buffer!], { type: 'video/mp4' });
  } finally { view.endFilm(); }
}

// Loaded by the model page only when someone saves a video.
(window as unknown as { studwiseFilm: object }).studwiseFilm = { filmSize, makeFilm };
