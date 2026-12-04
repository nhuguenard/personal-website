'use client';

import * as React from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { Box, Link as MuiLink } from '@mui/material';
import { trackConversion } from '@/lib/analytics';

type CalEmbedProps = { calLink: string };

export default function CalEmbed({ calLink }: CalEmbedProps) {
  React.useEffect(() => {
    let cancelled = false;
    getCalApi()
      .then((cal) => {
        if (cancelled) return;
        // `bookingSuccessful` is deprecated in the installed types; V2 is current.
        cal('on', {
          action: 'bookingSuccessfulV2',
          callback: () => trackConversion('intro_call_booked'),
        });
      })
      .catch(() => {
        // Embed script blocked (e.g. ad blocker): the fallback link below still works.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Box>
      <Box sx={{ minHeight: 480 }}>
        <Cal
          calLink={calLink}
          style={{ width: '100%', height: '100%', overflow: 'auto' }}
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
