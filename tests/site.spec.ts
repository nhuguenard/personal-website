import { test, expect } from '@playwright/test';
import {
  siteConfig,
  primaryCta,
  navItems,
  offers,
  availability,
  bannedPhrases,
} from '../lib/site';

test('nav items', () => {
  expect(navItems.map((i) => i.label)).toEqual(['Home', 'Services', 'Work', 'About', 'Blog']);
});

test('primary CTA', () => {
  expect(primaryCta).toEqual({ label: 'Book an intro call', href: '/book' });
});

test('offers', () => {
  expect(offers.map((o) => o.id)).toEqual(['diagnostic', 'implementation', 'fractional-architect']);
  expect(offers.filter((o) => o.priceLabel).map((o) => o.priceLabel)).toEqual(['From $3,000']);
  expect(offers[0].name).toBe('Performance & Architecture Review');
});

test('no banned phrases in content', () => {
  const text = JSON.stringify({ siteConfig, offers, availability }).toLowerCase();
  for (const p of bannedPhrases) expect(text).not.toContain(p.toLowerCase());
});
