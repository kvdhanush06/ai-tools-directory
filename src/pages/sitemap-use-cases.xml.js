import { publishableUseCases, publishableAudiences } from '../lib/tools.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/**
 * Use cases and audience pages together, because they answer the same class
 * of query from two angles: use cases group by the task, audiences group by
 * the person. Keeping them in one file makes the size of the "by job, not by
 * category" surface visible in one place.
 */
export async function GET() {
  const entries = [
    ...publishableUseCases().map((u) => ({
      loc: `${SITE_URL}/use-cases/${u.slug}`,
      changefreq: 'monthly',
      priority: '0.7'
    })),
    ...publishableAudiences().map((a) => ({
      loc: `${SITE_URL}/audiences/${a.slug}`,
      changefreq: 'monthly',
      priority: '0.7'
    }))
  ];
  return sitemapResponse(urlset(entries));
}
