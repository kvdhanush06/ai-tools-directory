import { allCategoriesSorted } from '../lib/tools.ts';
import { BROWSE_VIEWS } from '../data/browse.ts';
import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/** Category and capability URLs belong here once each. */
export async function GET() {
  const entries = [
    ...allCategoriesSorted().map((category) => ({
      loc: `${SITE_URL}/category/${category.slug}`,
      changefreq: 'weekly',
      priority: '0.8'
    })),
    ...BROWSE_VIEWS.map((view) => ({
      loc: `${SITE_URL}/ai-tools/${view.slug}`,
      changefreq: 'weekly',
      priority: '0.7'
    })),
    {
      loc: `${SITE_URL}/compare/builder`,
      changefreq: 'monthly',
      priority: '0.6'
    }
  ];
  return sitemapResponse(urlset(entries));
}
