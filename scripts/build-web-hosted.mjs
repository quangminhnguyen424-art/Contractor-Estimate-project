// Builds the web app for testers into docs/app/, served at <site>/app/ next to the public pages.
// Any address inside the app (an estimate, a job) can be opened or reloaded: GitHub Pages and
// Cloudflare Pages serve docs/404.html for unknown paths, and that page is the app itself.
// Usage: node scripts/build-web-hosted.mjs [/app]
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const base = process.argv[2] ?? '/app';
const out = 'docs/app';
fs.rmSync(out, { recursive: true, force: true });
execSync(`npx expo export --platform web --output-dir ${out}`, {
  stdio: 'inherit',
  env: { ...process.env, WEB_BASE: base, CI: '1' },
});
// The public pages (help, privacy, signing...) already live one folder up; copies here would hide app
// screens with the same name, such as /app/help.
for (const f of fs.readdirSync('docs')) {
  if (f !== 'index.html' && /\.(html|js)$/.test(f) && fs.existsSync(`${out}/${f}`)) fs.rmSync(`${out}/${f}`);
}
for (const f of ['_redirects', '_headers', 'metadata.json']) fs.rmSync(`${out}/${f}`, { force: true });
// The 404 page must not be indexed, and it carries the home page description so a search result never shows nothing.
const home = fs.readFileSync('docs/index.html', 'utf8');
const desc = /<meta name="description" content="([^"]*)">/.exec(home)?.[1];
if (!desc) throw new Error('docs/index.html has no description');
const seo = `    <meta name="robots" content="noindex" />\n    <meta name="description" content="${desc}">\n`;
const page = fs.readFileSync(`${out}/index.html`, 'utf8').replace(/(    <meta name="viewport"[^\n]*\n)/, (m) => m + seo);
fs.writeFileSync('docs/404.html', page);
console.log(`web app in ${out}, served at ${base}/`);
