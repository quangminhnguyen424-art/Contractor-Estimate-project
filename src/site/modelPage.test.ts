// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

// studwise.ai/model.html: the client's 3D link and the frame inside the contractor's screen. Built from viewer/.
const root = join(__dirname, '..', '..'); const read = (f: string) => readFileSync(join(root, f), 'utf8');

describe('the 3D model page', () => {
  it('is built from the current sources (node scripts/build-model-page.mjs)', () => { expect(() => execFileSync('node', ['scripts/build-model-page.mjs', '--check'], { cwd: root, stdio: 'pipe' })).not.toThrow(); }, 60_000);
  it('is not indexed and does not hand its link to other sites', () => { const h = read('docs/model.html'); expect(h).toContain('<meta name="robots" content="noindex">'); expect(h).toContain('<meta name="referrer" content="no-referrer">'); expect(read('docs/sitemap.xml')).not.toContain('model.html'); });
  it('stays light enough for a phone (compressed)', () => expect(gzipSync(readFileSync(join(root, 'docs/model.js')), { level: 9 }).length).toBeLessThan(260_000));
  it('keeps three.js and pdf.js out of the phone apps: nothing in src/ imports them', () => {
    const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'src'], { cwd: root, encoding: 'utf8' }).split('\n').filter((f) => /\.tsx?$/.test(f) && existsSync(join(root, f)));
    expect(files.length).toBeGreaterThan(100);
    for (const f of files) expect(/from '(three|pdfjs-dist|(\.\.\/)+viewer)/.test(read(f)), f).toBe(false);
  });
  it('is on the web app only: no file the phone apps load reaches it', () => {
    const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'src'], { cwd: root, encoding: 'utf8' }).split('\n').filter((f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f) && existsSync(join(root, f)));
    const own = /^src\/(engine\/house\/|cloud\/house\.ts|ui\/web\/(House|plan)|app\/model3d\.web\.tsx|app\/scan\.tsx)/; // scan.tsx only turns a scan into plain data: no viewer, no PDF reader
    for (const f of files) if (!own.test(f)) expect(/from '[^']*(engine\/house|cloud\/house|web\/House|\.\/house\/)/.test(read(f)), f).toBe(false);
    expect(read('src/app/model3d.tsx')).toContain('<Redirect href="/" />');
  });
  it('is switched off until the owner turns it on', () => { expect(read('src/engine/features.ts')).toContain("house3d: process.env.EXPO_PUBLIC_HOUSE3D === '1' || tryingNow()"); expect(read('src/engine/features.ts')).toMatch(/houseRenders: false/); expect(read('supabase/functions/_shared/houseHandler.ts')).toContain("d.env('HOUSE_3D_ON') !== '1' && (await d.rpc('house_tester'"); });
  it('a client link does not open inside another site’s frame', () => expect(read('viewer/page.ts')).toContain('window.top !== window.self'));
});
