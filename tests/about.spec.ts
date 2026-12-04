import { test, expect } from '@playwright/test';
import { bannedPhrases } from '../lib/site';

test('about shows real current role and Configit history', async ({ page }) => {
  await page.goto('/about');
  const body = page.locator('body');
  await expect(body).toContainText('Senior Software Architect');
  await expect(body).toContainText('MapLarge');
  await expect(body).toContainText('Principal Software Consultant');
  await expect(body).toContainText('2023 — 2026');
  await expect(body).not.toContainText('Currently interested in');
});

test('about links to resume and the booking CTA', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('a[href="/resume"]').first()).toBeVisible();
  const cta = page.getByRole('link', { name: 'Book an intro call' }).first();
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', '/book');
});

test('about has no banned phrases or job-search language', async ({ page }) => {
  await page.goto('/about');
  const text = (await page.locator('body').innerText()).toLowerCase();
  for (const p of bannedPhrases) expect(text).not.toContain(p.toLowerCase());
  expect(text).not.toContain('opportunities');
  expect(text).not.toMatch(/\broles\b/);
});

test('resume has no banned phrases and h1 avoids Principal', async ({ page }) => {
  await page.goto('/resume');
  await expect(page.getByRole('heading', { level: 1 })).not.toContainText('Principal');
  const text = (await page.locator('body').innerText()).toLowerCase();
  for (const p of bannedPhrases) expect(text).not.toContain(p.toLowerCase());
});
