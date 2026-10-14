import { TOOLS, formatDate } from '../lib/tools.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/**
 * Tool pages, with the verification date as lastmod.
 *
 * This is the one section where a truthful lastmod genuinely matters: a
 * crawler comparing the declared date against the previous crawl can tell
 * that a pricing record was re-checked, which is exactly the signal the
 * freshness workflow exists to produce.
 */
export async function GET() {
  const entries = TOOLS.map((t) => ({
    loc: `${SITE_URL}/tool/${t.slug}`,
    lastmod: formatDate(t.verifiedAt),
    changefreq: 'monthly',
    priority: '0.7'
  }));
  return sitemapResponse(urlset(entries));
}
