import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ROUTES } from './routes';

for (const route of ROUTES) {
  test(`axe: ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });

  test(`no horizontal scroll: ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    const { sw, cw } = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
    }));
    expect(sw).toBeLessThanOrEqual(cw);
  });

  test(`one h1 + skip link first: ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveText('Skip to content');
  });
}

async function jsCount(page: import('@playwright/test').Page, url: string) {
  const scripts = new Set<string>();
  page.on('response', (r) => r.url().includes('/_next/static') && r.url().endsWith('.js') && scripts.add(r.url()));
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500);
  return scripts.size;
}

test('reduced motion fetches fewer scripts (no motion chunk) and never boots Lenis', async ({ page, browser }) => {
  const reduced = await jsCount(page, '/?reduced=1');
  await expect(page.locator('html')).toHaveClass(/reduced-mode/);
  await expect(page.locator('html')).not.toHaveClass(/motion-on/);
  expect(await page.evaluate(() => (window as unknown as { __hlLenis?: unknown }).__hlLenis)).toBeUndefined();
  const page2 = await (await browser.newContext({ viewport: page.viewportSize()! })).newPage();
  const motion = await jsCount(page2, '/');
  expect(reduced).toBeLessThan(motion);
});

test('motion-on path boots Lenis', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.classList.contains('motion-on'), null, {
    timeout: 15_000,
  });
  expect(await page.evaluate(() => Boolean((window as unknown as { __hlLenis?: unknown }).__hlLenis))).toBe(true);
});
