'use client';

import Link from 'next/link';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import BookCtaButton from '@/components/BookCtaButton';
import { projects, type Project } from '@/lib/projects';

export default function WorkPageClient() {
  return (
    <Box sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ mb: { xs: 6, md: 8 } }}>
          <Chip label="Work" color="secondary" sx={{ alignSelf: 'flex-start' }} />
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' }, maxWidth: 820 }}>
            How I approach hard engineering problems.
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 760, fontWeight: 400, lineHeight: 1.5 }}>
            Three projects from enterprise software, each shown as the problem, how I approached it,
            and what changed.
          </Typography>
        </Stack>

        <Stack spacing={4} data-testid="work-projects" sx={{ mb: { xs: 8, md: 10 } }}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </Stack>

        <Card>
          <CardContent sx={{ p: { xs: 3.5, md: 5 } }}>
            <Grid container spacing={4} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={1.5}>
                  <Typography variant="h3">Have a system like this?</Typography>
                  <Typography color="text.secondary">
                    Book an intro call and we can talk through what is slow, fragile, or unclear
                    in your system and whether I can help.
                  </Typography>
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack direction={{ xs: 'column', sm: 'row', md: 'column' }} spacing={2}>
                  <BookCtaButton location="work-footer" size="large" />
                  <Button component={Link} href="/about" variant="outlined" size="large">
                    About Nick
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4.5 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={2}>
              <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '1.9rem' } }}>
                {project.title}
              </Typography>
              <Typography color="text.secondary">{project.context}</Typography>
              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                {project.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" variant="outlined" />
                ))}
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={3}>
              <Section label="Problem" body={project.problem} />
              <Section label="Approach" body={project.approach} />
              <Section label="Result" body={project.result} />
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

function Section({ label, body }: { label: string; body: string }) {
  return (
    <Box>
      <Typography
        variant="overline"
        component="h3"
        color="text.secondary"
        sx={{ display: 'block', mb: 0.5 }}
      >
        {label}
      </Typography>
      <Typography>{body}</Typography>
    </Box>
  );
}
