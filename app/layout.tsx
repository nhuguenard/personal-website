import * as React from 'react';
import type { Metadata } from 'next';
import { Geist, Inter } from 'next/font/google';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

import ThemeRegistry from '@/components/ThemeRegistry';
import SiteShell from '@/components/SiteShell';
import { Analytics } from "@vercel/analytics/next"

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteTitle = 'Nick Huguenard | Independent Consultant';
const siteDescription =
  'Independent Consultant for .NET and SQL systems architecture and performance. Fixed-scope Performance & Architecture Reviews, Implementation, and Fractional Architect work.';

export const metadata: Metadata = {
  metadataBase: new URL('https://nickhuguenard.com'),
  title: {
    default: siteTitle,
    template: '%s | Nick Huguenard',
  },
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: 'https://nickhuguenard.com',
    siteName: 'Nick Huguenard',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Analytics/>
        <InitColorSchemeScript attribute="data" defaultMode="dark" />

        <ThemeRegistry>
          <SiteShell>{children}</SiteShell>
        </ThemeRegistry>
      </body>
    </html>
  );
}