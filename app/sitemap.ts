// app/sitemap.ts
import { MetadataRoute } from 'next';
import { CONSTANTS } from '@/lib/seo';
import { blogPosts } from '@/lib/blog';

// ---------------------------------------------------------------------------
// SCOPE — only indexable, self-canonical URLs belong here.
// Deliberately EXCLUDED (they carry <meta name="robots" content="noindex">):
//   - legal pages: /terms, /privacy, /refund-policy, /dmca
//   - channel category pages: /channels/* (and /channels, which is a 404)
// A noindex URL in the sitemap sends Google contradictory signals.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// LAST MODIFIED — static per route (date of the last change to the route's
// visible content). Bump the entry when a page's content changes; do NOT use
// new Date(), which makes every URL look modified on every build/request.
// ---------------------------------------------------------------------------
const LASTMOD: Record<string, string> = {
  '/': '2026-12-03',
  '/pricing': '2026-12-03',
  '/setup': '2026-10-30',
  '/reseller': '2026-10-30',
  '/reviews': '2026-12-03',
  '/faq': '2026-10-30',
  '/blog': '2026-10-30',
  '/support': '2026-10-30',
  '/about': '2026-10-30',
};

const lastmod = (route: string): Date => new Date(`${LASTMOD[route]}T00:00:00Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${CONSTANTS.DOMAIN}`;

  // -------------------------------------------------------------------------
  // 1. CORE STATIC PAGES
  // -------------------------------------------------------------------------
  const corePages: MetadataRoute.Sitemap = [
    {
      // Homepage slug: "/" 301-redirects here (next.config.ts).
      url: `${baseUrl}/krooz-tv`,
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

  // -------------------------------------------------------------------------
  // 2. BLOG POSTS — lastModified follows post.updated when set, else post.date
  // -------------------------------------------------------------------------
  const blogPostPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...corePages, ...blogPostPages];
}
