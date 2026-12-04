'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useColorScheme, useTheme } from '@mui/material/styles';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { Box, IconButton, Paper, Stack, Tooltip, useMediaQuery } from '@mui/material';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { navItems, primaryCta } from '@/lib/site';
import BookCtaButton from '@/components/BookCtaButton';

const navIcons: Record<string, React.ReactNode> = {
  '/': <HomeOutlinedIcon fontSize="small" />,
  '/services': <HandymanOutlinedIcon fontSize="small" />,
  '/work': <WorkOutlineOutlinedIcon fontSize="small" />,
  '/about': <PersonOutlineOutlinedIcon fontSize="small" />,
  '/blog': <ArticleOutlinedIcon fontSize="small" />,
};

// Below `md` the dock is icon-only; from `md` up it shows text labels.
const iconOnly = { xs: 'flex', md: 'none' } as const;
const labelOnly = { xs: 'none', md: 'inline' } as const;
const itemSize = { xs: 40, sm: 44 };

// CSS-variable colours so they follow the active colour scheme (with
// `cssVariables`, `theme.palette` in sx callbacks is always the light palette).
const activeBg = 'rgba(var(--mui-palette-primary-mainChannel) / 0.12)';
const hoverBg = 'rgba(var(--mui-palette-text-primaryChannel) / 0.06)';
const focusRing = '2px solid var(--mui-palette-primary-main)';

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

type FloatingDockNavProps = {
  activePath?: string;
};

export default function FloatingDockNav({ activePath }: FloatingDockNavProps) {
  const theme = useTheme();
  const currentPath = usePathname();
  const pathname = activePath ?? currentPath;
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });
  const hideOnScroll = useScrollTrigger({ disableHysteresis: false, threshold: 96 });
  const hidden = hideOnScroll && isMobile;

  return (
    <Box
      component="nav"
      aria-label="Primary navigation"
      sx={{
        position: 'fixed',
        left: '50%',
        bottom: { xs: 12, sm: 20 },
        transform: `translateX(-50%) translateY(${hidden ? '88px' : '0px'})`,
        opacity: hidden ? 0 : 1,
        zIndex: theme.zIndex.appBar + 20,
        transition: 'transform 220ms ease, opacity 220ms ease',
        px: { xs: 1, sm: 2 },
        width: '100%',
        maxWidth: 'fit-content',
        pointerEvents: 'none',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          pointerEvents: 'auto',
          borderRadius: 999,
          px: { xs: 0.5, sm: 0.75 },
          py: 0.5,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 6px 24px rgba(0 0 0 / 0.08)',
          ...theme.applyStyles('dark', { boxShadow: '0 6px 24px rgba(0 0 0 / 0.35)' }),
        }}
      >
        <Stack direction="row" spacing={{ xs: 0.25, md: 0.5 }} sx={{ alignItems: 'center' }}>
          {navItems.map((item) => (
            <DockLink
              key={item.href}
              label={item.label}
              href={item.href}
              icon={navIcons[item.href]}
              active={isActive(pathname, item.href)}
            />
          ))}

          <BookCtaButton
            location="dock"
            aria-label={primaryCta.label}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              height: itemSize,
              minWidth: itemSize,
              px: { xs: 0, md: 2 },
              ml: { xs: 0.25, md: 1 },
              borderRadius: 999,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              fontWeight: 600,
              fontSize: '0.875rem',
              lineHeight: 'inherit',
              textTransform: 'none',
              boxShadow: 'none',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              transition: 'background-color 150ms ease',
              '&:hover': { bgcolor: 'primary.dark', boxShadow: 'none' },
              '&:focus-visible': {
                outline: focusRing,
                outlineOffset: 3,
              },
            }}
          >
            <Box component="span" sx={{ display: iconOnly }}>
              <EventAvailableOutlinedIcon fontSize="small" />
            </Box>
            <Box component="span" sx={{ display: labelOnly }}>
              {primaryCta.label}
            </Box>
          </BookCtaButton>

          <Box
            aria-hidden
            sx={{ mx: { xs: 0.25, sm: 0.5 }, width: '1px', height: 24, bgcolor: 'divider' }}
          />

          <ColorModeDockButton />
        </Stack>
      </Paper>
    </Box>
  );
}

type DockLinkProps = {
  label: string;
  href: string;
  icon: React.ReactNode;
  active: boolean;
};

function DockLink({ label, href, icon, active }: DockLinkProps) {
  return (
    <Box
      component={Link}
      href={href}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      title={label}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: itemSize,
        minWidth: itemSize,
        px: { xs: 0, md: 1.5 },
        borderRadius: 999,
        fontSize: '0.875rem',
        fontWeight: active ? 600 : 500,
        textDecoration: 'none',
        color: active ? 'text.primary' : 'text.secondary',
        bgcolor: active ? activeBg : 'transparent',
        transition: 'color 150ms ease, background-color 150ms ease',
        '&:hover': {
          color: 'text.primary',
          bgcolor: hoverBg,
        },
        '&:focus-visible': {
          outline: focusRing,
          outlineOffset: 2,
        },
      }}
    >
      <Box component="span" sx={{ display: iconOnly }}>
        {icon}
      </Box>
      <Box component="span" sx={{ display: labelOnly }}>
        {label}
      </Box>
    </Box>
  );
}

function ColorModeDockButton() {
  const { mode, setMode } = useColorScheme();

  if (!mode) return null;

  const isDark = mode === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <Tooltip title={label} arrow>
      <IconButton
        onClick={() => setMode(isDark ? 'light' : 'dark')}
        aria-label={label}
        size="small"
        sx={{
          width: itemSize,
          height: itemSize,
          color: 'text.secondary',
          '&:hover': { color: 'text.primary', bgcolor: hoverBg },
          '&:focus-visible': {
            outline: focusRing,
            outlineOffset: 2,
          },
        }}
      >
        {isDark ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  );
}
