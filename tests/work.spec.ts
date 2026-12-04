import { test, expect } from '@playwright/test';
import { bannedPhrases } from '../lib/site';
import { projects } from '../lib/projects';

test('work page has h1 and every project with problem/approach/result', async ({ page }) => {
  await page.goto('/work');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(projects).toHaveLength(3);
  for (const title of [
    'Standardizing CI/CD with reusable GitHub Actions',
    'Refactoring data-heavy processing for performance and clarity',
    'Connecting support tickets into a system-level resolution',
  ]) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  for (const label of ['Problem', 'Approach', 'Result']) {
    await expect(page.getByText(label, { exact: true })).toHaveCount(projects.length);
  }
});

test('work projects contain no metrics', async ({ page }) => {
  await page.goto('/work');
  const text = await page.locator('[data-testid="work-projects"]').innerText();
  expect(text.length).toBeGreaterThan(200);
  expect(text).not.toMatch(/[%×]/);
});

test('work page has CTA, no banned phrases, no stale links', async ({ page }) => {
  await page.goto('/work');
  await expect(page.getByRole('link', { name: 'Book an intro call' }).first()).toBeVisible();
  const text = (await page.locator('body').innerText()).toLowerCase();
  for (const phrase of bannedPhrases) expect(text).not.toContain(phrase.toLowerCase());
  expect(text).not.toContain('diagnostic');
  expect(await page.locator('a[href="/experience"], a[href="/contact"]').count()).toBe(0);
});

test('work page metadata', async ({ page }) => {
  await page.goto('/work');
  await expect(page).toHaveTitle(/^Work/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/work$/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Work');
});
