// app/setup/layout.tsx
import type { Metadata } from 'next';
import { CONSTANTS, truncateAtWord } from '@/lib/seo';

// ---------------------------------------------------------------------------
// SEO SAFETY HELPERS
// ---------------------------------------------------------------------------
// Word-boundary truncation (never cuts mid-word) — see lib/seo.ts
const clampTitle = (s: string, max = 60): string => truncateAtWord(s, max);

const clampDescription = (s: string, max = 160): string =>
  s.length <= max ? s : s.slice(0, max - 3).trimEnd() + '...';

const SITE_URL = CONSTANTS.SITE_URL;
const BRAND = CONSTANTS.BRAND_NAME;
const PAGE_URL = `${SITE_URL}/setup`;

// ---------------------------------------------------------------------------
// SEO STRINGS — Locked (Title 50–59, Desc 120–130)
// ---------------------------------------------------------------------------
const PAGE_TITLE = clampTitle(
  `Krooz TV Setup | Firestick, Smart TV & Mobile Guide`
);

const PAGE_DESCRIPTION = clampDescription(
  `Krooz TV setup guide for Firestick, Smart TV, Android & iOS. Install IBO Player Pro in 10 min with chat help and a free trial.`
);

// ---------------------------------------------------------------------------
// METADATA
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGE_TITLE,
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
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
    languages: {
      'en-US': PAGE_URL,
      'en-CA': PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND,
    locale: CONSTANTS.LOCALE,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/img/structer.webp`,
        width: 1254,
        height: 1254,
        alt: `${BRAND} Setup Guide for Firestick, Smart TV and Mobile`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/img/structer.webp`],
  },
  category: 'entertainment',
  keywords: [
    'iptv setup usa',
    'iptv firestick setup usa',
    'iptv smart tv install usa',
    'ibo player pro setup',
    'best krooz tv subscription',
    'krooz tv',
    'iptv installation usa',
    'how to install iptv usa',
    'iptv firestick usa',
    'iptv android tv setup',
    'iptv apple tv install',
    'iptv mag box setup',
    'iptv xtream codes setup',
    'iptv m3u playlist guide',
    'smart tv iptv app usa',
  ],
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMA — WebPage + FAQPage + Breadcrumbs (Pure Informational)
// HowTo removed: Google retired HowTo rich results in 2023. The visible
// step-by-step content on the page is unchanged.
// ---------------------------------------------------------------------------
const SetupPageSchema = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      // WEBPAGE
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}/#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: CONSTANTS.LANGUAGE,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        breadcrumb: { '@id': `${PAGE_URL}/#breadcrumb` },
      },

      // FAQ SCHEMA
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I receive my login details after purchasing a plan?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Everything is handled live over chat. Once you confirm your plan and complete payment, our team sends your setup details directly in the chat, usually within minutes.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which IPTV player do you recommend?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `We recommend IBO Player Pro for the fastest channel zapping, lowest RAM usage, and best 4K performance across Firestick, Smart TVs, Apple devices, and PC or Mac. It is one of our top picks for smooth playback.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need to activate IBO Player Pro separately?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The activation service is included free with every subscription. Choose Auto Setup where you send us your Device Key and we activate remotely, or Manual Setup where you enter M3U or Xtream Codes yourself.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long does the full setup take?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Most customers are streaming within 10 minutes. Installing IBO Player Pro takes about 2 minutes, activation takes 1 to 2 minutes, and content loading takes 1 to 2 minutes.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I use my login credentials on multiple devices?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, you can install the app on unlimited devices. The number of simultaneous streams depends on your plan, with 1 screen for Standard or 2 and 3 screens for Multi room.',
            },
          },
          {
            '@type': 'Question',
            name: 'What should I do if I get a login error in IBO Player Pro?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Confirm you selected the Xtream Codes API method, not M3U, and that there are no extra spaces in your username or password. If it persists, message us on chat and most issues resolve within 2 minutes.',
            },
          },
          {
            '@type': 'Question',
            name: 'What internet speed do I need for 4K streaming?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For 4K Ultra HD we recommend 30 Mbps minimum. Full HD 1080p runs smoothly on 15 Mbps. Anti freeze server technology adapts to your connection speed automatically.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need a VPN to use your service?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No, our US servers are optimised and secure. If your internet provider applies streaming throttling during peak hours, you can enable a VPN without issues.',
            },
          },
        ],
      },

      // BREADCRUMBS
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Setup Guide',
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      id="setup-page-schema"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

// ---------------------------------------------------------------------------
// RESPONSIVE SETUP LAYOUT
// ---------------------------------------------------------------------------
export default function SetupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full overflow-x-hidden min-h-screen flex flex-col bg-[#0b0914] text-[#f4f4f6]">
      <SetupPageSchema />
      <main className="flex-grow w-full">{children}</main>
    </div>
  );
}