import { GUIDES } from '../data/guides.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

export async function GET() {
  const entries = GUIDES.map((g) => ({
    loc: `${SITE_URL}/guides/${g.slug}`,
    lastmod: g.updatedAt,
    changefreq: 'monthly',
    priority: '0.7'
  }));
  return sitemapResponse(urlset(entries));
}
