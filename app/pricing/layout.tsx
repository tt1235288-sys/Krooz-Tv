// app/pricing/layout.tsx
import type { Metadata } from 'next';
import { CONSTANTS, truncateAtWord } from '@/lib/seo';

// ---------------------------------------------------------------------------
// SEO SAFETY HELPERS — enforce char limits
// ---------------------------------------------------------------------------
// Word-boundary truncation (never cuts mid-word) — see lib/seo.ts
const clampTitle = (s: string, max = 60): string => truncateAtWord(s, max);

const clampDescription = (s: string, max = 160): string =>
  s.length <= max ? s : s.slice(0, max - 3).trimEnd() + '...';

// SEO CONSTANTS
const SITE_URL = CONSTANTS.SITE_URL;
const BRAND = CONSTANTS.BRAND_NAME;
const PAGE_URL = `${SITE_URL}/pricing`;

// ---------------------------------------------------------------------------
// SEO STRINGS
// ---------------------------------------------------------------------------
// Single source of /pricing metadata (page.tsx exports none).
// Title leads with the brand: GSC shows /pricing surfacing mostly for brand
// queries ("krooz tv", "krooz iptv"). "$39" = cheapest plan shown on the page.
// Description is the one that was live in production.
const PAGE_TITLE = clampTitle(
  `Krooz TV Pricing: IPTV Subscription Plans from $39`
);

const PAGE_DESCRIPTION = clampDescription(
  `Compare IPTV Subscription plans: 36,000+ live channels, 120,000+ movies and shows in 4K. USD pricing, no lock-in contract, free 24-hour trial, chat setup.`
);

// ---------------------------------------------------------------------------
// METADATA CONFIGURATION
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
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
        alt: `${BRAND} Pricing — 4K Krooz TV Plans`,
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
    'krooz tv pricing',
    'krooz tv plans',
    'krooz tv usa',
    'krooz tv subscription cost',
    'buy krooz tv subscription',
    'iptv service',
    'iptv provider',
    '4k iptv provider',
    'iptv free trial usa',
    'iptv firestick usa',
    'nfl iptv usa',
    'nba iptv usa',
    'mlb iptv usa',
    'smart tv iptv usa',
  ],
};

// ---------------------------------------------------------------------------
// JSON-LD SCHEMAS — Product, Service, WebPage, FAQ, BreadcrumbList
// (Organization + WebSite live in app/layout.tsx)
// ---------------------------------------------------------------------------
const PricingPageSchema = () => {
  const currentDate = new Date().toISOString().split('T')[0];

  // One offer list shared by the Product and Service nodes. No shipping /
  // return-policy fields: not applicable to a digital subscription.
  const planOffers = [
    {
      '@type': 'Offer',
      name: '1 Screen - 3 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '39.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `3 month ${BRAND} subscription on 1 device with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '1 Screen - 6 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '49.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `6 month ${BRAND} subscription on 1 device with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '1 Screen - 12 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '69.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `12 month ${BRAND} subscription on 1 device with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '2 Screens - 3 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '45.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `3 month ${BRAND} subscription on 2 devices with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '2 Screens - 6 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '65.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `6 month ${BRAND} subscription on 2 devices with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '2 Screens - 12 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '89.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `12 month ${BRAND} subscription on 2 devices with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '3 Screens - 3 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '59.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `3 month ${BRAND} subscription on 3 devices with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '3 Screens - 6 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '79.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `6 month ${BRAND} subscription on 3 devices with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
    {
      '@type': 'Offer',
      name: '3 Screens - 12 Months',
      priceCurrency: CONSTANTS.CURRENCY,
      price: '99.00',
      priceValidUntil: '2027-12-31',
      validFrom: currentDate,
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
      description: `12 month ${BRAND} subscription on 3 devices with 36,000+ live channels and 120,000+ movies and TV shows.`,
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      // PRODUCT - Pricing Offers with Digital Delivery
      {
        '@type': 'Product',
        '@id': `${PAGE_URL}/#product`,
        name: `${BRAND} Subscription Plans`,
        alternateName: CONSTANTS.FOCUS_KEYWORD,
        image: `${SITE_URL}/img/structer.webp`,
        description: `${BRAND} offers premium IPTV subscription plans starting at USD $39 with 36,000+ live channels, 120,000+ movies and TV shows in 4K Ultra HD. Setup is guided on chat and a free trial is available before you pay.`,
        brand: {
          '@type': 'Brand',
          '@id': `${SITE_URL}/#brand`,
          name: BRAND,
        },
        sku: 'KROOZ-US-PRICING',
        category: 'Streaming Service',
        offers: planOffers,
      },

      // SERVICE — the subscription itself (mirrors the /reseller Service node)
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}/#service`,
        name: `${BRAND} Subscription`,
        serviceType: 'IPTV Subscription',
        description: PAGE_DESCRIPTION,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'United States' },
        url: PAGE_URL,
        offers: planOffers,
      },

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
        mainEntity: { '@id': `${PAGE_URL}/#service` },
      },

      // FAQ SECTION
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: `Which payment methods does ${BRAND} accept?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${BRAND} accepts all major credit cards (Visa, Mastercard, American Express), PayPal, and cryptocurrencies (Bitcoin, Ethereum, USDT). All prices are in US dollars and every payment is processed securely via encrypted 256 bit SSL connections.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Can I upgrade or modify my subscription later?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes, you can upgrade at any time to add more screens or switch to a longer period. Just message our chat help desk and we will adjust your account straight away.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Am I tied to a contract or automatic renewal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `No, absolutely not. There are no long term contracts and no automatic renewals. Every plan is a prepaid one time payment that stops on its own when the period ends.`,
            },
          },
          {
            '@type': 'Question',
            name: 'What happens when my subscription expires?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `We will send you a reminder before your subscription ends. You can renew easily through chat. If you decide not to renew, the service stops automatically with no further obligation.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Do you offer a free trial before I commit?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. Message us on chat and we will set you up with a free 24 hour trial so you can test the 4K picture quality and channel lineup on your own device and internet connection. Upgrade to a paid plan only when you are happy.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Can I use the service on multiple devices simultaneously?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes, depending on your chosen plan. You can pick 1, 2, or 3 simultaneous screens during checkout to watch in multiple rooms at once. Everyone in the household can watch what they want.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Are there discounts for longer subscriptions?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. Our 12 month plans offer the highest savings, up to 50% off compared to the shorter terms. That is the best value option for a household that knows they will stick with it.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need a VPN to use your US IPTV service?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `No VPN is required. Our servers are optimised for US ISPs to deliver smooth, buffer free streaming on your home connection.`,
            },
          },
        ],
      },

      // BREADCRUMB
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
            name: 'Pricing',
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      id="pricing-page-schema"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

// ---------------------------------------------------------------------------
// RESPONSIVE PRICING LAYOUT
// ---------------------------------------------------------------------------
export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full overflow-x-hidden min-h-screen flex flex-col bg-[#0b0914] text-[#f4f4f6]">
      <PricingPageSchema />
      <main className="flex-grow w-full">{children}</main>
    </div>
  );
}