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
    expect(text, 'public copy must not say "Diagnostic"').not.toContain('diagnostic');
    expect(title).toBeTruthy();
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
