import { test, expect, type Page } from '@playwright/test';

const MEDIA = /\.(mp4|webm)(\?|$)/;
const track = (page: Page) => {
  const reqs: string[] = [];
  page.on('request', (r) => reqs.push(r.url()));
  return reqs;
};
const hero = (p: Page) => p.evaluate(() => window.__hlHero);

test.describe('hero: HTML first, Tier 1 (default headless = software GPU)', () => {
  test('poster + CSS glow only: no video, no 3D chunk, no canvas drawing', async ({ page }) => {
    const reqs = track(page);
    await page.goto('/');
    await page.waitForLoadState('load');
    await page.waitForTimeout(3500);
    expect(await hero(page)).toMatchObject({ tier: 1 });
    expect(reqs.filter((u) => MEDIA.test(u))).toEqual([]);
    await expect(page.locator('[data-hero-media]')).not.toHaveClass(/is-gl/);
    expect(await page.locator('.hero-canvas').evaluate((c) => getComputedStyle(c).opacity)).toBe('0');
    await expect(page.locator('.hero-poster')).toBeVisible();
    expect(await page.locator('.hero').evaluate((e) => getComputedStyle(e, '::after').backgroundImage)).toContain('radial-gradient');
  });

  test('reduced motion and ?tier=1 behave the same: nothing downloaded', async ({ browser }) => {
    for (const mode of ['reduced', 'tier1'] as const) {
      const ctx = await browser.newContext({ reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference' });
      const page = await ctx.newPage();
      const reqs = track(page);
      await page.goto(mode === 'tier1' ? '/?tier=1' : '/');
      await page.waitForTimeout(3000);
      expect(reqs.filter((u) => MEDIA.test(u)), mode).toEqual([]);
      await expect(page.locator('[data-hero-media]')).not.toHaveClass(/is-gl/);
      await ctx.close();
    }
  });

  test('content: one h1, exact CTAs, PRD numbers only, N8 video poster slot, right-size poster', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText('Complex in. Simple out.');
    await expect(page.getByRole('link', { name: 'Book a Harness Sprint' }).last()).toBeVisible();
    await expect(page.getByRole('link', { name: 'See our work' })).toBeVisible();
    const trust = page.getByRole('group', { name: 'Trust facts' });
    await expect(trust).toContainText('25 senior people');
    await expect(trust).toContainText('375+ combined years');
    await expect(trust).toContainText('35+ skills');
    expect(await page.locator('video.hero-video').getAttribute('poster')).toContain('hero-poster');
    const w = page.viewportSize()!.width;
    const src = await page.locator('.hero-poster').evaluate((i: HTMLImageElement) => i.currentSrc);
    expect(src).toContain(w < 768 ? 'hero-poster-960' : 'hero-poster-1920');
    const img = page.locator('.hero-poster');
    expect(await img.getAttribute('fetchpriority')).toBe('high');
  });

  test('video is a transparent 2×2 feeder (it must not become the LCP candidate)', async ({ page }) => {
    await page.goto('/');
    const v = await page.locator('video.hero-video').evaluate((e) => ({ o: getComputedStyle(e).opacity, w: e.getBoundingClientRect().width, h: e.getBoundingClientRect().height }));
    expect(v).toEqual({ o: '0', w: 2, h: 2 });
  });

  test('mobile: reserved slot, no horizontal scroll, trust chips without dangling separators', async ({ page }) => {
    test.skip(page.viewportSize()!.width >= 768, 'mobile only');
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const sep = await page.locator('.hero-trust .trust-chip + .trust-chip').first().evaluate((e) => getComputedStyle(e, '::before').display);
    expect(sep).toBe('none');
    const { heroH, inner } = await page.evaluate(() => ({
      heroH: document.querySelector('.hero')!.getBoundingClientRect().height,
      inner: document.querySelector('.hero-inner')!.getBoundingClientRect().bottom,
    }));
    expect(heroH - inner).toBeGreaterThanOrEqual(280); // slot under the chips for the mark
  });
});
