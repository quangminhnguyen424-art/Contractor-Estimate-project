// The words and timing of the video. No encoder here, so the model page stays light (filmMake.ts has it).
export const FPS = 30;
export interface Step { id: string; at: number; for: number; level?: number }

export function filmTimes(length: number, fps = FPS): number[] {
  return Array.from({ length: Math.max(1, Math.round(length * fps)) }, (_v, i) => i / fps);
}
export function captionAt(steps: Step[], t: number) {
  const s = [...steps].reverse().find((x) => t >= x.at) ?? steps[0];
  return { id: s.id, level: s.level, many: steps.filter((x) => x.id === s.id).length > 1, done: t > s.at + s.for && s === steps[steps.length - 1] };
}
export const fileName = (name: string) => `${name.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() || 'house'}.mp4`;

