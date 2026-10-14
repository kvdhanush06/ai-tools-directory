import { TOOLS, allCategoriesSorted, formatDate, publishableUseCases } from '../lib/tools.ts';
import { GUIDE_SLUGS, GUIDES } from '../data/guides.ts';
import { BROWSE_VIEWS } from '../data/browse.ts';
import { COMPARISONS } from '../data/comparisons.ts';
import { ALTERNATIVES } from '../data/alternatives.ts';
import { SITE_URL } from '../consts.ts';
import {
  SITEMAP_FILES,
  sitemapIndex,
  sitemapResponse,
  urlset
} from '../lib/sitemap.ts';

/**
 * The single entry point for crawlers, listing every section sitemap.
 * The most recent review date across the data layer is used as the index
 * lastmod, which is more meaningful than the build time.
 */
const latestReview = [TOOLS.map((t) => t.verifiedAt), GUIDES.map((g) => g.updatedAt), COMPARISONS.map((c) => c.updatedAt), ALTERNATIVES.map((a) => a.updatedAt)]
  .flat()
  .sort()
  .at(-1);

const SECTIONS = [
  { file: SITEMAP_FILES.pages, count: 15, note: 'index, browse, search, community, policy' },
  { file: SITEMAP_FILES.categories, count: allCategoriesSorted().length + BROWSE_VIEWS.length, note: 'categories and capability filters' },
  { file: SITEMAP_FILES.tools, count: TOOLS.length, note: 'tool reviews' },
  { file: SITEMAP_FILES.useCases, count: publishableUseCases().length, note: 'use-case pages' },
  { file: SITEMAP_FILES.compare, count: COMPARISONS.length, note: 'side-by-side comparisons' },
  { file: SITEMAP_FILES.alternatives, count: ALTERNATIVES.length, note: 'alternatives guides' },
  { file: SITEMAP_FILES.guides, count: GUIDE_SLUGS.length, note: 'editorial guides' }
];

export async function GET() {
  const xml = sitemapIndex(
    SECTIONS.map((s) => ({ loc: `${SITE_URL}/${s.file}` })),
    formatDate(latestReview)
  );
  return sitemapResponse(xml);
}
