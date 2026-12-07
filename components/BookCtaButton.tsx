'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { primaryCta } from '@/lib/site';
import { trackConversion } from '@/lib/analytics';

type BookCtaButtonProps = {
  location: string;
  variant?: 'contained' | 'outlined';
  size?: 'medium' | 'large';
  /** Style overrides (used by the dock). */
  sx?: SxProps<Theme>;
  /** Replaces the default label (used by the dock for its responsive icon/label). */
  children?: React.ReactNode;
  'aria-label'?: string;
};

export default function BookCtaButton({
  location,
  variant = 'contained',
  size = 'medium',
  sx,
  children,
  'aria-label': ariaLabel,
}: BookCtaButtonProps) {
  return (
    <Button
      component={Link}
      href={primaryCta.href}
      variant={variant}
      size={size}
      aria-label={ariaLabel}
      onClick={() => trackConversion('book_cta_clicked', { location })}
      sx={sx}
    >
      {children ?? primaryCta.label}
    </Button>
  );
}
