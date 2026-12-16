// Shared pieces of the studwise.ai pages in the green design: header, phone menu, footer and scripts.
// The pages themselves link docs/assets/ledger.css and docs/assets/ledger.js.

export const LOGO = '<svg viewBox="0 0 1024 1024" aria-hidden="true"><rect width="1024" height="1024" rx="225" fill="#0F2B24"/>'
  + '<g fill="#fff"><rect x="212" y="236" width="600" height="72" rx="22"/><rect x="212" y="716" width="600" height="72" rx="22"/>'
  + '<rect x="236" y="296" width="72" height="432" rx="14"/><rect x="716" y="296" width="72" height="432" rx="14"/></g>'
  + '<polyline points="372,524 472,620 650,384" fill="none" stroke="#F2862E" stroke-width="76" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300&family=Manrope:wght@400..700&display=swap" rel="stylesheet">`;

const SHARE_IMAGE = 'https://studwise.ai/assets/img/share.png';
const SHARE_ALT = 'Studwise AI: price the job, send the quote. Two phone screens show an estimate and the money on a job.';

// path: the page's address on studwise.ai ('/help.html'); it becomes the canonical link.
export function head(title, desc, extra = '', path = '') {
  // The link preview (Open Graph): what a pasted studwise.ai link shows in Messages, Facebook or a group chat.
  const canonical = path ? `<link rel="canonical" href="https://studwise.ai${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Studwise AI">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="https://studwise.ai${path}">
<meta property="og:image" content="${SHARE_IMAGE}">
<meta property="og:image:width" content="1024">
<meta property="og:image:height" content="500">
<meta property="og:image:alt" content="${SHARE_ALT}">
<meta name="twitter:card" content="summary_large_image">
` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
${canonical}<meta name="theme-color" content="#0F2B24">
<link rel="icon" href="/assets/img/icon.png">
${FONTS}
<link rel="stylesheet" href="/assets/ledger.css">
${extra}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
`;
}

const NAV = [['/#how', 'How it works', 'how'], ['/#plans', 'Plans', 'plans'], ['/help.html', 'Help', 'help'], ['/support.html', 'Contact', 'contact']];

export function nav(active = '') {
  const links = NAV.map(([h, t, k]) => `<a href="${h}"${k === active ? ' aria-current=page' : ''}>${t}</a>`).join('');
  return `<header class="nav" id="nav">
  <div class="wrap">
    <a class="brand" href="/">${LOGO}Studwise</a>
    <nav class="nav-links" aria-label="Main">${links}</nav>
    <a class="btn btn-solid" href="/app/">Open Studwise</a>
    <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
  </div>
</header>
<div class="menu" id="menu" aria-hidden="true">
  <a href="/">Home</a><a href="/#how">How it works</a><a href="/#plans">Plans</a><a href="/help.html">Help</a><a href="/support.html">Contact</a>
  <a class="btn" href="/app/">Open Studwise</a>
  <small>Studwise AI is a trade name of YM LLC, Federal Way, Washington.</small>
</div>
`;
}

export function foot(company, cta = true) {
  const block = cta ? `  <div class="wrap foot-cta">
    <h2 class="reveal">Price the job before you leave the driveway.</h2>
    <p class="lede reveal">Set up your prices once. Your next estimate takes minutes.</p>
    <div class="actions reveal"><a class="btn btn-solid" href="/app/?start=trial">Start 14-day free trial</a><a class="btn btn-line" href="/support.html">Talk to us</a></div>
  </div>
` : '';
  return `<footer class="foot on-ink" data-bg="dark">
${block}  <div class="wrap">
    <div class="foot-grid">
      <div><a class="brand" href="/" style="margin-bottom:16px">${LOGO}Studwise</a><p>Estimates with your own prices, signed from a link, and every job's money in one place. For remodelers and small general contractors.</p></div>
      <div><h3>Product</h3><ul><li><a href="/#how">How it works</a></li><li><a href="/#screens">The app</a></li><li><a href="/#plans">Plans</a></li><li><a href="/app/">Open Studwise</a></li></ul></div>
      <div><h3>Company</h3><ul><li><a href="/help.html">Help center</a></li><li><a href="/support.html">Contact</a></li><li><a href="/privacy.html">Privacy</a></li><li><a href="/terms.html">Terms</a></li><li><a href="/delete-account.html">Delete account</a></li></ul></div>
    </div>
    <div class="wordmark" aria-hidden="true">Studwise</div>
    <div class="foot-base"><span>${company.brand} is a trade name of ${company.legalName}, ${company.city}.</span><span>Got a quote link from a contractor? Open that link to review and sign.</span></div>
  </div>
</footer>
`;
}

export const SCRIPTS = `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="/assets/ledger.js"></script>
`;

/** A big title, one masked line per "|"-separated part, so the lines can rise in. */
export const splitTitle = (text) => text.split('|').map((p) => `<span class="split-line"><span>${p}</span></span>`).join('');
