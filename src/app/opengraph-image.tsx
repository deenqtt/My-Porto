import { ImageResponse } from 'next/og';

export const alt = 'Deden Hidayat — IoT Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#050505',
          color: '#f5f5f7',
          padding: '68px 80px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width="32" height="32" viewBox="0 0 120 120" fill="none">
              <path
                d="M24 16H61.333C70.538 16 78 23.462 78 32.667C78 34.508 76.508 36 74.667 36H20C17.791 36 16 34.209 16 32V24C16 19.582 19.582 16 24 16Z"
                fill="#F5F5F7"
              />
              <rect x="16" y="50" width="20" height="20" rx="6" fill="#F5F5F7" />
              <rect x="44" y="50" width="38" height="20" rx="10" fill="#F5F5F7" />
              <circle cx="98" cy="60" r="10" fill="#22C55E" />
              <path
                d="M20 84H74.667C76.508 84 78 85.492 78 87.333C78 96.538 70.538 104 61.333 104H24C19.582 104 16 100.418 16 96V88C16 85.791 17.791 84 20 84Z"
                fill="#F5F5F7"
              />
            </svg>
            <span style={{ fontSize: 22, color: '#a1a1aa' }}>
              Deden Hidayat · Jakarta
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: '#71717a',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 999,
              padding: '8px 18px',
            }}
          >
            IoT Developer
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.04,
              color: '#f5f5f7',
            }}
          >
            Industrial platforms, protocol gateways & real-time dashboards.
          </div>
          <div
            style={{
              fontSize: 26,
              color: '#a1a1aa',
              lineHeight: 1.4,
            }}
          >
            DCIM · 11-Protocol Edge Gateways · GitOps OTA Fleets · Full-Stack Web
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 28,
            fontSize: 20,
            color: '#71717a',
          }}
        >
          <span>dedenportofolio.my.id</span>
          <span>github.com/deenqtt</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
