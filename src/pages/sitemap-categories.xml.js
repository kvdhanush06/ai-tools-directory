import { allCategoriesSorted } from '../lib/tools.ts';
import { BROWSE_VIEWS } from '../data/browse.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/**
 * Categories and capability filters.
 *
 * A URL must appear in exactly one sitemap. Category pages and the free / API
 * / open-source filter pages are grouped here rather than in the pages
 * sitemap, so nothing is declared twice.
 */
export async function GET() {
  const entries = [
    ...allCategoriesSorted().map((c) => ({
      loc: `${SITE_URL}/category/${c.slug}`,
      changefreq: 'weekly',
      priority: '0.8'
    })),
    ...BROWSE_VIEWS.map((v) => ({
      loc: `${SITE_URL}/ai-tools/${v.slug}`,
      changefreq: 'weekly',
      priority: '0.7'
    })),
    {
      loc: `${SITE_URL}/compare/builder`,
      changefreq: 'monthly',
      priority: '0.6'
    }
  ];
  return sitemapResponse(urlset(entries));
}
