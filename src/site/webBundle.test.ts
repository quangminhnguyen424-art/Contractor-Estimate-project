// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

// A phone on a job site with one bar of signal loads these scripts before the first screen. The test reads the
// built web app (docs/app, rebuilt with scripts/build-web-hosted.mjs) and fails when they grow past the limit.
const APP = path.resolve(__dirname, '../../docs/app');
const LIMIT_BYTES = 800_000; // gzip -9, all scripts index.html loads; set a little above the size after backlog 12

function firstScripts(): string[] {
  const html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');
  return [...html.matchAll(/<script[^>]*\ssrc="\/app\/([^"]+)"/g)].map((m) => m[1]);
}
const gz = (file: string) => gzipSync(fs.readFileSync(path.join(APP, file)), { level: 9 }).length;

describe('web app scripts loaded before the first screen', () => {
  it('finds the scripts the page loads', () => {
    const files = firstScripts();
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(fs.existsSync(path.join(APP, f)), f).toBe(true);
  });
  it('stay under the size limit (compressed)', () => {
    const total = firstScripts().reduce((n, f) => n + gz(f), 0);
    expect(total).toBeLessThanOrEqual(LIMIT_BYTES);
  });
  it('do not carry the Vietnamese or Spanish word lists', () => {
    // These load only when the user picks that language.
    const code = firstScripts().map((f) => fs.readFileSync(path.join(APP, f), 'utf8')).join('\n');
    expect(code.includes('"CB AFCI / hai ch')).toBe(false); // a Vietnamese word list entry (backslash-escaped in the build)
  });
});
