// Usage: node scripts/hero-capture.mjs  — real-GPU (Metal) hero stills at 1440/390 + tier/fps state. Needs a server on :3100.
import { chromium } from '@playwright/test';
const out = process.argv[2] ?? '../reports/step4';
const args = ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--autoplay-policy=no-user-gesture-required'];
const b = await chromium.launch({ args });
for (const [name, vp, opts, url] of [
  ['1440', { width: 1440, height: 900 }, {}, 'http://localhost:3100/'],
  ['390', { width: 390, height: 844 }, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 'http://localhost:3100/'],
]) {
  const ctx = await b.newContext({ viewport: vp, ...opts });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
  p.on('response', (r) => r.status() >= 400 && errs.push(`HTTP ${r.status()} ${r.url()}`));
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  await p.goto(url);
  await p.waitForLoadState('load');
  await p.screenshot({ path: `${out}/hero-${name}-0-poster.png` });
  await p.waitForTimeout(1600);
  await p.screenshot({ path: `${out}/hero-${name}-1-particles.png` });
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${out}/hero-${name}-2-forming.png` });
  await p.waitForTimeout(3500);
  if (name === '1440') await p.mouse.move(520, 470);
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}/hero-${name}-3-final.png` });
  console.log(name, JSON.stringify(await p.evaluate(() => window.__hlHero)), 'errors:', errs.slice(0, 6), errs.length > 6 ? `(+${errs.length - 6} more)` : '');
  await ctx.close();
}
await b.close();
