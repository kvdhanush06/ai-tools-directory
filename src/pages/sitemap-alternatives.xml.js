import { ALTERNATIVES } from '../data/alternatives.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

export async function GET() {
  const entries = ALTERNATIVES.map((alternative) => ({
    loc: `${SITE_URL}/alternatives/${alternative.slug}`,
    lastmod: alternative.updatedAt,
    changefreq: 'monthly',
    priority: '0.8'
  }));
  return sitemapResponse(urlset(entries));
}
