import type { Metadata } from 'next';
import BookPageClient from './BookPageClient';

const description =
  'Book a 30-minute Intro Call with Nick Huguenard, an Independent Consultant for .NET and SQL systems architecture and performance.';

export const metadata: Metadata = {
  title: 'Book an intro call',
  description,
  alternates: {
    canonical: '/book',
  },
  openGraph: { title: 'Book an intro call', description, url: '/book' },
  twitter: { title: 'Book an intro call', description },
};

export default function Book() {
  return <BookPageClient />;
}
