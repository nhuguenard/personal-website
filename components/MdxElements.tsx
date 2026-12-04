'use client';

import * as React from 'react';
import NextLink from 'next/link';
import { Box, Link, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

// MUI-styled replacements for the HTML elements MDX produces. Used by
// mdx-components.tsx. Colors come from theme CSS variables so light and dark
// modes both work without branching on the palette mode.

type Props<T extends keyof React.JSX.IntrinsicElements> = React.ComponentPropsWithoutRef<T>;

export function MdxH1({ children }: Props<'h1'>) {
  return (
    <Typography variant="h2" component="h2" sx={{ mt: 6, mb: 2 }}>
      {children}
    </Typography>
  );
}

export function MdxH2({ children, id }: Props<'h2'>) {
  return (
    <Typography
      variant="h4"
      component="h2"
      id={id}
      sx={{ mt: 6, mb: 2, fontSize: { xs: '1.5rem', md: '1.75rem' } }}
    >
      {children}
    </Typography>
  );
}

export function MdxH3({ children, id }: Props<'h3'>) {
  return (
    <Typography variant="h6" component="h3" id={id} sx={{ mt: 4, mb: 1.5 }}>
      {children}
    </Typography>
  );
}

export function MdxParagraph({ children }: Props<'p'>) {
  return (
    <Typography component="p" sx={{ mb: 2.5, fontSize: '1.0625rem', lineHeight: 1.75 }}>
      {children}
    </Typography>
  );
}

export function MdxAnchor({ href = '', children }: Props<'a'>) {
  const external = /^https?:\/\//.test(href);
  if (external) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </Link>
    );
  }
  return (
    <Link component={NextLink} href={href}>
      {children}
    </Link>
  );
}

const listSx = {
  pl: 3,
  mb: 2.5,
  fontSize: '1.0625rem',
  lineHeight: 1.75,
  '& > li': { mb: 1 },
  '& > li::marker': { color: 'var(--mui-palette-text-secondary)' },
} as const;

export function MdxUnorderedList({ children }: Props<'ul'>) {
  return (
    <Box component="ul" sx={listSx}>
      {children}
    </Box>
  );
}

export function MdxOrderedList({ children, start }: Props<'ol'>) {
  return (
    <Box component="ol" start={start} sx={listSx}>
      {children}
    </Box>
  );
}

export function MdxListItem({ children }: Props<'li'>) {
  return <li>{children}</li>;
}

export function MdxBlockquote({ children }: Props<'blockquote'>) {
  return (
    <Box
      component="blockquote"
      sx={{
        m: 0,
        mb: 2.5,
        pl: 2.5,
        borderLeft: '3px solid var(--mui-palette-divider)',
        color: 'var(--mui-palette-text-secondary)',
      }}
    >
      {children}
    </Box>
  );
}

const codeFont =
  'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

// Inline code. Inside <pre> it inherits the block styles instead.
const InlineCode = styled('code')(({ theme }) => ({
  fontFamily: codeFont,
  fontSize: '0.9em',
  padding: '0.1em 0.35em',
  borderRadius: 4,
  backgroundColor: 'rgba(22, 26, 46, 0.07)',
  color: 'var(--mui-palette-text-primary)',
  'pre &': {
    padding: 0,
    backgroundColor: 'transparent',
    color: 'inherit',
    fontSize: 'inherit',
  },
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgba(231, 233, 238, 0.1)',
  }),
}));

export function MdxCode({ children, className }: Props<'code'>) {
  return <InlineCode className={className}>{children}</InlineCode>;
}

// Code blocks: a fixed dark surface with light text reads well in both modes;
// in dark mode it gets a border so it separates from the page background.
const Pre = styled('pre')(({ theme }) => ({
  fontFamily: codeFont,
  fontSize: '0.875rem',
  lineHeight: 1.6,
  margin: 0,
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2, 2.5),
  borderRadius: theme.shape.borderRadius,
  overflowX: 'auto',
  backgroundColor: '#161A2E',
  color: '#E7E9EE',
  border: '1px solid transparent',
  ...theme.applyStyles('dark', {
    backgroundColor: '#0B0D14',
    borderColor: 'var(--mui-palette-divider)',
  }),
}));

export function MdxPre({ children }: Props<'pre'>) {
  return <Pre tabIndex={0}>{children}</Pre>;
}
