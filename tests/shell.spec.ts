import { test, expect } from '@playwright/test';
import { navItems, primaryCta } from '../lib/site';

test('primary navigation lists nav items and the booking CTA', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  for (const item of navItems) {
    await expect(nav.getByRole('link', { name: item.label, exact: true })).toHaveAttribute(
      'href',
      item.href,
    );
  }
  await expect(nav.getByRole('link', { name: primaryCta.label })).toHaveAttribute('href', '/book');
});

test('footer names the consulting role and links', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('Independent Consultant');
  await expect(footer).toContainText(
    'Independent Consultant · .NET & SQL systems architecture and performance',
  );
  for (const [label, href] of [
    ...navItems.map((i) => [i.label, i.href]),
    ['Book', '/book'],
    ['Resume', '/resume'],
  ]) {
    await expect(footer.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
  }
});

test('no horizontal scroll at 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(nav.getByRole('link', { name: primaryCta.label })).toBeVisible();
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(360);
  const box = await nav.locator('.MuiPaper-root').first().boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
});

test('no gradient text on the home page', async ({ page }) => {
  await page.goto('/');
  const offenders = await page.evaluate(() =>
    Array.from(document.body.querySelectorAll('*'))
      .filter((el) => {
        const s = getComputedStyle(el);
        return (
          s.backgroundClip === 'text' ||
          s.getPropertyValue('-webkit-background-clip') === 'text'
        );
      })
      .map((el) => el.outerHTML.slice(0, 120)),
  );
  expect(offenders).toEqual([]);
});
