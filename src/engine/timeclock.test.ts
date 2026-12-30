import { describe, expect, it } from 'vitest';

import { distanceMeters, farFromJob, hoursCsv, shiftMap, totalsByWorker, workedMs, type Shift } from './timeclock';

const H = 3_600_000;
const at = (h: number) => new Date(Date.UTC(2026, 11, 30, h)).toISOString();
const shift = (o: Partial<Shift> = {}): Shift => ({ id: 's', worker: 'w', worker_name: 'An', job_id: 'j', job_name: 'Smith remodel', job_address: '1 Main St', started_at: at(8), ended_at: at(16), break_seconds: 1800, break_started_at: null, start_lat: 47.6, start_lng: -122.3, start_acc: 10, end_lat: null, end_lng: null, end_acc: null, job_lat: 47.6, job_lng: -122.3, ...o });

describe('time clock hours', () => {
  it('counts time on the job without the breaks', () => expect(workedMs(shift())).toBe(7.5 * H));
  it('counts an open shift up to now, and a break still running is not work', () => {
    expect(workedMs(shift({ ended_at: null, break_seconds: 0 }), Date.parse(at(10)))).toBe(2 * H);
    expect(workedMs(shift({ ended_at: null, break_seconds: 0, break_started_at: at(9) }), Date.parse(at(10)))).toBe(H);
  });
  it('adds up each person', () => {
    expect(totalsByWorker([shift(), shift({ id: 't' }), shift({ worker: 'x', worker_name: 'Binh', break_seconds: 0 })])).toEqual([
      { worker: 'w', name: 'An', ms: 15 * H, shifts: 2 }, { worker: 'x', name: 'Binh', ms: 8 * H, shifts: 1 }]);
  });
});

describe('where someone clocked in', () => {
  it('measures the distance', () => expect(distanceMeters(47.6, -122.3, 47.609, -122.3)).toBeCloseTo(1000, -2));
  it('flags only a clock-in clearly away from the job', () => {
    expect(farFromJob(shift())).toBe(false);
    expect(farFromJob(shift({ start_lat: 47.62 }))).toBe(true);
    // A vague phone position is given the benefit of the doubt.
    expect(farFromJob(shift({ start_lat: 47.604, start_acc: 500 }))).toBe(false);
  });
  it('cannot tell when either place is unknown', () => {
    expect(farFromJob(shift({ job_lat: null }))).toBeNull();
    expect(farFromJob(shift({ start_lat: null }))).toBeNull();
  });
});

describe('the file for payroll', () => {
  it('has one row a shift and cannot be read as a formula by a spreadsheet', () => {
    const rows = hoursCsv([shift({ worker_name: '=HYPERLINK("x")', job_name: 'A, B' })]).split('\n');
    expect(rows[0]).toBe('Name,Job,Clock in,Clock out,Break minutes,Hours,Clock-in map,Clock-out map');
    expect(rows[1]).toContain(`"'=HYPERLINK(""x"")","A, B",`);
    expect(rows[1]).toContain(',30,7.50,https://maps.google.com/?q=47.6,-122.3,'.replace('https://maps.google.com/?q=47.6,-122.3', '"https://maps.google.com/?q=47.6,-122.3"'));
  });
});

describe('the map of a shift', () => {
  it('shows where they clocked in and where they clocked out', () => expect(shiftMap(shift({ end_lat: 47.61, end_lng: -122.31 }))).toBe('https://www.google.com/maps/dir/47.6,-122.3/47.61,-122.31'));
  it('shows the one place it has', () => {
    expect(shiftMap(shift())).toBe('https://maps.google.com/?q=47.6,-122.3');
    expect(shiftMap(shift({ start_lat: null, end_lat: 47.61, end_lng: -122.31 }))).toBe('https://maps.google.com/?q=47.61,-122.31');
    expect(shiftMap(shift({ start_lat: null }))).toBe('');
  });
});
