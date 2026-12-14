/**
 * Branded 1200×630 share image used by service and article pages
 * (shown when a link is posted on WhatsApp, LinkedIn, X, Slack, etc.).
 */
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

export function brandedOgImage({ label, title, subtitle }: { label: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#122538',
          color: '#F5F1E8',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Decorative ring */}
        <div
          style={{
            position: 'absolute',
            right: -140,
            top: -160,
            width: 560,
            height: 560,
            borderRadius: 9999,
            border: '2px solid rgba(191,226,216,0.18)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 52 52">
            <path d="M7 41V8h10l19 24V8h9v33H35L16 17v24Z" fill="#E6EEE8" />
            <path d="m17 8 19 24v9L17 17Z" fill="#168C80" />
            <path d="m7 41 4 4h34V12l-4-4v33Z" fill="#168C80" opacity=".28" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 2 }}>NESTKEY</span>
            <span style={{ fontSize: 14, letterSpacing: 8, color: '#BFE2D8' }}>DIGITAL</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
          <span style={{ fontSize: 22, letterSpacing: 4, color: '#BFE2D8', textTransform: 'uppercase', marginBottom: 22 }}>
            {label}
          </span>
          <span style={{ fontSize: title.length > 40 ? 62 : 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </span>
          <span style={{ fontSize: 28, color: '#C9D6D1', marginTop: 24, lineHeight: 1.4 }}>{subtitle}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, color: '#C9D6D1' }}>
          <div style={{ width: 48, height: 4, background: '#168C80', borderRadius: 4 }} />
          digital.nestkey.co.ke
        </div>
      </div>
    ),
    ogSize,
  );
}
