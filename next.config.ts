
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async redirects() {
    return [
      // Homepage is served at "/" (app/(home)). The old /krooz-tv URL
      // 301s to "/" so existing links and indexed URLs consolidate.
      {
        source: '/krooz-tv',
        destination: '/',
        statusCode: 301,
      },
    ];
  },

  // Keep non-canonical hosts out of the index:
  //  - any *.vercel.app hostname (preview URLs AND the production alias)
  //  - every request on non-production Vercel builds (VERCEL_ENV=preview/development)
  // Applied by Vercel's routing layer at build time — no middleware cost.
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
    const rules: { source: string; has?: { type: 'host'; value: string }[]; headers: typeof noindex }[] = [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: noindex,
      },
    ];
    if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
      rules.push({ source: '/:path*', headers: noindex });
    }
    return rules;
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: false,
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    // images.unsplash.com: testimonial avatars on the homepage.
    // (picsum.photos removed — only referenced by the unused lib/channels.ts.)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  output: 'standalone',

  webpack: (config, { dev }) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
