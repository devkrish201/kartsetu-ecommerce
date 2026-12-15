// Senior verification gate: overflow + console + axe a11y + screenshots on built dist/.
// Usage: npm run build && npm run verify [-- --strict]
// Chromium is resolved from the local Playwright browser cache (no download needed).
import { chromium } from 'playwright-core';
import http from 'node:http';
import { existsSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const QA = join(ROOT, '..', 'qa');
const STRICT = process.argv.includes('--strict');
if (!existsSync(join(DIST, 'index.html'))) { console.error('dist/ missing — run npm run build first.'); process.exit(2); }

function chromiumExe() {
  const base = join(process.env.LOCALAPPDATA ?? '', 'ms-playwright');
  const dirs = readdirSync(base).filter(d => /^chromium-\d+$/.test(d)).sort().reverse();
  for (const d of dirs) {
    const exe = join(base, d, 'chrome-win64', 'chrome.exe');
    if (existsSync(exe)) return exe;
  }
  throw new Error('No cached Chromium found under LOCALAPPDATA\\ms-playwright — run npx playwright install chromium.');
}

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const server = http.createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = urlPath === '/' ? join(DIST, 'index.html') : join(DIST, urlPath);
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    try { const data = await readFile(join(DIST, 'index.html')); res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(data); }
    catch { res.writeHead(404); res.end(); }
  }
});
await new Promise(r => server.listen(41739, '127.0.0.1', r));

const browser = await chromium.launch({ executablePath: chromiumExe() });
const page = await browser.newPage();
const R = { consoleErrors: [], pageErrors: [], overflow: {}, axe: {}, checks: {} };
page.on('console', m => { if (m.type() === 'error') R.consoleErrors.push(m.text().slice(0, 160)); });
page.on('pageerror', e => R.pageErrors.push(String(e).slice(0, 160)));
const overflowAt = async () => page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body?.scrollWidth ?? 0) - window.innerWidth);
const axePath = join(ROOT, 'node_modules', 'axe-core', 'axe.min.js');
async function axeScan(label) {
  await page.addScriptTag({ path: axePath });
  const res = await page.evaluate(async () => window.axe.run(document, { resultTypes: ['violations'] }));
  R.axe[label] = res.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, first: v.nodes[0] ? String(v.nodes[0].target).slice(0, 120) : '' }));
}
async function goTo(q) {
  await page.keyboard.press('Control+k');
  await page.waitForTimeout(300);
  await page.keyboard.type(q);
  await page.waitForTimeout(300);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(800);
  await page.keyboard.press('Escape');
}

// Landing: overflow at extremes + axe
for (const w of [360, 1440]) {
  await page.setViewportSize({ width: w, height: 900 });
  await page.goto('http://127.0.0.1:41739/', { waitUntil: 'networkidle' });
  R.overflow['landing-' + w] = await overflowAt();
  if (w === 1440) await axeScan('landing-1440');
}
await page.screenshot({ path: join(QA, 'verify-landing-1440.png') });

// Login (demo number → OTP 123456)
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('http://127.0.0.1:41739/', { waitUntil: 'networkidle' });
await page.getByRole('button', { name: /log in/i }).first().click();
await page.waitForSelector('#login-phone', { timeout: 8000 });
await page.fill('#login-phone', '9822044000');
await page.getByRole('button', { name: /send otp/i }).click();
await page.waitForTimeout(600);
const otp = page.locator('.login-box');
for (let i = 0; i < 6; i++) await otp.nth(i).fill(String('123456'[i]));
await page.waitForTimeout(300);
await page.getByRole('button', { name: /verify/i }).click();
await page.waitForTimeout(1700);
R.checks.loggedIn = await page.getByText(/good morning/i).isVisible().catch(() => false);
await axeScan('dashboard-1440');

// Overflow sweep at 390 + 1440, axe on orders/shipping
for (const w of [1440, 390]) {
  await page.setViewportSize({ width: w, height: w === 390 ? 844 : 900 });
  await page.waitForTimeout(400);
  for (const p of ['Dashboard', 'Orders', 'Products', 'Finance', 'Analytics', 'Shipping']) {
    await goTo(p);
    R.overflow[w + '-' + p.toLowerCase()] = await overflowAt();
    if (w === 1440 && (p === 'Orders' || p === 'Shipping')) await axeScan(p.toLowerCase() + '-1440');
  }
}
await page.screenshot({ path: join(QA, 'verify-shipping-1440.png') });

// Dark dashboard axe
await page.setViewportSize({ width: 1440, height: 900 });
await goTo('Dashboard');
const darkToggle = page.getByRole('button', { name: /dark mode/i }).first();
if (await darkToggle.isVisible().catch(() => false)) { await darkToggle.click({ timeout: 4000 }).catch(() => {}); await page.waitForTimeout(800); }
R.checks.darkApplied = await page.evaluate(() => document.querySelector('[data-theme="dark"]') !== null);
await axeScan('dashboard-dark-1440');
await page.screenshot({ path: join(QA, 'verify-dashboard-dark-1440.png') });

console.log(JSON.stringify(R, null, 2));
await browser.close();
server.close();

const overflowBad = Object.entries(R.overflow).filter(([, v]) => v > 0);
const axeBad = Object.values(R.axe).flat().filter(v => v.impact === 'critical' || v.impact === 'serious');
if (R.consoleErrors.length || R.pageErrors.length || overflowBad.length || !R.checks.loggedIn || (STRICT && axeBad.length)) {
  console.error(`VERIFY FAILED: console=${R.consoleErrors.length} page=${R.pageErrors.length} overflow=${overflowBad.length} loggedIn=${R.checks.loggedIn} axeCriticalSerious=${axeBad.length}${STRICT ? ' (strict)' : ''}`);
  process.exit(1);
}
console.log('VERIFY PASSED (axe serious/critical:', axeBad.length, STRICT ? 'strict' : 'advisory — run with --strict to gate', ')');
