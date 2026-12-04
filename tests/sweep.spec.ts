import { test, expect } from '@playwright/test';
import { bannedPhrases } from '../lib/site';

const paths = ['/', '/services', '/work', '/about', '/blog', '/book', '/resume'];

for (const path of paths) {
  test(`sweep ${path}`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);

    const attr = (sel: string) => page.locator(sel).first().getAttribute('content');
    const title = await page.title();
    const parts = [
      await page.locator('body').innerText(),
      title,
      (await attr('meta[name="description"]')) ?? '',
      (await attr('meta[property="og:title"]')) ?? '',
      (await attr('meta[property="og:description"]')) ?? '',
    ];
    const text = parts.join('\n').toLowerCase();

    for (const p of bannedPhrases) expect(text, `banned: ${p}`).not.toContain(p.toLowerCase());
    expect(parts.join('\n'), 'offer must not be called "Diagnostic"').not.toMatch(/\bDiagnostic\b/);
    expect(title).toBeTruthy();
    if (path === '/')
      expect(title).toBe('Nick Huguenard · Independent Consultant — .NET & SQL Architecture and Performance');
    expect((await attr('meta[property="og:image"]')) ?? '').not.toBe('');
    expect(await attr('meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(parts[2]).toBeTruthy();

    const clipped = await page.evaluate(() =>
      Array.from(document.querySelectorAll('*')).some((el) => {
        const s = getComputedStyle(el) as CSSStyleDeclaration & { webkitBackgroundClip?: string };
        return s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text';
      }),
    );
    expect(clipped).toBe(false);

    expect(await page.locator('a[href="/book"]').count()).toBeGreaterThan(0);
  });
}

test('opengraph image is a png', async ({ request }) => {
  const res = await request.get('/opengraph-image');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
});

test('root layout metadata (inherited by a 404 page; its own title is the default 404 one)', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  const get = (sel: string) => page.locator(sel).first().getAttribute('content');
  const desc = (await get('meta[name="description"]')) ?? '';
  const ogTitle = (await get('meta[property="og:title"]')) ?? '';
  expect(desc).toContain('Independent Consultant');
  expect(ogTitle).toBe('Nick Huguenard | Independent Consultant');
  const all = `${desc} ${ogTitle} ${(await get('meta[property="og:description"]')) ?? ''}`.toLowerCase();
  for (const p of bannedPhrases) expect(all).not.toContain(p.toLowerCase());
});
