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
});
