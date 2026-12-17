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
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: '#22c55e',
              }}
            />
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
          <span>my-porto-coral.vercel.app</span>
          <span>github.com/deenqtt</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
