// Runs receipts-in WITHOUT a webhook signing secret (only the Resend API key), against stand-ins for Supabase, Resend
// and Claude: every call must be confirmed by fetching the mail from Resend, and routing must follow Resend's record.
// Not deployed (nothing imports it). Run:  deno run -A supabase/functions/receipts-in/check-confirm.ts
const OWNER = '00000000-0000-4000-8000-00000000000a';
Deno.env.set('SUPABASE_URL', 'https://sb.test'); Deno.env.set('SUPABASE_SERVICE_ROLE_KEY', 'service');
Deno.env.set('RESEND_WEBHOOK_SECRET', 're_not_a_signing_secret'); Deno.env.set('RESEND_API_KEY', 're_x'); Deno.env.set('ANTHROPIC_API_KEY', 'sk-x');

const ADDR = 'r-ab12cd34ef56@in.studwise.ai';
const HD = { vendor: 'The Home Depot', date: '2026-11-20', tax: 8.2, total: 88.2, kind: 'materials', po: 'PO# 11752', receiptNo: '1', refund: false, lines: [{ name: 'Thinset 50 lb', qty: 2, unit: 'bag', total: 80 }] };
// What Resend really received.
const RESEND_HAS: Record<string, Record<string, unknown>> = {
  'em_real_0001': { object: 'email', id: 'em_real_0001', to: [ADDR], from: 'HomeDepot@order.homedepot.com', cc: [], bcc: [], received_for: [ADDR], subject: 'Your receipt', text: 'Thinset 50 lb $80.00 PO 11752', html: null, attachments: [] },
  'em_real_0002': { object: 'email', id: 'em_real_0002', to: ['someone@else.com'], from: 'x@y.com', cc: [], bcc: [], received_for: ['someone@else.com'], subject: 'Hi', text: 'hello', html: null, attachments: [] },
};
let saved: Record<string, unknown>[] = []; const calls: string[] = []; const seen = new Set<string>();
// Resend allows about 2 requests a second: a second request inside 600 ms is told to wait (429).
let lastResend = 0; let strict = false;
const J = (b: unknown, status = 200, headers: Record<string, string> = {}) => new Response(status === 204 ? null : JSON.stringify(b), { status, headers: { 'content-type': 'application/json', ...headers } });
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const req = new Request(input as any, init); const u = new URL(req.url); const obj = (req.headers.get('accept') || '').includes('vnd.pgrst.object');
  calls.push(`${req.method} ${u.host}${u.pathname}`);
  if (u.host === 'sb.test') {
    if (u.pathname === '/rest/v1/app_settings') return J(obj ? { receipts_mail_on: true } : [{ receipts_mail_on: true }]);
    if (u.pathname === '/rest/v1/receipt_addresses') { const hit = u.searchParams.get('token') === 'eq.ab12cd34ef56'; return hit ? J(obj ? { owner: OWNER } : [{ owner: OWNER }]) : obj ? J({ code: 'PGRST116', message: 'no rows' }, 406) : J([]); }
    if (u.pathname === '/rest/v1/rpc/plan_for') return J('beta');
    if (u.pathname === '/rest/v1/receipt_mail_seen' && req.method === 'POST') { const b = await req.json(); if (seen.has(b.mail_id)) return J({ code: '23505' }, 409); seen.add(b.mail_id); return J(null, 201); }
    if (u.pathname === '/rest/v1/receipt_mail_seen') return new Response(null, { status: 200, headers: { 'content-range': '0-0/1' } });
    if (u.pathname === '/rest/v1/receipt_mail' && req.method === 'POST') { const b = await req.json(); saved.push(...(Array.isArray(b) ? b : [b])); return J(null, 201); }
  }
  if (u.host === 'api.resend.com') {
    if (req.headers.get('authorization') !== 'Bearer re_x') return J({ message: 'bad key' }, 401);
    const now = Date.now(); const tooSoon = strict && now - lastResend < 600; lastResend = now;
    if (tooSoon) return J({ name: 'rate_limit_exceeded', message: 'Too many requests' }, 429, { 'retry-after': '1' });
    const id = u.pathname.split('/')[3] ?? '';
    if (u.pathname.endsWith('/attachments')) return J({ object: 'list', data: [] });
    return RESEND_HAS[id] ? J(RESEND_HAS[id]) : J({ statusCode: 404, message: 'Email not found', name: 'not_found' }, 404);
  }
  if (u.host === 'api.anthropic.com') return J({ content: [{ type: 'text', text: '```json\n' + JSON.stringify(HD) + '\n```' }] });
  return J({ error: 'unexpected ' + req.url }, 500);
}) as typeof fetch;

let handler!: (r: Request) => Promise<Response>;
(Deno as any).serve = (h: any) => { handler = h; return {} as any; };
await import('./index.ts');

async function deliver(id: string, data: Record<string, unknown> = {}) {
  saved = []; calls.length = 0;
  const body = JSON.stringify({ type: 'email.received', data: { email_id: id, to: [ADDR], from: 'x@y.com', subject: 'call', ...data } });
  return (await handler(new Request('https://fn.test/receipts-in', { method: 'POST', body }))).status;
}
let fails = 0; const ok = (name: string, cond: boolean, extra?: unknown) => { console.log(cond ? 'PASS' : 'FAIL', name, cond ? '' : JSON.stringify(extra)); if (!cond) fails++; };

let st = await deliver('em_fake_9999');
ok('a call for a mail Resend never received is refused, nothing read or saved', st === 400 && saved.length === 0 && !calls.some((c) => c.includes('anthropic') || c.includes('sb.test')), { st, calls });

st = await deliver('../../emails');
ok('an id that is not an id is refused without asking Resend', st === 400 && calls.length === 0, { st, calls });

st = await deliver('em_real_0002', { to: [ADDR] });
ok('a real mail is routed by who Resend says it was for, not by what the call claims', st === 200 && saved.length === 0, { st, saved });

st = await deliver('em_real_0001', { to: ['attacker@evil.test'], subject: 'forged subject' });
ok('a real receipt mail is read and saved once, with Resend\'s own subject', st === 200 && saved.length === 1 && saved[0].owner === OWNER && saved[0].subject === 'Your receipt' && (saved[0].read as any).total === 88.2, { st, saved });

seen.clear(); strict = true; lastResend = 0;
st = await deliver('em_real_0001');
ok('when Resend says slow down, the mail is still read (fetched once, then waits and retries)', st === 200 && saved.length === 1 && (saved[0].read as any)?.total === 88.2, { st, saved, calls });
strict = false;

st = await deliver('em_real_0001');
ok('the same mail delivered again saves nothing', st === 200 && saved.length === 0, { st, saved });

console.log(fails ? `${fails} FAILED` : 'ALL PASS');
if (fails) Deno.exit(1);
