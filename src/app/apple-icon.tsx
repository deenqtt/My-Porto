import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090B',
          borderRadius: 40,
        }}
      >
        <svg width="124" height="124" viewBox="0 0 120 120" fill="none">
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
      </div>
    ),
    { ...size }
  );
}
