import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // Dev only: lets a phone on the same Wi-Fi open the local preview.
  allowedDevOrigins: ['192.168.*.*'],
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default config;
