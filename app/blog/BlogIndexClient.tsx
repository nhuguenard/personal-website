'use client';

import NextLink from 'next/link';
import { Box, Card, CardContent, Chip, Container, Link, Stack, Typography } from '@mui/material';
import BookCtaButton from '@/components/BookCtaButton';
import { formatPostDate, posts } from '@/lib/posts';

export default function BlogIndexClient() {
  return (
    <Box sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="md">
        <Stack spacing={3} sx={{ mb: { xs: 6, md: 8 } }}>
          <Chip label="Blog" color="secondary" sx={{ alignSelf: 'flex-start' }} />
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            Notes on .NET and SQL systems.
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 400, lineHeight: 1.5 }}>
            How I find what is slowing a system down, and how I decide what to fix first.
          </Typography>
        </Stack>

        <Stack component="ul" spacing={3} sx={{ listStyle: 'none', p: 0, m: 0, mb: { xs: 8, md: 10 } }}>
          {posts.map((post) => (
            <Box component="li" key={post.slug}>
              <Card>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Stack spacing={1.5}>
                    <Typography variant="body2" color="text.secondary" component="time" dateTime={post.date}>
                      {formatPostDate(post.date)}
                    </Typography>
                    <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}>
                      <Link component={NextLink} href={`/blog/${post.slug}`} underline="hover" color="inherit">
                        {post.title}
                      </Link>
                    </Typography>
                    <Typography color="text.secondary">{post.description}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Stack>

        <Card>
          <CardContent sx={{ p: { xs: 3.5, md: 5 } }}>
            <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '1.9rem' } }}>
                Is your system slow or hard to change?
              </Typography>
              <Typography color="text.secondary">
                Book an intro call and tell me what you are seeing. We can work out whether I can help.
              </Typography>
              <BookCtaButton location="blog-index" size="large" />
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
