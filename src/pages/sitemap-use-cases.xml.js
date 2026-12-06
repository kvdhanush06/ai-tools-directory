import { publishableUseCases, publishableAudiences } from '../lib/tools.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/** Lists task and audience landing pages. */
export async function GET() {
  const entries = [
    ...publishableUseCases().map((useCase) => ({
      loc: `${SITE_URL}/use-cases/${useCase.slug}`,
      changefreq: 'monthly',
      priority: '0.7'
    })),
    ...publishableAudiences().map((audience) => ({
      loc: `${SITE_URL}/audiences/${audience.slug}`,
      changefreq: 'monthly',
      priority: '0.7'
    }))
  ];
  return sitemapResponse(urlset(entries));
}
