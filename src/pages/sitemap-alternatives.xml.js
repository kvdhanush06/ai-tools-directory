import { ALTERNATIVES } from '../data/alternatives.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

export async function GET() {
  const entries = ALTERNATIVES.map((a) => ({
    loc: `${SITE_URL}/alternatives/${a.slug}`,
    lastmod: a.updatedAt,
    changefreq: 'monthly',
    priority: '0.8'
  }));
  return sitemapResponse(urlset(entries));
}
