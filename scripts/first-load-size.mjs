// Measures first-load JS (gzip) of a route from a running `next start`.
// Usage: node scripts/first-load-size.mjs [url]   (default http://localhost:3100/)
import { gzipSync } from 'node:zlib';

const url = process.argv[2] ?? 'http://localhost:3100/';
const html = await (await fetch(url)).text();
// noModule scripts are legacy polyfills that modern browsers (and Lighthouse) never load.
const srcs = [...new Set([...html.matchAll(/<script([^>]+)>/g)].filter((m) => !/noModule/i.test(m[1])).map((m) => /src="([^"]+)"/.exec(m[1])?.[1]).filter(Boolean))];
const preload = [...html.matchAll(/<link[^>]+rel="preload"[^>]+as="script"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
const all = [...new Set([...srcs, ...preload])].filter((s) => !s.includes('turbopack-hot'));
let total = 0;
for (const s of all) {
  const buf = Buffer.from(await (await fetch(new URL(s, url))).arrayBuffer());
  const gz = gzipSync(buf, { level: 9 }).length;
  total += gz;
  console.log(`${(gz / 1024).toFixed(1).padStart(7)} KB  ${s}`);
}
console.log(`\nFirst-load JS (gzip): ${(total / 1024).toFixed(1)} KB  (budget 150 KB)  html: ${(gzipSync(html).length / 1024).toFixed(1)} KB`);
process.exit(total / 1024 > 150 ? 1 : 0);
