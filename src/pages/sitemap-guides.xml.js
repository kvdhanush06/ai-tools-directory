import { GUIDES } from '../data/guides.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

export async function GET() {
  const entries = GUIDES.map((guide) => ({
    loc: `${SITE_URL}/guides/${guide.slug}`,
    lastmod: guide.updatedAt,
    changefreq: 'monthly',
    priority: '0.7'
  }));
  return sitemapResponse(urlset(entries));
}
