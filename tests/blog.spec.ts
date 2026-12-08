import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { bannedPhrases } from '../lib/site';
import { posts, getPost } from '../lib/posts';

const contentDir = path.join(__dirname, '..', 'content', 'blog');
const firstSlug = 'diagnosing-a-slow-dotnet-sql-system';

test('registry and content/blog files match one-to-one', () => {
  expect(posts.length).toBeGreaterThan(0);
  const files = fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
  for (const post of posts) expect(files).toContain(post.slug);
  for (const slug of files) expect(getPost(slug), `registry entry for ${slug}`).toBeDefined();
  for (const post of posts) expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  const dates = posts.map((p) => p.date);
  expect([...dates].sort().reverse()).toEqual(dates);
});

test('/blog lists every post as a link', async ({ page }) => {
  await page.goto('/blog');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  for (const post of posts) {
    await expect(page.getByRole('link', { name: post.title })).toHaveAttribute(
      'href',
      `/blog/${post.slug}`,
    );
  }
  await expect(page.getByRole('link', { name: 'Book an intro call' }).first()).toBeVisible();
  await expect(page).toHaveTitle(/^Blog/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/blog$/);
});

test('first post renders with registry title and ends with the CTA', async ({ page }) => {
  const res = await page.goto(`/blog/${firstSlug}`);
  expect(res?.status()).toBe(200);
  const meta = getPost(firstSlug)!;
  expect(meta.title).toBe('How I diagnose a slow .NET and SQL system');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(meta.title);
  const article = page.locator('article');
  const lastLink = article.getByRole('link').last();
  await expect(lastLink).toHaveText('Book an intro call');
  await expect(lastLink).toHaveAttribute('href', '/book');
  await expect(page).toHaveTitle(new RegExp(`^${meta.title.replace(/[.]/g, '\\.')}`));
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    new RegExp(`/blog/${firstSlug}$`),
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', meta.title);
});

for (const post of posts) {
  test(`${post.slug} copy follows the content rules`, async ({ page }) => {
    await page.goto(`/blog/${post.slug}`);
    const text = await page.locator('body').innerText();
    const lower = text.toLowerCase();
    for (const phrase of bannedPhrases) expect(lower).not.toContain(phrase.toLowerCase());
    for (const word of ['diagnostic', 'audit', 'freelancer', 'discovery call', 'maplarge', 'configit']) {
      expect(lower).not.toContain(word);
    }
    expect(text).toContain('Performance & Architecture Review');
    expect(text).not.toMatch(/\d\s?%/);
    const words = (await page.locator('[data-testid="post-body"]').innerText()).split(/\s+/).filter(Boolean);
    expect(words.length).toBeGreaterThanOrEqual(900);
    expect(words.length).toBeLessThanOrEqual(1500);
  });
}

test('unknown blog slug returns 404', async ({ page }) => {
  const res = await page.goto('/blog/does-not-exist');
  expect(res?.status()).toBe(404);
});

test('sitemap includes every post', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml).toContain('/blog</loc>');
  for (const post of posts) expect(xml).toContain(`/blog/${post.slug}`);
});
