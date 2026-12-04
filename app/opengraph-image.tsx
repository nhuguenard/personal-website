import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const runtime = 'edge';

export const alt = `${siteConfig.name} | ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          backgroundColor: '#0F172A',
          color: '#E2E8F0',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ fontSize: '30px', color: '#94A3B8' }}>nickhuguenard.com</div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: '96px',
              fontWeight: 800,
              letterSpacing: '-4px',
              lineHeight: 1,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ marginTop: '28px', fontSize: '44px', color: '#F8FAFC' }}>
            {siteConfig.role}
          </div>
          <div style={{ marginTop: '16px', fontSize: '34px', color: '#CBD5E1' }}>
            {siteConfig.tagline}
          </div>
        </div>

        <div style={{ width: '120px', height: '6px', backgroundColor: '#A9B4F2' }} />
      </div>
    ),
    size,
  );
}
