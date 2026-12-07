import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import BookPageClient from './BookPageClient';

const description =
  'Book a 30-minute intro call with Nick Huguenard, an Independent Consultant for .NET and SQL systems architecture and performance.';

export const metadata: Metadata = pageMetadata({ title: 'Book an intro call', description, path: '/book' });

export default function Book() {
  return <BookPageClient />;
}
