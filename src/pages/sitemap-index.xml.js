import { GUIDES } from '../data/guides.ts';
import { COMPARISONS } from '../data/comparisons.ts';
import { ALTERNATIVES } from '../data/alternatives.ts';
import { SITE_URL } from '../consts.ts';
import {
  SITEMAP_FILES,
  sitemapIndex,
  sitemapResponse
} from '../lib/sitemap.ts';

/**
 * Lists each section sitemap and uses the latest editorial review date.
 */
const latestReview = [GUIDES.map((guide) => guide.updatedAt), COMPARISONS.map((comparison) => comparison.updatedAt), ALTERNATIVES.map((alternative) => alternative.updatedAt)]
  .flat()
  .sort()
  .at(-1);

const SECTIONS = [
  SITEMAP_FILES.pages,
  SITEMAP_FILES.categories,
  SITEMAP_FILES.tools,
  SITEMAP_FILES.useCases,
  SITEMAP_FILES.compare,
  SITEMAP_FILES.alternatives,
  SITEMAP_FILES.guides
];

export async function GET() {
  const xml = sitemapIndex(
    SECTIONS.map((file) => ({ loc: `${SITE_URL}/${file}` })),
    latestReview
  );
  return sitemapResponse(xml);
}
