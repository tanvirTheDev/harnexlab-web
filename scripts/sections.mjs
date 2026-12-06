// Usage: node scripts/sections.mjs <url> <outDir> <prefix> <width> <selector...>  → one PNG per selector
import { chromium } from '@playwright/test';
const [url, out, prefix, width, ...sels] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +width, height: 900 } });
await p.goto(url); await p.waitForLoadState('networkidle'); await p.waitForTimeout(600);
for (const s of sels) { await p.locator(s).first().screenshot({ path: `${out}/${prefix}-${width}-${s.replace(/[^a-z]+/gi, '')}.png` }); }
await b.close();
