import { test, expect } from '@playwright/test';
import { availability, bannedPhrases } from '../lib/site';

test('book page has heading, availability, intake guidance and fallback link', async ({ page }) => {
  await page.goto('/book');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Book an intro call');
  await expect(page.locator('body')).toContainText(availability);
  await expect(page.locator('body')).toContainText("What system, and what's hurting?");
  await expect(page.getByRole('link', { name: 'Open the booking page' })).toHaveAttribute(
    'href',
    'https://cal.com/nick-huguenard-qpvvat',
  );
});

test('fallback link and form remain when cal.com is blocked', async ({ page }) => {
  await page.route('**/cal.com/**', (r) => r.abort());
  await page.route('**/app.cal.com/**', (r) => r.abort());
  await page.goto('/book');
  await expect(page.getByRole('link', { name: 'Open the booking page' })).toBeVisible();
  for (const label of ['Name', 'Email', 'Company', 'Message']) {
    await expect(page.getByLabel(label).first()).toBeVisible();
  }
});

test('book page contains no banned phrases', async ({ page }) => {
  await page.goto('/book');
  const text = (await page.textContent('body'))!.toLowerCase();
  for (const phrase of bannedPhrases) expect(text).not.toContain(phrase.toLowerCase());
});
