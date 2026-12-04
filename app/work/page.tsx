import type { Metadata } from 'next';
import WorkPageClient from './WorkPageClient';

export const metadata: Metadata = {
  title: 'Projects & Case Studies',
  alternates: { canonical: '/work' },
  description:
    'Selected project and case study examples from Nick Huguenard, including CI/CD automation, performance refactoring, system debugging, technical leadership, and enterprise software architecture.',
};

export default function WorkPage() {
  return <WorkPageClient />;
}