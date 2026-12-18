import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// The page a client opens to read and sign a quote (studwise.ai/sign.html), often on a phone with a weak signal.
// When the first request gets no usable answer the link is not dead: the page says so and offers "Try again".
const root = join(__dirname, '..', '..');
const page = (dir: string) => readFileSync(join(root, dir, 'sign.html'), 'utf8');

// Title, text, button: the wording of backlog 29, one row per language of the page.
const WORDS: Record<string, [string, string, string]> = {
  en: ["Can't load this right now", 'Check your connection and try again.', 'Try again'],
  vi: ['Chưa tải được trang này', 'Anh/chị kiểm tra kết nối rồi thử lại.', 'Thử lại'],
  es: ['No se pudo cargar por ahora', 'Revise su conexión e inténtelo de nuevo.', 'Intentar de nuevo'],
  zh: ['暂时无法加载', '请检查网络后重试。', '重试'],
  ko: ['지금은 불러올 수 없습니다', '연결을 확인하고 다시 시도하세요.', '다시 시도'],
  tl: ['Hindi ma-load sa ngayon', 'Tingnan ang koneksyon at subukang muli.', 'Subukang muli'],
  ru: ['Не удалось загрузить', 'Проверьте подключение и попробуйте снова.', 'Повторить'],
  uk: ['Не вдалося завантажити', 'Перевірте з’єднання та спробуйте ще раз.', 'Спробувати ще раз'],
  pt: ['Não foi possível carregar agora', 'Verifique sua conexão e tente novamente.', 'Tentar novamente'],
  hi: ['अभी लोड नहीं हो सका', 'अपना कनेक्शन जाँचें और फिर से कोशिश करें।', 'फिर से कोशिश करें'],
};
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const q = (s: string) => `(?:'${esc(s)}'|"${esc(s)}")`;

describe('The signing page when the first request fails', () => {
  const html = page('docs');

  it.each(Object.keys(WORDS))('has the title, the text and the button in %s', (code) => {
    const [title, text, button] = WORDS[code];
    // The three sentences sit in that language's own row of the word table, under their own keys.
    const row = new RegExp(`\\n\\s*${code}: \\{[^\\n]*(?:\\n(?!\\s*[a-z]{2}: \\{)[^\\n]*)*`).exec(html)?.[0] ?? '';
    expect(row).toMatch(new RegExp(`offlineTitle: ${q(title)}`));
    expect(row).toMatch(new RegExp(`offlineText: ${q(text)}`));
    expect(row).toMatch(new RegExp(`retry: ${q(button)}`));
  });

  it('offers a real button, hidden until a request fails', () => {
    expect(html).toMatch(/<button class="btn" id="retry" type="button" hidden>/);
  });

  it('a failed first request shows the new card, not "This link isn\'t available"', () => {
    expect(html).toMatch(/rpc\('get_sign_request'[\s\S]*?\.catch\(function \(\) \{ offline\(\); \}\)/);
    expect(html).not.toMatch(/\.catch\(function \(\) \{ gone\('goneTitle'\); \}\)/);
  });

  it('"Try again" repeats the request without reloading the page', () => {
    expect(html).toMatch(/\$\('retry'\)\.onclick = function \(\) \{ again = true; load\(\); \};/);
    expect(html).not.toMatch(/location\.reload/);
  });

  it('a missing token and a token the server does not know still read "This link isn\'t available"', () => {
    expect(html).toContain("if (!cfg.url || !token) { gone('goneTitle'); return; }");
    expect(html).toContain("if (!r) { gone('goneTitle'); return; }");
    expect(html).toContain("if (r.expired) { gone('expiredTitle'); return; }");
  });

  it('the copy in public/ is the page the site serves', () => {
    expect(page('public')).toBe(html);
  });
});

// A screen reader user who taps "Try again" loses the button (it is hidden while loading).
// Whatever comes back must be read out: focus moves to the heading of what the page now shows.
describe('The signing page after "Try again", for a screen reader', () => {
  const html = page('docs');

  it('the card title and the document title can take focus without joining the tab order', () => {
    expect(html).toMatch(/<h1 id="goneTitle" tabindex="-1">/);
    expect(html).toMatch(/<h1 id="docTitle" tabindex="-1">/);
  });

  it('after a retry the answer is announced: the card title, or the document title', () => {
    expect(html).toMatch(/\$\('retry'\)\.onclick = function \(\) \{ again = true; load\(\); \};/);
    expect(html).toMatch(/function gone\(k\) \{[^\n]*if \(again\) \$\('goneTitle'\)\.focus\(\);/);
    expect(html).toMatch(/if \(again\) \$\('docTitle'\)\.focus\(\);/);
  });

  it('the first load does not move focus', () => {
    expect(html).toMatch(/var again = false;/);
  });
});
