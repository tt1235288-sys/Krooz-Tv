
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Do not advertise the framework in an "X-Powered-By: Next.js" header
  // (it was sent on ISR/function responses such as /blog/[slug]).
  poweredByHeader: false,

  // HOMEPAGE SLUG: the homepage lives at /krooz-tv.
  //  - "/" 301-redirects to /krooz-tv (redirects() below).
  //  - /krooz-tv is internally rewritten to the app/(home) route, so no new
  //    page exists: the same homepage is simply served at the new URL.
  // Redirects run before rewrites and only on the incoming URL, so there is no loop.
  async redirects() {
    return [
      {
        source: '/',
        destination: '/krooz-tv',
        statusCode: 301,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/krooz-tv',
        destination: '/',
      },
    ];
  },

  // ---------------------------------------------------------------------------
  // RESPONSE HEADER CONTRACT (single source: this function; there is no
  // middleware.ts and no vercel.json "headers" block — keep it that way so
  // headers are decided at build time with zero per-request cost).
  //
  //  Production host (krooziptv.us / www):
  //    - NO X-Robots-Tag. Indexing is controlled per page by <meta name="robots">
  //      from the metadata API (index,follow on all sitemap URLs; Next adds
  //      noindex to 404/error responses itself).
  //    - Caching: Next/Vercel defaults. Static + ISR pages get
  //      s-maxage + stale-while-revalidate; /_next/static/* is immutable;
  //      /_next/image is cached by the optimizer. Do not add a global
  //      Cache-Control here: it would override those per-route values.
  //  *.vercel.app hosts (preview URLs and the production alias):
  //    - X-Robots-Tag: noindex, nofollow (rule 1 below).
  //  Non-production Vercel builds (VERCEL_ENV = preview | development):
  //    - X-Robots-Tag: noindex, nofollow on every host (rule 2 below).
  //  Redirects: / -> /krooz-tv is a 301 (redirects() above), never 308.
  //
  // Verify after deploy:
  //   curl -sI https://krooziptv.us/krooz-tv    -> 200, no x-robots-tag
  //   curl -sI https://<project>.vercel.app/    -> x-robots-tag: noindex, nofollow
  //   curl -sI https://krooziptv.us/            -> 301, location: /krooz-tv
  // ---------------------------------------------------------------------------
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

  // Lint gates the build. `next build` lints app/ and lib/; `pnpm lint`
  // (eslint .) covers the whole repo. Both: 0 errors, 0 warnings.
  eslint: {
    ignoreDuringBuilds: false,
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
