// The time clock's arithmetic: hours worked, how far a clock-in was from the job, and the file for payroll.
export interface Shift {
  id: string; worker: string; worker_name: string; job_id: string; job_name: string; job_address: string;
  started_at: string; ended_at: string | null; break_seconds: number; break_started_at: string | null;
  start_lat: number | null; start_lng: number | null; start_acc: number | null;
  end_lat: number | null; end_lng: number | null; end_acc: number | null;
  job_lat: number | null; job_lng: number | null;
}
/** A clock-in this far from the job, after allowing for how sure the phone was, is worth a look. About 1,000 ft. */
export const FAR_METERS = 300;

export function workedMs(s: Shift, now = Date.now()): number {
  const end = s.ended_at ? Date.parse(s.ended_at) : now;
  const resting = s.break_started_at && !s.ended_at ? Math.max(0, now - Date.parse(s.break_started_at)) : 0;
  return Math.max(0, end - Date.parse(s.started_at) - s.break_seconds * 1000 - resting);
}
export const hours = (ms: number) => (ms / 3_600_000).toFixed(2);
export function totalsByWorker(shifts: Shift[], now = Date.now()) {
  const by = new Map<string, { worker: string; name: string; ms: number; shifts: number }>();
  for (const s of shifts) {
    const t = by.get(s.worker) ?? { worker: s.worker, name: s.worker_name, ms: 0, shifts: 0 };
    t.ms += workedMs(s, now); t.shifts += 1; by.set(s.worker, t);
  }
  return [...by.values()].sort((a, b) => a.name.localeCompare(b.name));
}
export function distanceMeters(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const r = Math.PI / 180;
  const h = Math.sin(((bLat - aLat) * r) / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(((bLng - aLng) * r) / 2) ** 2;
  return 12_742_000 * Math.asin(Math.sqrt(h));
}
/** null when either place is unknown. */
export function farFromJob(s: Shift): boolean | null {
  if (s.start_lat == null || s.start_lng == null || s.job_lat == null || s.job_lng == null) return null;
  return distanceMeters(s.start_lat, s.start_lng, s.job_lat, s.job_lng) - (s.start_acc ?? 0) > FAR_METERS;
}
export const mapLink = (lat: number | null, lng: number | null) => (lat == null || lng == null ? '' : `https://maps.google.com/?q=${lat},${lng}`);
/** One link showing both ends of a shift, or the one end it has. */
export function shiftMap(s: Shift): string {
  const a = mapLink(s.start_lat, s.start_lng); const b = mapLink(s.end_lat, s.end_lng);
  return a && b ? `https://www.google.com/maps/dir/${s.start_lat},${s.start_lng}/${s.end_lat},${s.end_lng}` : a || b;
}
/** Quoted when it needs to be; text a spreadsheet would run as a formula gets a leading apostrophe. */
const cell = (v: string) => { const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v; return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe; };
export function hoursCsv(shifts: Shift[], now = Date.now()): string {
  const head = 'Name,Job,Clock in,Clock out,Break minutes,Hours,Clock-in map,Clock-out map';
  const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString('en-US').replace(',', '') : '');
  return [head, ...shifts.map((s) => [cell(s.worker_name), cell(s.job_name), when(s.started_at), when(s.ended_at), String(Math.round(s.break_seconds / 60)), hours(workedMs(s, now)), cell(mapLink(s.start_lat, s.start_lng)), cell(mapLink(s.end_lat, s.end_lng))].join(','))].join('\n');
}
