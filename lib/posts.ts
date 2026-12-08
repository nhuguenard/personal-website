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
    slug: 'ef-core-performance-traps',
    title: 'The EF Core performance traps I check first',
    description:
      'N+1 queries, over-fetching, unbounded lists, cartesian joins and type mismatches: the EF Core performance traps I look for first, and how to fix them.',
    date: '2026-12-08',
  },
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
