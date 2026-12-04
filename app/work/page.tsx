import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import WorkPageClient from './WorkPageClient';

const description =
  'Selected projects from Nick Huguenard, framed as problem, approach, and result: CI/CD standardization, data-heavy performance refactoring, and system-level support resolution.';

export const metadata: Metadata = pageMetadata({ title: 'Work', description, path: '/work' });

export default function WorkPage() {
  return <WorkPageClient />;
}
