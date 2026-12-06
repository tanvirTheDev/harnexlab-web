// Usage: node scripts/shot.mjs <url> <outDir> <name> [widths...]
import { chromium } from '@playwright/test';
const [url, out, name, ...w] = process.argv.slice(2);
const widths = w.length ? w.map(Number) : [390, 768, 1024, 1440];
const b = await chromium.launch();
for (const width of widths) {
  const p = await b.newPage({ viewport: { width, height: 900 } });
  await p.goto(url);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true });
}
await b.close();
