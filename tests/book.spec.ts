import { test, expect } from '@playwright/test';
import { availability, bannedPhrases } from '../lib/site';

test('book page has heading, availability, intake guidance and fallback link', async ({ page }) => {
  await page.goto('/book');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Book an intro call');
  await expect(page.locator('body')).toContainText(availability);
  await expect(page.locator('body')).toContainText("What system, and what's hurting?");
  await expect(page.getByRole('link', { name: 'Open the booking page' })).toHaveAttribute(
    'href',
    'https://cal.com/nick-huguenard-qpvvat/intro-call',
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

test('booking listener is removed on unmount (no duplicate listeners after client-side revisits)', async ({ page }) => {
  await page.route('**/cal.com/**', (r) => r.abort());
  await page.goto('/book');
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  for (let i = 0; i < 2; i++) {
    await nav.getByRole('link', { name: 'Home', exact: true }).click();
    await page.waitForURL('**/');
    await nav.getByRole('link', { name: 'Book an intro call' }).click();
    await page.waitForURL('**/book');
    await expect(page.getByRole('link', { name: 'Open the booking page' })).toBeVisible();
  }
  await page.waitForTimeout(500);
  // With the embed script blocked, Cal's loader stub queues every call in window.Cal.q.
  const live = await page.evaluate(() => {
    const q = ((window as unknown as { Cal?: { q?: ArrayLike<unknown>[] } }).Cal?.q ?? []) as ArrayLike<unknown>[];
    let n = 0;
    for (const call of Array.from(q)) {
      const arg = call[1] as { action?: string } | undefined;
      if (arg?.action !== 'bookingSuccessfulV2') continue;
      if (call[0] === 'on') n++;
      if (call[0] === 'off') n--;
    }
    return n;
  });
  expect(live).toBe(1);
});
