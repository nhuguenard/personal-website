import { test, expect } from '@playwright/test';

test('dock CTA navigates to /book and records a conversion event', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .getByRole('link', { name: 'Book an intro call' })
    .click();
  await expect(page).toHaveURL(/\/book$/);
  const conversions = await page.evaluate(() => window.__conversions);
  expect(conversions).toContainEqual({ event: 'book_cta_clicked', props: { location: 'dock' } });
});
