import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import BlogIndexClient from './BlogIndexClient';

const description =
  'Practical writing from Nick Huguenard on .NET and SQL systems: performance, architecture, and finding what to fix first.';

export const metadata: Metadata = pageMetadata({ title: 'Blog', description, path: '/blog' });

export default function BlogPage() {
  return <BlogIndexClient />;
}
