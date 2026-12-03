// app/support/layout.tsx
// Server layout that supplies metadata for /support. The page itself is a
// Client Component ('use client') and cannot export `metadata`.
import type { Metadata } from 'next';
import { CONSTANTS } from '@/lib/seo';

const SITE_URL = CONSTANTS.SITE_URL;
const BRAND = CONSTANTS.BRAND_NAME;
const PAGE_URL = `${SITE_URL}/support`;

// Root template renders this as "Customer Support | Krooz TV".
const PAGE_TITLE = 'Customer Support';
const PAGE_DESCRIPTION = `Contact the ${BRAND} support team by email or live chat for help with your account, billing, device setup and playback.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/support',
  },
  openGraph: {
    title: `${PAGE_TITLE} | ${BRAND}`,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND,
    locale: CONSTANTS.LOCALE,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/img/og-image.webp`,
        width: 1200,
        height: 630,
        alt: BRAND,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | ${BRAND}`,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/img/og-image.webp`],
  },
};

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
