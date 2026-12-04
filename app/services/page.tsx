import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ServicesPageClient from './ServicesPageClient';

const description =
  'A fixed-price Performance & Architecture Review of your .NET and SQL system, with Implementation or a Fractional Architect retainer to follow.';

export const metadata: Metadata = pageMetadata({ title: 'Services', description, path: '/services' });

export default function ServicesPage() {
  return <ServicesPageClient />;
}
