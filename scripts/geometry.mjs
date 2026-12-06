// Compares header + footer geometry of the app against the approved hi-fi (design/…/home.html). ±tolerance px.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const fonts = (f, fam, wt) => `@font-face{font-family:'${fam}';font-weight:${wt};src:url(data:font/woff2;base64,${readFileSync(`app/fonts/${f}`).toString('base64')})}`;
const css = [
  fonts('space-grotesk-latin-600-normal.woff2', 'Space Grotesk', 600), fonts('space-grotesk-latin-700-normal.woff2', 'Space Grotesk', 700),
  fonts('inter-latin-400-normal.woff2', 'Inter', 400), fonts('inter-latin-500-normal.woff2', 'Inter', 500), fonts('inter-latin-600-normal.woff2', 'Inter', 600),
].join('');
const HIFI = 'file://' + process.cwd().replace(/web$/, 'design/03-Visual-Design/screens/home.html');
const TOL = 2;
const rect = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, w: r.width, h: r.height }; };
const probes = {
  header: ['#h1-header', '#site-header'],
  logo: ['#h1-header .logo', '#site-header .logo'],
  cta: ['#h1-header .header-cta', '#site-header .header-cta--bar'],
  trigger: ['#h1-header .menu-toggle summary', '#site-header .menu-trigger'],
  footer: ['#footer', 'footer.site-footer'],
};
const b = await chromium.launch();
let bad = 0;
for (const width of [390, 768, 1024, 1440]) {
  const hi = await b.newPage({ viewport: { width, height: 900 } });
  await hi.goto(HIFI); await hi.addStyleTag({ content: css }); await hi.waitForTimeout(500);
  const app = await b.newPage({ viewport: { width, height: 900 } });
  await app.goto('http://localhost:3100/'); await app.waitForTimeout(800);
  for (const [name, [hs, as]] of Object.entries(probes)) {
    const a = await app.evaluate(rect, as);
    const h = await hi.evaluate(rect, hs);
    const vis = (r) => r && r.w > 0 && r.h > 0;
    if (!vis(a) && !vis(h)) { console.log(width, name, 'both hidden ✓'); continue; }
    if (!vis(a) || !vis(h)) { console.log(width, name, '✗ visibility differs', { hifi: h, app: a }); bad++; continue; }
    const keys = name === 'footer' ? ['h'] : ['x', 'w', 'h'];
    const diffs = Object.fromEntries(keys.map((k) => [k, +(a[k] - h[k]).toFixed(1)]));
    const ok = Object.values(diffs).every((v) => Math.abs(v) <= TOL);
    if (!ok) bad++;
    console.log(width, name, ok ? '✓' : '✗', JSON.stringify(diffs));
  }
}
await b.close();
process.exit(bad ? 1 : 0);
