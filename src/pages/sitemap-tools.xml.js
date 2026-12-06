import { TOOLS } from '../lib/tools.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/**
 * Tool pages without a record-level lastmod.
 *
 * This is the one section where a truthful lastmod genuinely matters: a
 * crawler comparing the declared date against the previous crawl can tell
 * that a pricing record was re-checked, which is exactly the signal the
 * Legacy `verifiedAt` values do not establish when public facts changed.
 */
export async function GET() {
  const entries = TOOLS.map((t) => ({
    loc: `${SITE_URL}/tool/${t.slug}`,
    changefreq: 'monthly',
    priority: '0.7'
  }));
  return sitemapResponse(urlset(entries));
}
