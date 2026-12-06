import { test, expect, type Page } from '@playwright/test';

// Real GPU (Metal on macOS). Software-GPU CI would correctly resolve to Tier 1 (see hero.spec.ts).
test.use({ launchOptions: { args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] } });

const MEDIA = /\.(mp4|webm)(\?|$)/;
const track = (page: Page) => {
  const reqs: string[] = [];
  page.on('request', (r) => reqs.push(r.url()));
  return reqs;
};
const hero = (p: Page) => p.evaluate(() => window.__hlHero);

test('tier is picked from the device, WebGL draws, video feeds it, LCP stays the poster', async ({ page }) => {
  const reqs = track(page);
  await page.addInitScript(() => {
    (window as unknown as { __lcp: string[] }).__lcp = [];
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (window as unknown as { __lcp: string[] }).__lcp.push((e as PerformanceEntry & { element?: Element }).element?.tagName ?? '?'))).observe({ type: 'largest-contentful-paint', buffered: true });
  });
  await page.goto('/');
  const mobile = page.viewportSize()!.width < 768;
  await expect(page.locator('[data-hero-media]')).toHaveClass(/is-gl/, { timeout: 15_000 });
  await expect.poll(async () => (await hero(page))?.particles, { timeout: 10_000 }).toBe(mobile ? 3200 : 9000);
  expect(await hero(page)).toMatchObject({ tier: mobile ? 2 : 3 });
  expect(reqs.some((u) => MEDIA.test(u))).toBe(true);
  expect(reqs.some((u) => u.endsWith('.mp4') && u.includes(mobile ? 'hero-720' : 'hero-1080')) || (!mobile && reqs.some((u) => u.includes('hero-1080.webm')))).toBe(true);
  await page.waitForTimeout(4500);
  const fps = (await hero(page))?.fps ?? 0;
  expect(fps).toBeGreaterThanOrEqual(30);
  const lcp = await page.evaluate(() => (window as unknown as { __lcp: string[] }).__lcp);
  expect(lcp.at(-1)).toBe('IMG');
});

test('losing the GL context falls back to Tier 1 (poster + CSS glow), nothing broken', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-hero-media]')).toHaveClass(/is-gl/, { timeout: 15_000 });
  await page.evaluate(() => {
    const c = document.querySelector<HTMLCanvasElement>('.hero-canvas')!;
    (c.getContext('webgl2') as WebGL2RenderingContext).getExtension('WEBGL_lose_context')!.loseContext();
  });
  await expect.poll(async () => (await hero(page))?.tier).toBe(1);
  await expect(page.locator('[data-hero-media]')).not.toHaveClass(/is-gl/);
  await expect(page.locator('.hero-poster')).toBeVisible();
});

test('canvas pauses off-screen (no rAF cost when the hero is not visible)', async ({ page }) => {
  test.skip(page.viewportSize()!.width < 768, 'desktop');
  await page.setViewportSize({ width: 1440, height: 300 });
  await page.goto('/');
  await expect(page.locator('[data-hero-media]')).toHaveClass(/is-gl/, { timeout: 15_000 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);
  expect(await page.locator('video.hero-video').evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  expect(await page.locator('video.hero-video').evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
});
