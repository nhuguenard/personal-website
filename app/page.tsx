import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';
import JsonLd from '@/components/JsonLd';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nick Huguenard',
  url: 'https://nickhuguenard.com',
  jobTitle: 'Independent Consultant',
  description:
    'Independent consultant and software architect who helps established businesses and SaaS teams make slow, fragile C#/.NET and SQL systems fast and dependable again.',
  knowsAbout: [
    'C#',
    '.NET',
    'SQL',
    'React',
    'TypeScript',
    'System Architecture',
    'Performance Optimization',
    'Enterprise Software',
    'Debugging',
    'CI/CD',
  ],
  sameAs: [
    'https://www.linkedin.com/in/nickhuguenard',
    'https://github.com/nhuguenard',
  ],
};

const title = 'Independent Consultant · .NET & SQL Architecture and Performance';
const description =
  'Nick Huguenard is an independent consultant and software architect. He helps established businesses and growing SaaS teams find what is slowing their .NET and SQL systems down, and fix it.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/' },
  twitter: { title, description },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <HomePageClient />
    </>
  );
}