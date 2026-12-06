import { SITE_URL } from '../consts.ts';
import { sitemapResponse, urlset } from '../lib/sitemap.ts';

/** Static pages; section routes have their own sitemap and /thanks is noindex. */
const STATIC_PAGES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/ai-tools', priority: '0.9', changefreq: 'weekly' },
  { path: '/categories', priority: '0.8', changefreq: 'monthly' },
  { path: '/use-cases', priority: '0.8', changefreq: 'monthly' },
  { path: '/audiences', priority: '0.8', changefreq: 'monthly' },
  { path: '/compare', priority: '0.8', changefreq: 'monthly' },
  { path: '/alternatives', priority: '0.8', changefreq: 'monthly' },
  { path: '/guides', priority: '0.8', changefreq: 'weekly' },
  { path: '/search', priority: '0.7', changefreq: 'weekly' },
  { path: '/submit', priority: '0.5', changefreq: 'monthly' },
  { path: '/edit', priority: '0.5', changefreq: 'monthly' },
  { path: '/report', priority: '0.5', changefreq: 'monthly' },
  { path: '/claim', priority: '0.5', changefreq: 'monthly' },
  { path: '/about', priority: '0.3', changefreq: 'yearly' },
  { path: '/contact', priority: '0.3', changefreq: 'yearly' },
  { path: '/privacy', priority: '0.2', changefreq: 'yearly' },
  { path: '/terms', priority: '0.2', changefreq: 'yearly' }
];

export async function GET() {
  return sitemapResponse(
    urlset(STATIC_PAGES.map((page) => ({ loc: `${SITE_URL}${page.path}`, ...page })))
  );
}
