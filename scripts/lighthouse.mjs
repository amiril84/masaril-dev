/**
 * Lighthouse (mobile preset) against the production build served by `wrangler dev`.
 * Usage: npm run build && npm run test:lighthouse
 * Env: CHROME_PATH (defaults to the Playwright Chromium), LH_BASE (skip starting wrangler).
 * Fails (exit 1) if any category on any page scores below 95.
 */
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const PORT = 8789;
const PAGES = [
  '/',
  '/portfolio/',
  '/portfolio/gb300-nvl72-learning-series/',
  '/portfolio/spelling-bee-coach/',
];
const MIN = 95;

let server;
let base = process.env.LH_BASE;
if (!base) {
  base = `http://127.0.0.1:${PORT}`;
  server = spawn('npx', ['wrangler', 'dev', '--port', String(PORT), '--ip', '127.0.0.1'], {
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
    stdio: 'ignore',
  });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {
      /* not ready yet */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
}

const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH ?? '/opt/pw-browsers/chromium',
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
});

const results = [];
await mkdir('lighthouse-reports', { recursive: true });
try {
  for (const path of PAGES) {
    const { lhr, report } = await lighthouse(
      base + path,
      { port: chrome.port, output: 'html', logLevel: 'error' },
      { extends: 'lighthouse:default', settings: { formFactor: 'mobile' } },
    );
    const scores = Object.fromEntries(
      Object.values(lhr.categories).map((c) => [c.id, Math.round((c.score ?? 0) * 100)]),
    );
    const m = lhr.audits;
    results.push({
      path,
      ...scores,
      LCP: m['largest-contentful-paint'].displayValue,
      CLS: m['cumulative-layout-shift'].displayValue,
      TBT: m['total-blocking-time'].displayValue,
    });
    const name = path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replaceAll('/', '_');
    await writeFile(`lighthouse-reports/${name}.html`, report);
  }
} finally {
  await chrome.kill();
  server?.kill();
}

console.table(results);
const failed = results.filter((r) =>
  ['performance', 'accessibility', 'best-practices', 'seo'].some((k) => r[k] < MIN),
);
await writeFile('lighthouse-reports/summary.json', JSON.stringify(results, null, 2));
if (failed.length) {
  console.error(`Lighthouse: ${failed.length} page(s) below ${MIN}`);
  process.exit(1);
}
