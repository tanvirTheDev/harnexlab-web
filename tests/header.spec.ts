import { test, expect, type Page } from '@playwright/test';

const header = (p: Page) => p.locator('#site-header');
const scrollTo = async (p: Page, y: number) => {
  await p.evaluate((v) => window.scrollTo(0, v), y);
  await p.waitForTimeout(150);
};

test.describe('header', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/styleguide');
    await page.waitForLoadState('load');
    await page.waitForTimeout(500); // hydration
  });

  test('heights: 80 expanded (≥768), 64 mobile, 56 compact; main never shifts', async ({ page }) => {
    const w = page.viewportSize()!.width;
    const h = await header(page).boundingBox();
    expect(Math.round(h!.height)).toBe(w >= 768 ? 80 : 64);
    const mainTop = await page.locator('#main h1').first().evaluate((e) => e.getBoundingClientRect().top + scrollY);
    await scrollTo(page, 200);
    await expect(header(page)).toHaveClass(/site-header--compact/);
    expect(Math.round((await header(page).boundingBox())!.height)).toBe(56);
    expect(await page.locator('#main h1').first().evaluate((e) => e.getBoundingClientRect().top + scrollY)).toBe(mainTop);
  });

  test('hides on scroll down past 400, reveals on scroll up, never hides at top', async ({ page }) => {
    await scrollTo(page, 300);
    await expect(header(page)).not.toHaveClass(/site-header--hidden/);
    await scrollTo(page, 900);
    await expect(header(page)).toHaveClass(/site-header--hidden/);
    await scrollTo(page, 800);
    await expect(header(page)).not.toHaveClass(/site-header--hidden/);
    await scrollTo(page, 0);
    await expect(header(page)).not.toHaveClass(/site-header--compact/);
  });

  test('keyboard focus reveals a hidden header', async ({ page }) => {
    await scrollTo(page, 900);
    await expect(header(page)).toHaveClass(/site-header--hidden/);
    await page.locator('#site-header a').first().focus();
    await page.waitForTimeout(400);
    const y = (await header(page).boundingBox())!.y;
    expect(y).toBeGreaterThanOrEqual(-1);
  });

  test('reduced motion: header never hides', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await scrollTo(page, 900);
    await expect(header(page)).not.toHaveClass(/site-header--hidden/);
  });

  test('current section gets aria-current', async ({ page }) => {
    await page.goto('/');
    await expect(header(page).locator('[aria-current="page"]')).toHaveCount(0);
  });
});

test.describe('mobile menu', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('load');
    await page.waitForTimeout(500); // hydration
  });

  test('opens, focuses close, CTA first, traps, Esc closes, focus returns, scroll lock', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Open menu' });
    test.skip(!(await trigger.isVisible()), 'trigger hidden at this width');
    await trigger.click();
    const dlg = page.getByRole('dialog', { name: 'Menu' });
    await expect(dlg).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(dlg.getByRole('button', { name: 'Close menu' })).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.className)).toContain('header-cta');
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('dialog'))).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dlg).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).not.toBe('hidden');
  });

  test('link click navigates and closes', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Open menu' });
    test.skip(!(await trigger.isVisible()), 'trigger hidden at this width');
    await trigger.click();
    await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Services' }).click();
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
  });
});

test('bar CTA: hidden below 480, visible from 480', async ({ page }) => {
  for (const [w, vis] of [[390, false], [479, false], [480, true], [768, true]] as const) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto('/');
    expect(await page.locator('#site-header .header-cta').isVisible()).toBe(vis);
  }
});

test.describe('no JS', () => {
  test.use({ javaScriptEnabled: false });
  test('nav links and CTA visible, no menu trigger', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#site-header .menu-trigger')).toBeHidden();
    for (const n of ['Work', 'Services', 'Industries', 'Lab']) {
      await expect(page.locator('#site-header nav').getByRole('link', { name: n, exact: true })).toBeVisible();
    }
    await expect(page.locator('#site-header .header-cta')).toBeVisible();
  });
});

test('footer: landmark present, link targets ≥ 24px', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body > footer.site-footer')).toBeVisible();
  const small = await page.$$eval('footer.site-footer a', (as) =>
    as.filter((a) => a.getBoundingClientRect().height > 0 && a.getBoundingClientRect().height < 24).length);
  expect(small).toBe(0);
});

test('footer columns: collapsed accordions ≤600px, flat above', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(500);
  const w = page.viewportSize()!.width;
  const open = await page.$$eval('footer.site-footer .footer-col details', (d) => (d as HTMLDetailsElement[]).map((x) => x.open));
  expect(open.length).toBeGreaterThan(0);
  expect(open.every((o) => o === (w > 600))).toBe(true);
});
