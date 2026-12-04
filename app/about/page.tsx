import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import AboutPageClient from './AboutPageClient';

const description =
  'Nick Huguenard is an Independent Consultant and Senior Software Architect with 10+ years in enterprise software: architecture, debugging, and performance.';

export const metadata: Metadata = pageMetadata({ title: 'About', description, path: '/about' });

export default function About() {
  return <AboutPageClient />;
}
