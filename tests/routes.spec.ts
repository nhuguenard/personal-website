import { test, expect } from '@playwright/test';

for (const [from, to] of [
  ['/experience', '/about'],
  ['/projects', '/work'],
  ['/contact', '/book'],
]) {
  test(`${from} permanently redirects to ${to}`, async ({ request }) => {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()['location']).toMatch(new RegExp(`${to}$`));
  });
}

test('redirect preserves query string', async ({ request }) => {
  const res = await request.get('/contact?utm_source=linkedin', { maxRedirects: 0 });
  expect(res.headers()['location']).toMatch(/\/book\?utm_source=linkedin$/);
});

test('mixed-case old URL ends on /about with 200', async ({ request }) => {
  const res = await request.get('/Experience');
  expect(res.status()).toBe(200);
  expect(res.url()).toMatch(/\/about$/);
});

for (const path of ['/services', '/work', '/book', '/about', '/resume', '/playground']) {
  test(`${path} returns 200`, async ({ request }) => {
    expect((await request.get(path)).status()).toBe(200);
  });
}

test('sitemap contents', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const p of ['/services', '/work', '/book', '/blog']) expect(xml).toContain(p);
  for (const p of ['/experience', '/projects', '/contact', '/playground']) expect(xml).not.toContain(p);
});
