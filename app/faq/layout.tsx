// app/faq/layout.tsx
import type { Metadata } from 'next';
import { CONSTANTS, truncateAtWord } from '@/lib/seo';

const SITE_URL = `https://${CONSTANTS.DOMAIN}`;
const BRAND = CONSTANTS.BRAND_NAME;
const PAGE_URL = `${SITE_URL}/faq`;

// Word-boundary truncation (never cuts mid-word) — see lib/seo.ts
const clampTitle = (s: string, max = 60): string => truncateAtWord(s, max);

const clampDescription = (s: string, max = 160): string =>
  s.length <= max ? s : s.slice(0, max - 3).trimEnd() + '...';

// Single source of /faq metadata (page.tsx exports none). These are the values
// that were live in production, so Google sees no title/description change.
const PAGE_TITLE = clampTitle(
  `Krooz TV FAQ — Setup, Billing, Devices`
);

const PAGE_DESCRIPTION = clampDescription(
  `Answers to common Krooz TV questions: setup on Smart TV and Firestick, free trials, supported devices, USD payment methods, and 24/7 chat support.`
);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: PAGE_TITLE, absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    'krooz tv faq',
    'krooz tv setup help',
    'best krooz tv subscription',
    'krooz tv',
    'krooz tv usa',
    'iptv smart tv usa',
    'iptv firestick usa',
    'iptv subscription payment',
    'iptv subscription support',
    'iptv setup usa',
    'us iptv service',
    'free iptv trial usa',
  ],
  authors: [{ name: `${BRAND} Team` }],
  creator: BRAND,
  publisher: BRAND,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/img/structer.webp`,
        width: 1254,
        height: 1254,
        alt: `Krooz TV FAQ - Help Center and Answers`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/img/structer.webp`],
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
  category: 'entertainment',
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}