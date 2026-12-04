'use client';

import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import BookCtaButton from '@/components/BookCtaButton';
import { offers } from '@/lib/site';

const [diagnostic, ...followOns] = offers;

const steps = [
  { title: 'Intro Call', body: 'A 30-minute conversation about your system and what is hurting.' },
  { title: diagnostic.name, body: 'A fixed-scope Diagnostic that ranks what to fix first.' },
  {
    title: 'Implementation or Fractional Architect',
    body: 'Optional follow-on work, scoped per Engagement.',
  },
];

const clients = [
  {
    title: 'Established .NET and SQL business applications',
    body: 'Long-running systems that have become slow, fragile, or hard to change, and need a clear plan before more money goes in.',
  },
  {
    title: 'Startup and SaaS teams',
    body: 'Teams whose .NET and SQL stack is straining under growth and who want an experienced architect to set direction.',
  },
];

export default function ServicesPageClient() {
  return (
    <Box sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ mb: { xs: 8, md: 10 } }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, maxWidth: 780 }}>
            Services
          </Typography>
          <Typography
            variant="h5"
            color="text.secondary"
            sx={{ maxWidth: 760, fontWeight: 400, lineHeight: 1.5 }}
          >
            Start with a fixed-price review of your .NET and SQL system. Continue with
            hands-on Implementation or a Fractional Architect retainer if it makes sense.
          </Typography>
          <Box>
            <BookCtaButton location="services-hero" size="large" />
          </Box>
        </Stack>

        <Card component="section" sx={{ mb: { xs: 8, md: 10 } }}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Stack spacing={3}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 1 }}>
                <Typography variant="h3" component="h2">
                  {diagnostic.name}
                </Typography>
                {diagnostic.priceLabel ? (
                  <Chip label={diagnostic.priceLabel} color="primary" variant="outlined" />
                ) : null}
              </Stack>
              <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
                {diagnostic.summary}
              </Typography>
              <Box component="ul" sx={{ m: 0, pl: 3 }}>
                {diagnostic.details.map((d) => (
                  <Typography component="li" key={d} sx={{ mb: 1 }}>
                    {d}
                  </Typography>
                ))}
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
          After the review
        </Typography>
        <Grid container spacing={3} sx={{ mb: { xs: 8, md: 10 } }}>
          {followOns.map((o) => (
            <Grid key={o.id} size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3.5 }}>
                  <Stack spacing={2}>
                    <Typography variant="h4" component="h3">
                      {o.name}
                    </Typography>
                    <Typography color="text.secondary">{o.summary}</Typography>
                    <Box component="ul" sx={{ m: 0, pl: 3 }}>
                      {o.details.map((d) => (
                        <Typography component="li" key={d} sx={{ mb: 1 }}>
                          {d}
                        </Typography>
                      ))}
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
          How it works
        </Typography>
        <Box
          component="ol"
          aria-label="How it works steps"
          sx={{ listStyle: 'none', m: 0, p: 0, mb: { xs: 8, md: 10 } }}
        >
          <Grid container spacing={3}>
            {steps.map((s, i) => (
              <Grid key={s.title} component="li" size={{ xs: 12, md: 4 }}>
                <Typography variant="overline" color="info.main">
                  Step {i + 1}
                </Typography>
                <Typography variant="h5" component="p" sx={{ mb: 1 }}>
                  {s.title}
                </Typography>
                <Typography color="text.secondary">{s.body}</Typography>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
          Who this is for
        </Typography>
        <Grid container spacing={3} sx={{ mb: { xs: 8, md: 10 } }}>
          {clients.map((c) => (
            <Grid key={c.title} size={{ xs: 12, md: 6 }}>
              <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                {c.title}
              </Typography>
              <Typography color="text.secondary">{c.body}</Typography>
            </Grid>
          ))}
        </Grid>

        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h4" component="h2">
            Not sure which fits?
          </Typography>
          <Typography color="text.secondary">
            Tell me about your system on an Intro Call and we will decide the next step together.
          </Typography>
          <BookCtaButton location="services-footer" size="large" />
        </Stack>
      </Container>
    </Box>
  );
}
