import { TOOLS } from '../lib/tools.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/** Tool pages omit lastmod because legacy verification dates are not reliable. */
export async function GET() {
  const entries = TOOLS.map((tool) => ({
    loc: `${SITE_URL}/tool/${tool.slug}`,
    changefreq: 'monthly',
    priority: '0.7'
  }));
  return sitemapResponse(urlset(entries));
}
