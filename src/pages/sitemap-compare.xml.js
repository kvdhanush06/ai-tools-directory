import { COMPARISONS } from '../data/comparisons.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

export async function GET() {
  const entries = COMPARISONS.map((c) => ({
    loc: `${SITE_URL}/compare/${c.slug}`,
    lastmod: c.updatedAt,
    changefreq: 'monthly',
    priority: '0.8'
  }));
  return sitemapResponse(urlset(entries));
}
