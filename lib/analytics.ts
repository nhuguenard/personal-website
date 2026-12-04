import { track } from '@vercel/analytics';

export type ConversionEvent = 'book_cta_clicked' | 'intro_call_booked' | 'contact_form_submitted';

export type ConversionRecord = { event: ConversionEvent; props?: Record<string, string> };

declare global {
  interface Window {
    __conversions?: ConversionRecord[];
  }
}

export function trackConversion(event: ConversionEvent, props?: Record<string, string>): void {
  track(event, props);
  if (process.env.NEXT_PUBLIC_TEST_HOOKS === '1' && typeof window !== 'undefined') {
    (window.__conversions ??= []).push({ event, props });
  }
}
