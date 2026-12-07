'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, Container, Divider, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FloatingDockNav from '@/components/floatingMenu';
import { navItems, siteConfig } from '@/lib/site';

const footerLinks = [
  ...navItems,
  { label: 'Book', href: '/book' },
  { label: 'Resume', href: '/resume' },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <SkipLink />

      <Box component="main" id="main-content" sx={{ flex: 1, pb: { xs: 10, md: 12 } }}>
        {children}
      </Box>

      <SiteFooter />

      <FloatingDockNav activePath={pathname} />
    </Box>
  );
}

function SkipLink() {
  return (
    <Box
      component="a"
      href="#main-content"
      sx={{
        position: 'fixed',
        top: 12,
        left: 12,
        zIndex: 9999,
        px: 2,
        py: 1,
        borderRadius: 1,
        bgcolor: 'background.paper',
        color: 'text.primary',
        transform: 'translateY(-150%)',
        transition: 'transform 150ms ease',
        textDecoration: 'none',
        border: '1px solid',
        borderColor: 'divider',
        '&:focus': {
          transform: 'translateY(0)',
        },
      }}
    >
      Skip to content
    </Box>
  );
}

const footerLinkSx = {
  color: 'text.secondary',
  textDecoration: 'none',
  '&:hover': { color: 'primary.main', textDecoration: 'underline' },
} as const;

function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        pt: { xs: 5, md: 6 },
        pb: { xs: 11, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' } }}
            spacing={3}
          >
            <Box>
              <Typography
                component={Link}
                href="/"
                variant="h6"
                sx={{ color: 'text.primary', textDecoration: 'none' }}
              >
                {siteConfig.name}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                {`${siteConfig.role} · .NET & SQL systems architecture and performance`}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1}>
              <SocialButton
                label="LinkedIn"
                href={siteConfig.linkedin}
                icon={<LinkedInIcon fontSize="small" />}
              />
              <SocialButton
                label="GitHub"
                href={siteConfig.github}
                icon={<GitHubIcon fontSize="small" />}
              />
              <SocialButton
                label="Email"
                href={`mailto:${siteConfig.email}`}
                icon={<EmailOutlinedIcon fontSize="small" />}
              />
            </Stack>
          </Stack>

          <Divider />

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' } }}
            spacing={2.5}
          >
            <Stack
              component="ul"
              direction="row"
              sx={{ flexWrap: 'wrap', gap: { xs: 1.5, md: 2.5 }, listStyle: 'none', m: 0, p: 0 }}
            >
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Typography component={Link} href={item.href} variant="body2" sx={footerLinkSx}>
                    {item.label}
                  </Typography>
                </li>
              ))}
            </Stack>

            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} {siteConfig.name}
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

type SocialButtonProps = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

function SocialButton({ label, href, icon }: SocialButtonProps) {
  const external = href.startsWith('http');

  return (
    <Tooltip title={label} arrow>
      <IconButton
        component="a"
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        aria-label={label}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          color: 'text.secondary',
          '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
        }}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );
}
