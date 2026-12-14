// Builds the public Help Center page (docs/help.html, served by GitHub Pages) from the same how-to topics the app uses.
import { build } from 'esbuild';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { foot, head, nav, SCRIPTS, splitTitle } from './site-parts.mjs';

// Contact details from src/engine/company.ts, and which features are switched on (src/engine/features.ts).
const dir = mkdtempSync(path.join(tmpdir(), 'help-'));
await build({ entryPoints: ['src/engine/company.ts'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(dir, 'c.mjs'), logLevel: 'silent' });
await build({ entryPoints: ['src/engine/help.ts'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(dir, 'h.mjs'), logLevel: 'silent', loader: { '.json': 'json' } });
const { COMPANY } = await import(pathToFileURL(path.join(dir, 'c.mjs')).href);
const { ACTIVE_HELP_TOPICS: topics } = await import(pathToFileURL(path.join(dir, 'h.mjs')).href);
rmSync(dir, { recursive: true, force: true });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const faq = topics.map((t) => `<details id="${t.id}" class="reveal"><summary>${esc(t.title)} <span class="vi">${esc(t.vi)}</span></summary><div class="answer"><p>${esc(t.answer)}</p></div></details>`).join('\n');
const phone = COMPANY.phone ? ` or call <a href="tel:${COMPANY.phone.replace(/[^\d+]/g, '')}">${COMPANY.phone}</a>` : '';
const search = '<label class="search rise"><span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Search help</span>'
  + '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6.5" stroke="currentColor" stroke-width="1.6"/><path d="M14 14l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  + '<input id="q" type="search" placeholder="Search: password, roof, sign, photos…" autocomplete="off"></label>';
const script = `<script>
(function(){
  var q=document.getElementById('q'), none=document.getElementById('none');
  q.addEventListener('input',function(){
    var t=q.value.toLowerCase().trim(), shown=0;
    document.querySelectorAll('.faq details').forEach(function(d){var ok=!t||d.textContent.toLowerCase().indexOf(t)>-1;d.style.display=ok?'':'none';if(ok){shown++;d.style.opacity=1;d.style.transform='none';}});
    none.style.display=shown?'none':'block';
  });
  if(location.hash){var d=document.querySelector(location.hash);if(d&&d.tagName==='DETAILS')d.open=true;}
})();
</script>
`;
const html = head('Help center · Studwise AI', 'How-to guides for contractors using Studwise AI.', '', '/help.html') + nav('help') + `<main id="main">
<section class="page-head"><div class="wrap">
  <div class="eyebrow rise">Help center</div>
  <h1>${splitTitle('How can we|help?')}</h1>
  <p class="lede rise">Short guides for every part of the app. In the app, tap the ? on Home to ask Studwise AI.</p>
  ${search}
</div></section>
<div class="page"><div class="wrap"><div class="faq">
${faq}
<p class="none" id="none">Nothing matches that. Try another word, or email <a href="mailto:${COMPANY.support}">${COMPANY.support}</a>.</p></div><article class="card dark on-ink reveal" style="margin-top:56px;max-width:920px"><h2>Still need help?</h2><p>Email <a href="mailto:${COMPANY.support}">${COMPANY.support}</a>${phone}, or use <b>Report a problem</b> in the app (Me → Help and support). We reply within one business day.</p>
<p><small>${COMPANY.brand} is a trade name of ${COMPANY.legalName}, ${COMPANY.city}. <a href="./support.html">Contact</a> · <a href="./privacy.html">Privacy</a> · <a href="./terms.html">Terms</a></small></p></article></div></div>
</main>
` + foot(COMPANY) + SCRIPTS + script + `</body>
</html>
`;
writeFileSync(new URL('../docs/help.html', import.meta.url), html);
writeFileSync(new URL('../public/help.html', import.meta.url), html);
console.log(`docs/help.html: ${topics.length} topics`);
