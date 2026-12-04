import type { Metadata } from 'next';

export const siteName = 'Nick Huguenard';
export const siteTitle = 'Nick Huguenard | Independent Consultant';
export const siteDescription =
  'Independent Consultant for .NET and SQL systems architecture and performance. Fixed-scope Performance & Architecture Reviews, Implementation, and Fractional Architect work.';

export const ogImages = [
  { url: '/opengraph-image', width: 1200, height: 630, alt: siteTitle },
];
export const twitterImages = ['/opengraph-image'];

// Next does not deep-merge openGraph/twitter between layout and pages, so every
// page must carry the shared fields itself.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = 'website',
  extra,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
  extra?: { publishedTime?: string };
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: 'en_US',
      images: ogImages,
      ...(type === 'article'
        ? { type: 'article' as const, ...extra }
        : { type: 'website' as const }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: twitterImages,
    },
  };
}
