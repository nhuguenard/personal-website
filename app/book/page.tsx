
import type { Metadata } from 'next';
import BookPageClient from './BookPageClient';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Nick Huguenard for staff, principal, architecture-focused software engineering opportunities, consulting, and technical leadership roles.',
  alternates: {
    canonical: '/book',
  },
};

export default function Contact() {
  return <BookPageClient />;
}
