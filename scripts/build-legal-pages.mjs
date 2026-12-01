// Builds the public legal and contact pages from the same text the app uses:
//   docs/privacy.html, docs/terms.html, docs/support.html, docs/delete-account.html (and copies in public/)
// Contact details come from src/engine/company.ts, the Terms from src/engine/legal.ts, the policy from src/engine/privacy.ts.
// Usage: node scripts/build-legal-pages.mjs
import { build } from 'esbuild';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = mkdtempSync(path.join(tmpdir(), 'legal-'));
const out = path.join(dir, 'legal.mjs');
await build({
  stdin: { contents: "export * from './src/engine/company'; export * from './src/engine/legal'; export * from './src/engine/privacy';", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'silent',
});
const L = await import(pathToFileURL(out).href);
rmSync(dir, { recursive: true, force: true });
const { COMPANY, TERMS, TERMS_VERSION, PRIVACY_POLICY, PRIVACY_VERSION } = L;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Email addresses and the site become links.
const linkify = (s) => esc(s)
  .replace(/[\w.+-]+@[\w-]+\.[\w.-]+\w/g, (m) => `<a href="mailto:${m}">${m}</a>`);

// The pages use the green site design (docs/assets/ledger.css), written once by hand. This script keeps only the
// legal text in step: for Privacy and Terms it replaces the numbered sections and the date line inside the page that is
// there, and leaves the design, header and footer alone. Contact and Delete account are kept by hand.
import { readFileSync } from 'node:fs';
function page({ file, body }) {
  if (!['privacy.html', 'terms.html'].includes(file)) return null;
  const src = path.join('docs', file);
  let html = readFileSync(src, 'utf8');
  const open = '<div class="prose">\n', close = '\n</div></div></div></div>';
  const a = html.indexOf(open), b = html.indexOf(close, a);
  if (a < 0 || b < 0) throw new Error(`${src}: could not find where the policy text goes`);
  html = html.slice(0, a + open.length) + body.html + html.slice(b);
  html = html.replace(/<p class="meta rise">[^<]*<\/p>/, `<p class="meta rise">${body.meta}</p>`);
  for (const d of ['docs', 'public']) writeFileSync(path.join(d, file), html);
  return file;
}

const sections = (list) => list.map((s) => `<section><h2>${esc(s.title)}</h2>${(Array.isArray(s.body) ? s.body : [s.body]).map((p) => `<p>${linkify(p)}</p>`).join('')}</section>`).join('\n');
const phoneLink = COMPANY.phone ? `<a href="tel:${COMPANY.phone.replace(/[^\d+]/g, '')}">${esc(COMPANY.phone)}</a>` : '';

const made = [
  page({
    file: 'privacy.html', title: 'Privacy Policy',
    description: `How ${COMPANY.brand} collects, uses and protects information.`,
    vi: `Tóm tắt: Chúng tôi chỉ dùng thông tin bạn nhập để chạy app cho bạn. Không bán dữ liệu, không quảng cáo. Khi bật AI, nội dung cần thiết được gửi tới Anthropic và không được dùng để huấn luyện AI. Bạn có thể xuất dữ liệu hoặc xóa tài khoản bất cứ lúc nào. Liên hệ: ${linkify(COMPANY.privacy)}. Bản tiếng Anh dưới đây là bản chính thức.`,
    body: { meta: `Effective ${PRIVACY_VERSION}`, html: sections(PRIVACY_POLICY) },
  }),
  page({
    file: 'terms.html', title: 'Terms of Use',
    description: `The terms for using ${COMPANY.brand}.`,
    vi: `Tóm tắt: App dành cho nhà thầu từ 18 tuổi. AI có thể sai: bạn phải kiểm tra mọi báo giá, tài liệu trước khi dùng. Bạn chịu trách nhiệm về license, permit, hợp đồng và thuế của mình. Dữ liệu là của bạn. Phần hướng dẫn permit và kiểm tra ADU chỉ giúp tra cứu, không phải quyết định: hãy xác nhận với cơ quan cấp phép. Bản tiếng Anh dưới đây là bản chính thức.`,
    body: { meta: `Version ${TERMS_VERSION}`, html: sections(TERMS) },
  }),
  page({
    file: 'support.html', title: 'Contact and support',
    description: `How to reach ${COMPANY.brand} support.`,
    vi: `Cần giúp đỡ? Gửi email tới ${linkify(COMPANY.support)}${phoneLink ? ` hoặc gọi ${phoneLink}` : ''}. Chúng tôi trả lời trong 1 ngày làm việc. Trong app: Tôi → Trợ giúp → Báo lỗi.`,
    body: {
      html: `
<section><h2>Contractors using the app</h2>
<p>Email <a href="mailto:${COMPANY.support}?subject=${encodeURIComponent(`${COMPANY.brand} help`)}">${esc(COMPANY.support)}</a>${phoneLink ? ` or call ${phoneLink} (Monday to Friday, 9 am to 5 pm Pacific)` : ''}. We answer within one business day.</p>
<p>In the app: Me → Help and support → Report a problem sends us the details we need, with a screenshot if you add one.</p>
<div class="big"><a href="mailto:${COMPANY.support}?subject=${encodeURIComponent(`${COMPANY.brand} help`)}">Email support</a><a class="alt" href="./help.html">Help center</a></div></section>
<section><h2>Clients and homeowners</h2>
<p>If a contractor sent you a quote, a signing link or a report, contact that contractor about your project: their phone and email are on the page they sent. For questions about how ${esc(COMPANY.brand)} handles your information, write to ${linkify(COMPANY.privacy)}.</p></section>
<section><h2>Billing</h2><p>${linkify(COMPANY.billing)}. Subscriptions bought through the App Store or Google Play are managed and refunded by Apple or Google in your phone’s settings.</p></section>
<section><h2>Privacy and legal</h2><p>Privacy requests: ${linkify(COMPANY.privacy)}. Legal notices: ${linkify(COMPANY.legal)}${COMPANY.mail ? `, or by mail to ${esc(COMPANY.legalName)}, ${esc(COMPANY.mail)}` : ''}.</p></section>
<section><h2>Company</h2><p>${esc(COMPANY.brand)} is made by ${esc(COMPANY.legalName)}, a ${esc(COMPANY.state)} limited liability company, ${esc(COMPANY.city)}.</p></section>`,
    },
  }),
  page({
    file: 'delete-account.html', title: 'Delete your account',
    description: `How to delete a ${COMPANY.brand} account and what is deleted.`,
    vi: `Xóa tài khoản trong app: Tôi → tài khoản (email của bạn ở trên cùng) → Xóa tài khoản. Không mở được app? Gửi email từ địa chỉ đăng nhập tới ${linkify(COMPANY.privacy)} với tiêu đề "Delete my account". Mọi dữ liệu trên cloud bị xóa vĩnh viễn; bản sao lưu bị xóa trong 30 ngày.`,
    body: {
      html: `
<section><h2>In the app (fastest)</h2><p>Open ${esc(COMPANY.brand)}, go to <b>Me → your account (your email at the top) → Delete my account</b>, and confirm. The account is deleted right away.</p></section>
<section><h2>Without the app</h2><p>Email <a href="mailto:${COMPANY.privacy}?subject=${encodeURIComponent('Delete my account')}">${esc(COMPANY.privacy)}</a> from the email address you sign in with, with the subject “Delete my account”. We confirm it is you and delete the account within 7 days.</p>
<div class="big"><a href="mailto:${COMPANY.privacy}?subject=${encodeURIComponent('Delete my account')}">Ask to delete my account</a></div></section>
<section><h2>What is deleted</h2><p>Your sign-in, your saved work (estimates, quotes, contracts, invoices, job sites, schedules, prices, notes), photos and receipts, client signing records, ADU leads, support history and AI usage counts. Copies in our backups are removed within 30 days.</p>
<p>What stays: documents you already sent to clients (they keep their copies), and records we must keep by law, such as payment records for paid plans.</p>
<p>Work saved only on your phone stays on that phone until you delete the app. Export a copy first if you want one: Me → Backup.</p></section>`,
    },
  }),
];

console.log(`legal pages: ${made.filter(Boolean).join(', ')} (Contact and Delete account are kept by hand)`);
