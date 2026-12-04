import { test, expect } from '@playwright/test';
import { availability, bannedPhrases, offers } from '../lib/site';
import { projects } from '../lib/projects';
import { posts } from '../lib/posts';

const headline = 'I make slow, fragile .NET and SQL systems fast and dependable again.';

test('home h1 is the visible consulting headline', async ({ page }) => {
  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toBeVisible();
  await expect(h1).toHaveText(headline);
  const box = await h1.boundingBox();
  expect(box!.width).toBeGreaterThan(100);
  expect(box!.height).toBeGreaterThan(20);
});

test('hero names the role and offers book + services links, without availability', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.getByTestId('home-hero');
  await expect(hero).toContainText('Independent Consultant');
  await expect(hero.getByRole('link', { name: 'Book an intro call' })).toHaveAttribute('href', '/book');
  await expect(hero.getByRole('link', { name: 'See services' })).toHaveAttribute('href', '/services');
  expect(await hero.innerText()).not.toContain(availability);
  const finalCta = page.getByTestId('home-final-cta');
  await expect(finalCta).toContainText(availability);
  await expect(finalCta.getByRole('link', { name: 'Book an intro call' })).toHaveAttribute('href', '/book');
});

test('home sections appear in order with their content', async ({ page }) => {
  await page.goto('/');
  const ids = ['home-hero', 'home-who', 'home-review', 'home-work', 'home-latest-post', 'home-final-cta'];
  const tops: number[] = [];
  for (const id of ids) {
    const box = await page.getByTestId(id).boundingBox();
    expect(box, id).not.toBeNull();
    tops.push(box!.y);
  }
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);

  const who = page.getByTestId('home-who');
  await expect(who.getByRole('heading', { name: 'Who I help' })).toBeVisible();
  await expect(who).toContainText('.NET');
  await expect(who).toContainText(/established businesses/i);
  await expect(who).toContainText(/startup and SaaS teams/i);

  const review = page.getByTestId('home-review');
  await expect(review).toContainText(offers[0].name);
  await expect(review).toContainText('From $3,000');

  const work = page.getByTestId('home-work');
  for (const p of projects) await expect(work).toContainText(p.title);
  expect(await work.locator('a[href="/work"]').count()).toBeGreaterThan(0);

  const latest = page.getByTestId('home-latest-post');
  await expect(latest.getByRole('link', { name: posts[0].title })).toHaveAttribute(
    'href',
    `/blog/${posts[0].slug}`,
  );
});

test('home page has no banned phrases, stale copy or gradient text', async ({ page }) => {
  await page.goto('/');
  const text = (await page.locator('body').innerText()).toLowerCase();
  for (const phrase of bannedPhrases) expect(text).not.toContain(phrase.toLowerCase());
  for (const stale of ['current focus', 'cpq', 'diagnostic', 'opportunities', 'download resume']) {
    expect(text).not.toContain(stale);
  }
  const clipped = await page.evaluate(() =>
    Array.from(document.body.querySelectorAll('*')).filter((el) => {
      const s = getComputedStyle(el);
      return s.backgroundClip === 'text' || s.getPropertyValue('-webkit-background-clip') === 'text';
    }).length,
  );
  expect(clipped).toBe(0);
});

test('home page metadata and JSON-LD', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Nick Huguenard · Independent Consultant — .NET & SQL Architecture and Performance');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    /Independent Consultant/,
  );
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    /Independent Consultant/,
  );
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(ld.jobTitle).toBe('Independent Consultant');
  for (const phrase of bannedPhrases) {
    expect(ld.description.toLowerCase()).not.toContain(phrase.toLowerCase());
  }
});
