'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import BookCtaButton from '@/components/BookCtaButton';
import { roles, type Role } from '@/lib/experience';

const principles = [
  'Understand the system before changing it.',
  'Prefer clarity over cleverness.',
  'Optimize where it matters most.',
  'Build for maintainability, not just delivery.',
  'Use AI as leverage, not as a substitute for judgment.',
];

export default function About() {
  return (
    <Box sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} sx={{ mb: { xs: 8, md: 10 }, alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={3}>
              <Chip label="About" color="secondary" sx={{ alignSelf: 'flex-start' }} />
              <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' }, maxWidth: 760 }}>
                Independent Consultant and software architect.
              </Typography>
              <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 760, fontWeight: 400, lineHeight: 1.5 }}>
                I’m Nick Huguenard. I have spent 10+ years in enterprise software: architecture, debugging
                hard problems, and making slow or fragile systems dependable. I work with a small number of
                Clients on scoped Engagements, starting with a Performance &amp; Architecture Review.
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card>
              <CardContent sx={{ p: 3.5 }}>
                <Stack spacing={3} sx={{ alignItems: 'center' }}>
                  <Avatar
                    src="/headshot.jpg"
                    alt="Nick Huguenard"
                    sx={{ width: 128, height: 128, fontSize: '2.5rem', bgcolor: 'primary.main' }}
                  >
                    NH
                  </Avatar>
                  <Stack spacing={1} sx={{ textAlign: 'center' }}>
                    <Typography variant="h4">Nick Huguenard</Typography>
                    <Typography color="text.secondary">
                      Senior Software Architect, MapLarge
                    </Typography>
                  </Stack>
                  <Divider flexItem />
                  <Stack spacing={1.25} sx={{ width: '100%' }}>
                    <InfoRow label="Experience" value="10+ years" />
                    <InfoRow label="Primary stack" value="C#, .NET, SQL, React, TypeScript" />
                    <InfoRow label="Focus areas" value="Architecture, debugging, performance" />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={6} sx={{ mb: { xs: 8, md: 10 } }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h2">How I work</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2.5}>
              <Typography color="text.secondary">
                My background is strongest in full-stack enterprise software with deep business logic, heavy
                integration requirements, and real operational complexity. I do my best work when the problem
                is not perfectly defined at the start: understanding how a system actually behaves, finding
                root causes, and designing fixes that last.
              </Typography>
              <Stack spacing={1.5} component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
                {principles.map((item) => (
                  <Stack component="li" key={item} direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
                    <Box sx={{ mt: '9px', width: 6, height: 6, borderRadius: '50%', bgcolor: 'text.secondary', flexShrink: 0 }} />
                    <Typography color="text.secondary">{item}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ mb: { xs: 8, md: 10 } }}>
          <Typography variant="h2" sx={{ mb: 4 }}>Experience</Typography>
          <Stack spacing={3} component="ol" sx={{ m: 0, p: 0, listStyle: 'none' }} aria-label="Experience timeline">
            {roles.map((role) => (
              <RoleCard key={`${role.company}-${role.role}-${role.dates}`} role={role} />
            ))}
          </Stack>
          <Button component={Link} href="/resume" variant="outlined" sx={{ mt: 4 }}>
            See the full resume
          </Button>
        </Box>

        <Card>
          <CardContent sx={{ p: { xs: 3.5, md: 5 } }}>
            <Stack spacing={2.5} sx={{ alignItems: 'flex-start' }}>
              <Typography variant="h3">Have a system that needs a second look?</Typography>
              <Typography color="text.secondary">
                A short Intro Call is the easiest way to find out whether I can help.
              </Typography>
              <BookCtaButton location="about-footer" size="large" />
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <Card component="li" variant="outlined">
      <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Avatar sx={{ width: 44, height: 44, bgcolor: 'action.hover', color: 'text.primary' }}>
              {role.logo ? (
                <Box sx={{ position: 'relative', width: 34, height: 34, borderRadius: '50%', overflow: 'hidden' }}>
                  <Image src={role.logo} alt="" fill sizes="34px" style={{ objectFit: 'contain' }} />
                </Box>
              ) : (
                role.company.charAt(0)
              )}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h5" component="h3">{role.role}</Typography>
              <Typography color="text.secondary">
                {role.company} • {role.dates}
              </Typography>
            </Box>
          </Stack>
          <Typography color="text.secondary">{role.summary}</Typography>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {role.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" variant="outlined" />
            ))}
          </Stack>
          {role.highlights.length > 0 ? (
          <Stack component="ul" spacing={0.75} sx={{ m: 0, pl: 2.5 }}>
            {role.highlights.map((h) => (
              <Typography component="li" variant="body2" color="text.secondary" key={h} sx={{ lineHeight: 1.65 }}>
                {h}
              </Typography>
            ))}
          </Stack>
          ) : null}
        </Stack>
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="body2" sx={{ textAlign: 'right' }}>{value}</Typography>
    </Stack>
  );
}
