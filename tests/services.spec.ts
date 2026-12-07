import { test, expect } from '@playwright/test';
import { bannedPhrases, offers } from '../lib/site';

test('services page presents the Diagnostic with price and details', async ({ page }) => {
  await page.goto('/services');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const diag = page.getByRole('heading', { name: 'Performance & Architecture Review' }).first();
  await expect(diag).toBeVisible();
  await expect(page.locator('body')).toContainText('From $3,000');
  for (const d of offers[0].details) await expect(page.getByText(d, { exact: true })).toBeVisible();
});

test('services page lists follow-on engagements without prices', async ({ page }) => {
  await page.goto('/services');
  await expect(page.getByRole('heading', { name: 'Implementation', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Fractional Architect', exact: true })).toBeVisible();
  expect((await page.locator('body').innerText()).match(/\$\d/g)).toHaveLength(1);
});

test('services page has How it works sequence, CTA and .NET copy', async ({ page }) => {
  await page.goto('/services');
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeVisible();
  const steps = page.getByRole('list', { name: 'How it works steps' }).getByRole('listitem');
  await expect(steps).toHaveCount(3);
  await expect(steps.nth(0)).toContainText('Intro call');
  await expect(steps.nth(1)).toContainText('Performance & Architecture Review');
  await expect(steps.nth(2)).toContainText('Implementation or Fractional Architect');
  await expect(page.getByRole('link', { name: 'Book an intro call' }).first()).toBeVisible();
  await expect(page.locator('body')).toContainText('.NET');
});

test('services page contains no banned phrases or CPQ', async ({ page }) => {
  await page.goto('/services');
  const text = (await page.textContent('body'))!.toLowerCase();
  for (const phrase of bannedPhrases) expect(text).not.toContain(phrase.toLowerCase());
  expect(text).not.toContain('cpq');
});
