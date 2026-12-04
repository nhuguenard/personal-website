import type { Metadata } from 'next';
import BlogIndexClient from './BlogIndexClient';

const description =
  'Practical writing from Nick Huguenard on .NET and SQL systems: performance, architecture, and finding what to fix first.';

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog' },
  openGraph: { title: 'Blog', description, url: '/blog' },
  twitter: { title: 'Blog', description },
};

export default function BlogPage() {
  return <BlogIndexClient />;
}
