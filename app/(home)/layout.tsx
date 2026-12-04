// app/(home)/layout.tsx
// Homepage segment layout (served at "/krooz-tv"). Metadata + WebPage/Service JSON-LD only — the root layout (app/layout.tsx)
// already renders <html>, <body>, Header, Footer, analytics and the site-wide
// Organization + WebSite JSON-LD. Do NOT render those again here.
import type { Metadata } from 'next';
import { CONSTANTS, truncateAtWord } from '@/lib/seo';
import { HomeServiceSchema } from '../components/PageSchemas';

const BRAND = CONSTANTS.BRAND_NAME;
const SITE_URL = CONSTANTS.SITE_URL.replace(/\/$/, '');
// Homepage slug: served at /krooz-tv ("/" 301-redirects here, see next.config.ts).
const PAGE_URL = `${SITE_URL}/krooz-tv`;

// ---------------------------------------------------------------------------
// SEO STRINGS
// ---------------------------------------------------------------------------
// Word-boundary truncation (never cuts mid-word) — see lib/seo.ts
const clampTitle = (s: string, max = 60): string => truncateAtWord(s, max);

const clampDescription = (s: string, max = 160): string =>
  s.length <= max ? s : s.slice(0, max - 3).trimEnd() + '...';

const SEO_TITLE = clampTitle(
  'Krooz TV | Best IPTV Streaming for Live Sports, Movies & TV'
);

const SEO_DESCRIPTION = clampDescription(
  'Krooz TV with 36,000+ live channels & 120,000+ 4K movies. Start your free trial today with easy chat setup and no lock-in.'
);

// ---------------------------------------------------------------------------
// HOMEPAGE METADATA
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // absolute: SEO_TITLE already contains the brand; skip the root template.
  title: {
    absolute: SEO_TITLE,
  },

  description: SEO_DESCRIPTION,

  authors: [{ name: `${BRAND} Team` }],
  creator: BRAND,
  publisher: BRAND,

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/img/structer.webp`,
        width: 1254,
        height: 1254,
        alt: `${BRAND} - 36,000+ live channels in 4K Ultra HD`,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: clampTitle(SEO_TITLE, 70),
    description: clampDescription(SEO_DESCRIPTION, 200),
    images: [`${SITE_URL}/img/structer.webp`],
  },

  icons: {
    icon: [
      {
        url: '/img/favicons/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/img/favicons/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/img/favicons/favicon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        url: '/img/favicons/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        url: '/img/favicons/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: '/img/favicons/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],

    shortcut: '/img/favicons/favicon.ico',

    apple: [
      {
        url: '/img/favicons/apple-touch-icon-120x120.png',
        sizes: '120x120',
        type: 'image/png',
      },
      {
        url: '/img/favicons/apple-touch-icon-152x152.png',
        sizes: '152x152',
        type: 'image/png',
      },
      {
        url: '/img/favicons/apple-touch-icon-180x180.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    // No mask-icon: safari-pinned-tab.svg was removed with the favicon update.
  },

  manifest: '/img/favicons/site.webmanifest',

  appleWebApp: {
    capable: true,
    title: BRAND,
    statusBarStyle: 'black-translucent',
  },

  category: 'entertainment',

  keywords: [
    'krooz tv',
    'best krooz tv subscription',
    'krooz tv usa',
    'iptv service',
    'iptv provider',
    'buy krooz tv subscription',
    'iptv setup usa',
    '4k iptv provider',
    'iptv new york',
    'iptv los angeles',
    'iptv chicago',
    'iptv houston',
    'iptv phoenix',
    'free iptv trial usa',
    'smart tv iptv usa',
    'nfl iptv usa',
    'nba iptv usa',
  ],
};

// ---------------------------------------------------------------------------
// HOMEPAGE LAYOUT — pass-through
// ---------------------------------------------------------------------------
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HomeServiceSchema name={SEO_TITLE} description={SEO_DESCRIPTION} />
      {children}
    </>
  );
}
