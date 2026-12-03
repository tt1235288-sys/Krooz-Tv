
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
