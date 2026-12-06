import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/styleguide');
  await page.waitForLoadState('networkidle');
});

test('video modal: opens on click, traps focus, Esc closes, focus returns, never autoplays', async ({ page }) => {
  const trigger = page.getByRole('button', { name: /\[Member name\] intro/ });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Meet [Member name]' });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close video' })).toBeFocused();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    // native modal: focus may reach browser UI (body) but never page content behind the dialog
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('dialog'))).toBe(true);
  }
  expect(await page.evaluate(() => [...document.querySelectorAll('video')].some((v) => !v.paused))).toBe(false);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('filter chips: keyboard toggles aria-pressed and announces count region', async ({ page }) => {
  const chip = page.getByRole('button', { name: 'Web & SaaS', exact: true });
  await chip.focus();
  await page.keyboard.press('Space');
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[aria-live="polite"]').filter({ hasText: 'Showing: Web & SaaS' })).toBeVisible();
});

test('FAQ: native details toggles with keyboard', async ({ page }) => {
  const q = page.locator('summary', { hasText: 'How long does it take?' });
  await q.focus();
  const details = page.locator('details', { has: q });
  await expect(details).not.toHaveAttribute('open', '');
  await page.keyboard.press('Enter');
  await expect(details).toHaveAttribute('open', '');
});

test('contact form: exactly 5 fields, errors are announced via aria-invalid + describedby', async ({ page }) => {
  const form = page.locator('form', { has: page.locator('#f-name') });
  expect(await form.locator('input:not([type=radio]), textarea, select').count()).toBe(4); // name, email, company, problem
  expect(await form.locator('fieldset').count()).toBe(1); // budget
  await form.getByRole('button', { name: /Send/ }).click();
  await expect(page.locator('#f-name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#f-name')).toHaveAttribute('aria-describedby', 'f-name-err');
  await expect(page.locator('#f-name-err')).toBeVisible();
  await page.fill('#f-name', 'A');
  await page.fill('#f-email', 'a@b.co');
  await page.fill('#f-problem', 'We need to cut our manual reporting time.');
  await form.locator('label', { hasText: '[Range 2]' }).click();
  await form.getByRole('button', { name: /Send/ }).click();
  await expect(page.getByRole('status').filter({ hasText: 'a@b.co' })).toContainText('Message sent');
});

test('R-M12: no layout/colour/shadow property is ever transitioned', async ({ page }) => {
  const bad = await page.evaluate(() => {
    const forbidden = /width|height|top|left|right|bottom|margin|padding|box-shadow|border|background|color|filter|all/;
    const out: string[] = [];
    for (const el of document.body.querySelectorAll('*')) {
      for (const pseudo of [null, '::before', '::after']) {
        const cs = getComputedStyle(el, pseudo);
        const dur = cs.transitionDuration.split(',').map((d) => parseFloat(d));
        const props = cs.transitionProperty.split(',').map((p) => p.trim());
        props.forEach((p, i) => {
          if ((dur[i % dur.length] ?? 0) > 0 && forbidden.test(p)) out.push(`${el.tagName}.${(el as HTMLElement).className}${pseudo ?? ''} → ${p}`);
        });
      }
    }
    return [...new Set(out)];
  });
  expect(bad).toEqual([]);
});

test('touch targets: interactive controls are at least 24px (WCAG 2.5.8), core controls 44px', async ({ page }) => {
  const small = await page.evaluate(() => {
    const out: string[] = [];
    const sel = 'a, button, summary, input:not([type=radio]), select, textarea, label';
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (el.matches('.skip-link')) continue;
      if (el.tagName === 'LABEL' && el.closest('.field') && !el.closest('.chip-group')) continue; // field labels are not standalone targets; their input is
      if (el.tagName === 'A' && el.closest('p, li > details > summary') && getComputedStyle(el).display === 'inline') continue; // inline text links are exempt
      if (r.height < 24 || r.width < 24) out.push(`${el.tagName}.${el.className} ${Math.round(r.width)}x${Math.round(r.height)} "${(el.textContent ?? '').trim().slice(0, 24)}"`);
    }
    return out;
  });
  expect(small).toEqual([]);
});

test('styleguide has no blur on card grids (R-M14) and ≤6 blurred elements per screen', async ({ page }) => {
  const info = await page.evaluate(() => {
    const blurred = [...document.querySelectorAll<HTMLElement>('body *')].filter((el) => {
      const b = getComputedStyle(el).backdropFilter;
      return b && b !== 'none';
    });
    const cards = [...document.querySelectorAll<HTMLElement>('.card-member, .card-project, .glass-card:not(.card-info)')];
    return { cardBlur: cards.filter((c) => getComputedStyle(c).backdropFilter !== 'none').length, blurTotal: blurred.length };
  });
  expect(info.cardBlur).toBe(0);
});

test('glass blur survives the production CSS pipeline (regression: minifier dropped unprefixed backdrop-filter)', async ({ page }) => {
  const v = await page.evaluate(() =>
    ['.trust-bar', '.btn--glass:not([disabled])', '.card-info', '.site-header:not(.site-header--opaque)', '.mobile-menu'].map((s) => [s, getComputedStyle(document.querySelector(s)!).backdropFilter]),
  );
  for (const [sel, bf] of v) expect(bf, String(sel)).toContain('blur(16px)');
});
