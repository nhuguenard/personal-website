'use client';

import * as React from 'react';
import NextLink from 'next/link';
import { Box, Button, Container, Grid, Link, Stack, Typography } from '@mui/material';
import BookCtaButton from '@/components/BookCtaButton';
import { availability, offers, siteConfig } from '@/lib/site';
import { projects } from '@/lib/projects';
import { formatPostDate, posts } from '@/lib/posts';

const review = offers[0];
const latestPost = posts[0];

const clientTypes = [
  {
    title: 'Established businesses',
    body: 'You run a C#/.NET and SQL business application that has become slow, fragile, or hard to change, and you want a clear plan before spending more on it.',
  },
  {
    title: 'Startup and SaaS teams',
    body: 'Your product is growing and your team needs senior architecture help: someone to find the weak points and set technical direction.',
  },
];

export default function HomePageClient() {
  return (
    <Box sx={{ pb: { xs: 10, md: 14 } }}>
      <Hero />
      <HomeSection testId="home-who" title="Who I help">
        <Grid container spacing={{ xs: 4, md: 5 }}>
          {clientTypes.map((c) => (
            <Grid key={c.title} size={{ xs: 12, sm: 6 }}>
              <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                {c.title}
              </Typography>
              <Typography color="text.secondary">{c.body}</Typography>
            </Grid>
          ))}
        </Grid>
      </HomeSection>

      <HomeSection testId="home-review" title="Where to start">
        <Box
          sx={{
            border: 1,
            borderColor: 'divider',
            borderRadius: 3,
            p: { xs: 3, md: 4 },
          }}
        >
          <Stack spacing={2}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              sx={{ justifyContent: 'space-between', alignItems: { sm: 'baseline' }, gap: 1 }}
            >
              <Typography variant="h4" component="h3">
                {review.name}
              </Typography>
              {review.priceLabel ? (
                <Typography variant="h6" component="p" color="primary" sx={{ whiteSpace: 'nowrap' }}>
                  {review.priceLabel}
                </Typography>
              ) : null}
            </Stack>
            <Typography color="text.secondary" sx={{ maxWidth: 620 }}>
              A fixed-scope look at your .NET and SQL system. You get a written report that ranks
              what to fix first by impact and effort, and a walkthrough of it with me.
            </Typography>
            <Box>
              <Button component={NextLink} href="/services" variant="text" sx={{ px: 0 }}>
                What the review includes
              </Button>
            </Box>
          </Stack>
        </Box>
      </HomeSection>

      <HomeSection testId="home-work" title="Selected work">
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {projects.map((p) => (
            <Box
              component="li"
              key={p.title}
              sx={{ py: 2.5, borderBottom: 1, borderColor: 'divider', '&:first-of-type': { pt: 0 } }}
            >
              <Typography variant="h6" component="h3" sx={{ mb: 0.5 }}>
                <Link component={NextLink} href="/work" underline="hover" color="inherit">
                  {p.title}
                </Link>
              </Typography>
              <Typography color="text.secondary">{p.context}</Typography>
            </Box>
          ))}
        </Box>
        <Button component={NextLink} href="/work" variant="text" sx={{ mt: 2, px: 0 }}>
          Read how each one went
        </Button>
      </HomeSection>

      <HomeSection testId="home-latest-post" title="Latest post">
        <Stack spacing={1}>
          <Typography variant="body2" color="text.secondary" component="time" dateTime={latestPost.date}>
            {formatPostDate(latestPost.date)}
          </Typography>
          <Typography variant="h5" component="h3">
            <Link component={NextLink} href={`/blog/${latestPost.slug}`} underline="hover" color="inherit">
              {latestPost.title}
            </Link>
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
            {latestPost.description}
          </Typography>
        </Stack>
      </HomeSection>

      <HomeSection testId="home-final-cta" title="Talk it through">
        <Stack spacing={2.5} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h5" component="p" sx={{ fontWeight: 500, maxWidth: 640 }}>
            Tell me what your system is doing and where it hurts. We&apos;ll work out on a short
            intro call whether I can help.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
            {availability}
          </Typography>
          <BookCtaButton location="home-footer" size="large" />
        </Stack>
      </HomeSection>
    </Box>
  );
}

function Hero() {
  return (
    <Box component="section" data-testid="home-hero" sx={{ pt: { xs: 10, md: 16 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ maxWidth: 900 }}>
          <Typography color="text.secondary" sx={{ fontWeight: 500 }}>
            {siteConfig.name}, {siteConfig.role}
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4.25rem' }, lineHeight: 1.08 }}
          >
            I make slow, fragile .NET and SQL systems fast and dependable again.
          </Typography>
          <Typography
            variant="h5"
            component="p"
            color="text.secondary"
            sx={{ maxWidth: 680, fontWeight: 400, lineHeight: 1.55 }}
          >
            I&apos;m Nick Huguenard, an independent consultant and software architect. I help
            established businesses and growing SaaS teams find what&apos;s slowing their systems
            down, and fix it.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
            <BookCtaButton location="home-hero" size="large" />
            <Button component={NextLink} href="/services" variant="outlined" size="large">
              See services
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

function HomeSection({
  testId,
  title,
  children,
}: {
  testId: string;
  title: string;
  children: React.ReactNode;
}) {
  const headingId = `${testId}-heading`;
  return (
    <Container component="section" maxWidth="lg" data-testid={testId} aria-labelledby={headingId}>
      <Grid
        container
        spacing={{ xs: 3, md: 6 }}
        sx={{ borderTop: 1, borderColor: 'divider', py: { xs: 6, md: 8 } }}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography id={headingId} variant="h4" component="h2">
            {title}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>{children}</Grid>
      </Grid>
    </Container>
  );
}
