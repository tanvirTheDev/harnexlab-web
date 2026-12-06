// Usage: node scripts/hero-fps.mjs — hero frame rate on a real GPU with CDP CPU throttling. Needs a server on :3100.
import { chromium } from '@playwright/test';
const args = ['--use-angle=metal', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--autoplay-policy=no-user-gesture-required'];
const b = await chromium.launch({ args });
const cases = [
  ['mobile 390 (tier 2), CPU 1×', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 1],
  ['mobile 390 (tier 2), CPU 4×', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 4],
  ['mobile 390 (tier 2), CPU 6×', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 6],
  ['desktop 1440 (tier 3), CPU 1×', { viewport: { width: 1440, height: 900 } }, 1],
  ['desktop 1440 (tier 3), CPU 4×', { viewport: { width: 1440, height: 900 } }, 4],
];
for (const [label, ctxOpts, rate] of cases) {
  const ctx = await b.newContext(ctxOpts);
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate });
  await p.goto('http://localhost:3100/');
  await p.waitForTimeout(9000); // intro (≈3 s) + settle
  const r = await p.evaluate(
    () => new Promise((res) => {
      let n = 0, worst = 0, last = performance.now();
      const t0 = last;
      const f = (t) => { n++; worst = Math.max(worst, t - last); last = t; if (t - t0 < 4000) requestAnimationFrame(f);
        else res({ fps: +(n / ((t - t0) / 1000)).toFixed(1), worstFrameMs: +worst.toFixed(1), hero: window.__hlHero }); };
      requestAnimationFrame(f);
    }),
  );
  console.log(label, JSON.stringify(r));
  await ctx.close();
}
await b.close();
