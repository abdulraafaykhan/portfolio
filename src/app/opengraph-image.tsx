import { ImageResponse } from 'next/og';

import { AVATAR } from '@/data';
import { SITE } from '@/constants';

export const runtime = 'edge';
export const alt = `${AVATAR.name}, ${SITE.title}`;
export const size = { width: 1200, height: 630 };

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#09090b',
          padding: '80px',
          gap: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '96px',
            height: '96px',
            borderRadius: '20px',
            border: '2px solid #27272a',
            color: '#fafafa',
            fontSize: '36px',
            fontWeight: 700,
          }}
        >
          {AVATAR.initials}
        </div>
        <div
          style={{
            display: 'flex',
            color: '#fafafa',
            fontSize: '72px',
            fontWeight: 700,
            letterSpacing: '-0.02em',
          }}
        >
          {AVATAR.name}
        </div>
        <div
          style={{
            display: 'flex',
            color: '#a1a1aa',
            fontSize: '30px',
            maxWidth: '900px',
          }}
        >
          AI/ML Engineer, Data Scientist, Agentic Systems and automation
          enthusiast.
        </div>
        <div style={{ display: 'flex', color: '#52525b', fontSize: '26px' }}>
          Based in Mumbai, India
        </div>
      </div>
    ),
    size
  );
}
