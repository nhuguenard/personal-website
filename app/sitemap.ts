import type { MetadataRoute } from 'next';
import { navItems, siteConfig } from '@/lib/site';

const extraRoutes = ['/book', '/resume'];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navItems.map((i) => i.href), ...extraRoutes];
  return paths.map((path) => ({
    url: path === '/' ? siteConfig.url : `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }));
}
