// 실제 Grafana 화면에서 패널이 DB 값을 받았는지 확인하고 사진을 남긴다.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(new URL('../plugin/package.json', import.meta.url))('@playwright/test');

const BASE = 'http://localhost:3000';
const OUT = process.argv[2] ?? 'shots';
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const fail = [];
const check = (name, got, want) => {
  const ok = got === want;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${got}${ok ? '' : ` (기대: ${want})`}`);
  if (!ok) {fail.push(name);}
};

const plugin = await (await fetch(`${BASE}/api/plugins/jeongjihyun-signalboard-panel/settings`)).json();
const health = await (await fetch(`${BASE}/api/health`)).json();
console.log('Grafana', health.version, '| plugin', plugin.info?.version, plugin.signature);

for (const [name, width, height, theme] of [['pc', 1440, 1000, 'dark'], ['fold', 884, 1100, 'dark'], ['phone', 390, 844, 'dark'], ['pc-light', 1440, 1000, 'light']]) {
  const page = await browser.newPage({ viewport: { width, height }, locale: 'ko-KR' });
  const errors = [];
  const outside = new Set();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    const h = new URL(r.url()).host;
    if (h && h !== 'localhost:3000') {outside.add(h);}
  });
  await page.goto(`${BASE}/d/signalboard?theme=${theme}`);
  const first = page.getByTestId('signalboard').first();
  await first.waitFor({ timeout: 90000 });
  await page.waitForFunction(() => document.querySelector('[data-testid=signalboard]')?.dataset.status === 'ready', null, { timeout: 60000 });
  check(`${name} 받은 개수`, await first.getAttribute('data-count'), '79');
  check(`${name} 내용`, String(/09:00~15:30.*720 ms.*14:15/s.test(await first.innerText())), 'true');
  console.log('INFO 글자:', (await first.locator('.sgb-num').innerText()).replace(/\s+/g, ' '));
  const over = await first.evaluate((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
  check(`${name} 잘림`, String(over), 'false');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  if (name === 'pc') {
    const all = page.getByTestId('signalboard');
    check('패널 수', String(await all.count()), '4');
    check('상태', (await all.evaluateAll((e) => e.map((x) => x.dataset.status))).join(), 'ready,ready,ready,no-data');
    check('기준선', (await all.evaluateAll((e) => e.map((x) => !!x.querySelector('[data-testid=baseline]')?.getAttribute('d')))).join(), 'true,false,true,false');
    await first.getByRole('button', { name: '받은 데이터' }).click();
    check('표 첫 줄', (await first.locator('tbody tr').first().innerText()).replace(/\s+/g, ' '), '09:00 368 ms 420 ms');
    await page.goto(`${BASE}/d/signalboard?editPanel=1&theme=dark`);
    await page.getByTestId('signalboard').first().waitFor({ timeout: 60000 });
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `${OUT}/edit.png` });
  }
  check(`${name} 화면 오류`, errors.join(' / '), '');
  console.log(`INFO ${name} 외부 접속:`, [...outside].join(', ') || '없음');
  await page.close();
}
await browser.close();
if (fail.length) {process.exit(1);}
