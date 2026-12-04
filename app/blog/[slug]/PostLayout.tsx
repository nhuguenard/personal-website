'use client';

import * as React from 'react';
import NextLink from 'next/link';
import { Box, Card, CardContent, Container, Link, Stack, Typography } from '@mui/material';
import BookCtaButton from '@/components/BookCtaButton';
import { formatPostDate, type PostMeta } from '@/lib/posts';

export default function PostLayout({ post, children }: { post: PostMeta; children: React.ReactNode }) {
  return (
    <Box sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="md">
        <Box component="article" sx={{ maxWidth: 720, mx: 'auto' }}>
          <Stack component="header" spacing={2} sx={{ mb: { xs: 5, md: 6 } }}>
            <Link component={NextLink} href="/blog" underline="hover" color="text.secondary" variant="body2">
              Blog
            </Link>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3rem' } }}>
              {post.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="time" dateTime={post.date}>
              {formatPostDate(post.date)} · Nick Huguenard
            </Typography>
          </Stack>

          <Box data-testid="post-body">{children}</Box>

          <Card component="aside" sx={{ mt: { xs: 6, md: 8 } }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
                <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.4rem', md: '1.6rem' } }}>
                  Want this done for your system?
                </Typography>
                <Typography color="text.secondary">
                  Book an intro call and tell me what you are seeing. If a Performance &amp; Architecture
                  Review is a fit, we can scope it on the call.
                </Typography>
                <BookCtaButton location="blog-post" size="large" />
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
