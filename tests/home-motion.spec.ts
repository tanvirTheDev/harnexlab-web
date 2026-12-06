import { expect, test } from '@playwright/test';

const SECTIONS = ['#h3-team', '#h4-showcase', '#h5-stats', '#h6-solve', '#h7-method', '#h8-ownership', '#h9-culture', '#h12-insights', '#h13-faq', '#h14-cta'];

test.describe('home sections', () => {
  test('SSR HTML has every section, final stat numbers and no opacity:0', async ({ request }) => {
    const html = await (await request.get('/')).text();
    for (const id of SECTIONS) expect(html).toContain(`id="${id.slice(1)}"`);
    for (const n of ['25', '15', '375+', '35+']) expect(html).toContain(n);
    expect(html).not.toMatch(/style="[^"]*opacity:\s*0/);
  });

  test('JS disabled: all sections visible', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    for (const id of SECTIONS) await expect(page.locator(id)).toBeVisible();
    await ctx.close();
  });

  test('reduced: zero motion, static rows, count text final', async ({ page }) => {
    await page.goto('/?reduced=1');
    await page.waitForFunction(() => document.documentElement.classList.contains('reduced-mode'));
    expect(await page.evaluate(() => document.documentElement.classList.contains('motion-on'))).toBe(false);
    await expect(page.locator('[data-team-pause]')).toHaveText('Rows static');
    await expect(page.locator('#h3-team .mq-track')).toHaveCount(0);
    await expect(page.locator('#h5-stats')).toContainText('375+');
  });

  test('chips filter bento and announce count', async ({ page }) => {
    await page.goto('/?reduced=1');
    const chips = page.locator('#h4-showcase .chip-row a.chip');
    const n = await chips.count();
    expect(n).toBeGreaterThan(1);
    await chips.nth(1).click();
    await expect(page.locator('#h4-showcase [aria-live]')).not.toBeEmpty();
  });

  test('motion-on: ≤4 videos playing, finals restored after count-up', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'desktop motion path');
    await page.goto('/');
    await page.waitForFunction(() => document.documentElement.classList.contains('motion-on'), null, { timeout: 15000 });
    await page.locator('#h4-showcase').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    const playing = await page.evaluate(() => [...document.querySelectorAll('video[data-video-slot]')].filter((v) => !(v as HTMLVideoElement).paused).length);
    expect(playing).toBeLessThanOrEqual(4);
    await page.locator('#h5-stats').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2500);
    await expect(page.locator('#h5-stats')).toContainText('375+');
  });

  test('H7 pins only ≥1024', async ({ page, viewport }) => {
    await page.goto('/');
    await page.waitForFunction(() => document.documentElement.classList.contains('motion-on'), null, { timeout: 15000 }).catch(() => {});
    await page.locator('#h7-method').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const pinned = await page.evaluate(() => !!document.querySelector('.pin-spacer'));
    expect(pinned).toBe((viewport?.width ?? 0) >= 1024);
  });
});
