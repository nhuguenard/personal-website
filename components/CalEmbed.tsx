'use client';

import * as React from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { Box, Link as MuiLink, Typography } from '@mui/material';
import { trackConversion } from '@/lib/analytics';

type CalEmbedProps = { calLink: string };

export default function CalEmbed({ calLink }: CalEmbedProps) {
  React.useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    // `bookingSuccessful` is deprecated in the installed types; V2 is current.
    const action = 'bookingSuccessfulV2' as const;
    const callback = () => trackConversion('intro_call_booked');
    getCalApi()
      .then((cal) => {
        if (cancelled) return;
        // Cal's API is a global singleton, so the listener must be removed on unmount.
        cal('on', { action, callback });
        unsubscribe = () => cal('off', { action, callback });
      })
      .catch(() => {
        // Embed script blocked (e.g. ad blocker): the fallback link below still works.
      });
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  return (
    <Box>
      <Box sx={{ minHeight: 480, position: 'relative' }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ position: 'absolute', inset: 0, zIndex: 0 }}
        >
          Loading the calendar…
        </Typography>
        <Cal
          calLink={calLink}
          style={{ width: '100%', height: '100%', overflow: 'auto', position: 'relative', zIndex: 1 }}
          config={{ layout: 'month_view' }}
        />
      </Box>
      <MuiLink
        href={`https://cal.com/${calLink}`}
        target="_blank"
        rel="noreferrer"
        sx={{ display: 'inline-block', mt: 2 }}
      >
        Open the booking page
      </MuiLink>
    </Box>
  );
}
