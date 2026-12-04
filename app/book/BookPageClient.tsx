'use client';

import * as React from 'react';
import Link from 'next/link';
import { useActionState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { sendContactEmail } from '@/app/actions/sendEmail';
import TurnstileWidget from '@/components/TurnstileWidget';
import CalEmbed from '@/components/CalEmbed';
import { availability, siteConfig } from '@/lib/site';
import { trackConversion } from '@/lib/analytics';

const initialState = {
  success: false,
  message: '',
  fieldErrors: {},
};

export default function BookPageClient() {
  return (
    <Box sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, maxWidth: 780 }}
          >
            Book an intro call
          </Typography>

          <Typography
            variant="h5"
            color="text.secondary"
            sx={{ maxWidth: 760, fontWeight: 400, lineHeight: 1.5 }}
          >
            A 30-minute Intro Call to talk through your .NET and SQL system, see
            whether a Performance &amp; Architecture Review is the right next step,
            and decide how we would work together.
          </Typography>
        </Stack>

        <Stack spacing={3} sx={{ mb: { xs: 8, md: 10 } }}>
          <CalEmbed calLink={siteConfig.calLink} />
          <Typography color="text.secondary">
            When you book, the form asks: What system, and what&apos;s hurting?
            A sentence or two is plenty.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
            {availability}
          </Typography>
        </Stack>

        <Typography variant="h4" sx={{ mb: 3 }}>
          Prefer to write?
        </Typography>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card>
              <CardContent sx={{ p: 3.5 }}>
                <Stack spacing={2.5}>
                  <Typography variant="overline" color="info.main">
                    Direct contact
                  </Typography>

                  <ContactRow
                    icon={<EmailRoundedIcon fontSize="small" />}
                    label="Email"
                    value={siteConfig.email}
                    href={`mailto:${siteConfig.email}`}
                  />

                  <ContactRow
                    icon={<LinkedInIcon fontSize="small" />}
                    label="LinkedIn"
                    value="linkedin.com/in/nickhuguenard"
                    href={siteConfig.linkedin}
                  />

                  <ContactRow
                    icon={<GitHubIcon fontSize="small" />}
                    label="GitHub"
                    value="github.com/nhuguenard"
                    href={siteConfig.github}
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <ContactForm />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

type ContactRowProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
};

function ContactRow({ icon, label, value, href }: ContactRowProps) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }} >
      <Box
        sx={(theme) => ({
          width: 40,
          height: 40,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'info.main',
          backgroundColor: 'action.hover',
          border: `1px solid ${theme.palette.divider}`,
        })}
      >
        {icon}
      </Box>

      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
          {label}
        </Typography>
        <Typography
          component={Link}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          sx={{
            textDecoration: 'none',
            color: 'text.primary',
            '&:hover': { color: 'info.main' },
          }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

function ContactForm() {
  const [turnstileToken, setTurnstileToken] = React.useState('');
  const [state, formAction, pending] = useActionState(sendContactEmail, initialState);
  const trackedSuccess = React.useRef(false);
  React.useEffect(() => {
    if (state.success && !trackedSuccess.current) {
      trackedSuccess.current = true;
      trackConversion('contact_form_submitted');
    }
    if (!state.success) trackedSuccess.current = false;
  }, [state]);
  const handleTurnstileExpire = React.useCallback(() => {
    setTurnstileToken('');
  }, []);
  return (
    <Stack component="form" action={formAction} spacing={2.5} sx={{ position: 'relative' }}>
      <Stack spacing={1}>
        <Typography variant="overline" color="info.main">
          Send a message
        </Typography>
        <Typography variant="h4">Send a note</Typography>
        <Typography color="text.secondary">
          Tell me about the system and what is hurting. I reply by email.
        </Typography>
      </Stack>

      {state.message ? (
        <Alert severity={state.success ? 'success' : 'error'}>
          {state.message}
        </Alert>
      ) : null}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            required
            name="name"
            label="Name"
            error={Boolean((state.fieldErrors)?.name?.length)}
            helperText={(state.fieldErrors)?.name?.[0]}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            required
            name="email"
            type="email"
            label="Email"
            error={Boolean((state.fieldErrors)?.email?.length)}
            helperText={(state.fieldErrors)?.email?.[0]}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            name="company"
            label="Company"
            error={Boolean((state.fieldErrors)?.company?.length)}
            helperText={(state.fieldErrors)?.company?.[0]}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            required
            name="message"
            label="Message"
            multiline
            minRows={6}
            error={Boolean((state.fieldErrors)?.message?.length)}
            helperText={(state.fieldErrors)?.message?.[0]}
          />
        </Grid>
      </Grid>

      <Box
        sx={{
          position: 'absolute',
          left: '-9999px',
          width: 1,
          height: 1,
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <TextField
          tabIndex={-1}
          autoComplete="off"
          name="website"
          label="Website"
        />
      </Box>

      <input type="hidden" name="turnstileToken" value={turnstileToken} />

      <TurnstileWidget
        onVerify={setTurnstileToken}
        onExpire={handleTurnstileExpire}
        theme="auto"
      />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          endIcon={<SendRoundedIcon />}
          disabled={pending || !turnstileToken}
        >
          {pending ? 'Sending...' : 'Send Message'}
        </Button>
        <Button component={Link} href="mailto:huguenardnr@gmail.com" variant="outlined" color="primary">
          Email Directly
        </Button>
      </Stack>
    </Stack>
  );
}
