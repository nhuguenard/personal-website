import type { Metadata } from 'next';
import WorkPageClient from './WorkPageClient';

const description =
  'Selected projects from Nick Huguenard, framed as problem, approach, and result: CI/CD standardization, data-heavy performance refactoring, and system-level support resolution.';

export const metadata: Metadata = {
  title: 'Work',
  description,
  alternates: { canonical: '/work' },
  openGraph: { title: 'Work', description, url: '/work' },
  twitter: { title: 'Work', description },
};

export default function WorkPage() {
  return <WorkPageClient />;
}
