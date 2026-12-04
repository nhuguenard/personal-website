import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

const description =
  'Nick Huguenard is an Independent Consultant and Senior Software Architect with 10+ years in enterprise software: architecture, debugging, and performance.';

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: '/about' },
  openGraph: { title: 'About', description, url: '/about' },
  twitter: { title: 'About', description },
};

export default function About() {
  return <AboutPageClient />;
}
