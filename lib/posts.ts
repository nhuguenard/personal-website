export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
};

/** Source of truth for blog listing and metadata. Each post lives at content/blog/<slug>.mdx. Newest first. */
export const posts: PostMeta[] = [
  {
    slug: 'diagnosing-a-slow-dotnet-sql-system',
    title: 'How I diagnose a slow .NET and SQL system',
    description:
      'A practical walkthrough of how I find what is actually making a .NET and SQL Server system slow: start from the symptom, measure first, check the usual suspects, and rank fixes by impact and effort.',
    date: '2026-12-04',
  },
];

export function getPost(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}

/** "2026-12-04" -> "December 4, 2026" (UTC, so server and client agree). */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
