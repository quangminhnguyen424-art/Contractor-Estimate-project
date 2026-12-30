// Builds the 3D model page (studwise.ai/model.html) from viewer/, and the plan reader the contractor's screen loads.
// Both are plain files next to the other public pages, so three.js and pdf.js never reach the phone apps or slow the web app's start.
// Usage: node scripts/build-model-page.mjs          (writes docs/ and public/)
//        node scripts/build-model-page.mjs --check  (fails if they are out of date)
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const common = { absWorkingDir: root, bundle: true, minify: true, format: 'iife', target: 'es2022', write: false, metafile: true, legalComments: 'none', logLevel: 'warning', charset: 'utf8' };
const out = { 'model.html': fs.readFileSync(path.join(root, 'viewer/page.html')) };
const js = async (name, entry, credit) => { const r = await build({ ...common, entryPoints: [entry] }); out[name] = Buffer.concat([Buffer.from(`/* ${credit} */\n`), Buffer.from(r.outputFiles[0].contents)]); };
await js('model.js', 'viewer/page.ts', 'Studwise 3D model. Includes three.js (MIT, threejs.org).');
await js('ar.js', 'viewer/arMake.ts', 'Studwise AR export.');
await js('film.js', 'viewer/filmMake.ts', 'Studwise video export. Includes Mediabunny (MPL-2.0, github.com/Vanilagy/mediabunny).');
await js('plan-pdf.js', 'viewer/planPdf.ts', 'Studwise plan reader. Includes PDF.js (Apache-2.0, mozilla.github.io/pdf.js).');
await js('plan-pdf-worker.js', 'viewer/planPdfWorker.ts', 'PDF.js worker (Apache-2.0, mozilla.github.io/pdf.js).');
const v = createHash('sha256').update(out['model.js']).digest('hex').slice(0, 10);
out['model.html'] = Buffer.from(out['model.html'].toString().replace('src="/model.js"', `src="/model.js?v=${v}"`));

let stale = false;
for (const dir of ['docs', 'public']) for (const [name, data] of Object.entries(out)) {
  const file = path.join(root, dir, name);
  if (process.argv.includes('--check')) { if (!fs.existsSync(file) || !fs.readFileSync(file).equals(data)) { console.error(`${dir}/${name} is out of date`); stale = true; } } else fs.writeFileSync(file, data);
}
if (stale) { console.error('Run: node scripts/build-model-page.mjs'); process.exit(1); }
console.log(Object.entries(out).map(([n, d]) => `${n} ${Math.round(d.length / 1024)} KB`).join(', '));
