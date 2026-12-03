// app/sitemap.ts
import { MetadataRoute } from 'next';
import { CONSTANTS } from '@/lib/seo';
import { blogPosts } from '@/lib/blog';
import { channelsData } from '@/lib/channels-data';

// ---------------------------------------------------------------------------
// LAST MODIFIED — static per route (date of the last change to the route's
// visible content). Bump the entry when a page's content changes; do NOT use
// new Date(), which makes every URL look modified on every build/request.
// ---------------------------------------------------------------------------
const LASTMOD: Record<string, string> = {
  '/': '2026-12-03',
  '/pricing': '2026-10-30',
  '/setup': '2026-10-30',
  '/reseller': '2026-10-30',
  '/reviews': '2026-10-30',
  '/faq': '2026-10-30',
  '/blog': '2026-10-30',
  '/support': '2026-10-30',
  '/about': '2026-10-30',
  '/channels/*': '2026-10-30',
  '/terms': '2026-10-30',
  '/privacy': '2026-10-30',
  '/refund-policy': '2026-10-30',
  '/dmca': '2026-10-30',
};

const lastmod = (route: string): Date => new Date(`${LASTMOD[route]}T00:00:00Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${CONSTANTS.DOMAIN}`;

  // -------------------------------------------------------------------------
  // 1. CORE STATIC PAGES
  // -------------------------------------------------------------------------
  const corePages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: lastmod('/'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: lastmod('/pricing'),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/setup`,
      lastModified: lastmod('/setup'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reseller`,
      lastModified: lastmod('/reseller'),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: lastmod('/reviews'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: lastmod('/faq'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: lastmod('/blog'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: lastmod('/support'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: lastmod('/about'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  // (No /channels index entry: the route does not exist — it returned 404.)

  // -------------------------------------------------------------------------
  // 3. LEGAL & POLICY PAGES
  // -------------------------------------------------------------------------
  const legalPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/terms`,
      lastModified: lastmod('/terms'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: lastmod('/privacy'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: lastmod('/refund-policy'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/dmca`,
      lastModified: lastmod('/dmca'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // -------------------------------------------------------------------------
  // 4. DYNAMIC CHANNEL CATEGORIES
  // -------------------------------------------------------------------------
  const channelPages: MetadataRoute.Sitemap = channelsData.map((category) => ({
    url: `${baseUrl}/channels/${category.slug}`,
    lastModified: lastmod('/channels/*'),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // -------------------------------------------------------------------------
  // 5. DYNAMIC BLOG POSTS
  // -------------------------------------------------------------------------
  const blogPostPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // -------------------------------------------------------------------------
  // COMBINE & RETURN
  // -------------------------------------------------------------------------
  return [
    ...corePages,
    ...channelPages,
    ...blogPostPages,
    ...legalPages,
  ];
}