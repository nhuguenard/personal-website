import type { MetadataRoute } from 'next';
import { navItems, siteConfig } from '@/lib/site';
import { posts } from '@/lib/posts';

const extraRoutes = ['/book', '/resume'];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navItems.map((i) => i.href), ...extraRoutes];
  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: path === '/' ? siteConfig.url : `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }));
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));
  return [...pages, ...postEntries];
}
