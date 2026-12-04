import type { Metadata } from 'next';
import ServicesPageClient from './ServicesPageClient';

const description =
  'A fixed-price Performance & Architecture Review of your .NET and SQL system, with Implementation or a Fractional Architect retainer to follow.';

export const metadata: Metadata = {
  title: 'Services',
  description,
  alternates: {
    canonical: '/services',
  },
  openGraph: { title: 'Services', description, url: '/services' },
  twitter: { title: 'Services', description },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
