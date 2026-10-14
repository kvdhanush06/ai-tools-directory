import type { PricingModel, Tool } from '../data/types.ts';
import { TOOLS, getTool, toolsByCategory, toolsByRank } from '../data/tools.ts';
import { categories, getCategory, subcategoriesFor, allCategoriesSorted } from '../data/categories.ts';
import {
  AUDIENCES,
  PLATFORMS,
  PRICING_MODELS,
  TOOL_STATUSES,
  USE_CASES
} from '../data/taxonomy.ts';
import { GUIDE_SUMMARIES, GUIDES } from '../data/guides.ts';

export {
  TOOLS,
  getTool,
  toolsByCategory,
  toolsByRank,
  categories,
  allCategoriesSorted,
  getCategory,
  subcategoriesFor,
  AUDIENCES,
  PLATFORMS,
  PRICING_MODELS,
  TOOL_STATUSES,
  USE_CASES
};

export interface ToolFilters {
  query?: string;
  categories?: string[];
  pricing?: PricingModel[];
  freeOnly?: boolean;
  hasApi?: boolean;
  platforms?: string[];
  useCases?: string[];
  openSourceOnly?: boolean;
  sort?: ToolSort;
}

export type ToolSort =
  | 'relevance'
  | 'popularity'
  | 'recently-added'
  | 'name-asc'
  | 'name-desc'
  | 'price-asc';

export const TOOL_SORTS: Array<{ value: ToolSort; label: string }> = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'popularity', label: 'Most popular' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'price-asc', label: 'Free first' }
];

/**
 * Fields searched by the tool search. Deliberately excludes `description`,
 * which is long-form prose: matching on it returns tools that merely share
 * a topic rather than a tool that answers the query. Use-case and audience
 * labels are folded in so a search for "transcription" or "students" reaches
 * the right tools without matching on prose.
 */
function searchCorpus(tool: Tool): string {
  const sub = tool.subcategory.replace(/-/g, ' ');
  const cat = getCategory(tool.category)?.name ?? tool.category;
  const useCaseLabels = tool.useCases
    .map((slug) => USE_CASES.find((u) => u.slug === slug))
    .filter(Boolean)
    .map((u) => `${u!.name} ${u!.shortName} ${u!.desc}`);
  const audienceLabels = tool.targetUsers
    .map((slug) => AUDIENCES.find((a) => a.slug === slug)?.name ?? '')
    .filter(Boolean);
  return [
    tool.name,
    ...(tool.previousNames ?? []),
    tool.tagline,
    cat,
    sub,
    tool.company,
    tool.pricing,
    tool.pricingNote,
    ...useCaseLabels,
    ...audienceLabels,
    tool.features.join(' '),
    tool.integrations.join(' ')
  ]
    .join(' ')
    .toLowerCase();
}

const searchIndex = new Map<string, string>(
  TOOLS.map((t) => [t.slug, searchCorpus(t)])
);

function matchesQuery(tool: Tool, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const corpus = searchIndex.get(tool.slug) ?? '';
  return needle.split(/\s+/).every((term) => corpus.includes(term));
}

function sortTools(tools: Tool[], sort: ToolSort, query?: string): Tool[] {
  const out = [...tools];
  switch (sort) {
    case 'name-asc':
      return out.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return out.sort((a, b) => b.name.localeCompare(a.name));
    case 'price-asc':
      return out.sort((a, b) => {
        const freeDelta = Number(b.freePlan) - Number(a.freePlan);
        return freeDelta !== 0 ? freeDelta : a.editorRank - b.editorRank;
      });
    case 'popularity':
      return out.sort((a, b) => a.editorRank - b.editorRank);
    case 'recently-added':
      return out.sort((a, b) => b.launched.localeCompare(a.launched));
    case 'relevance':
    default: {
      const needle = query?.trim().toLowerCase() ?? '';
      if (!needle) return out.sort((a, b) => a.editorRank - b.editorRank);
      const terms = needle.split(/\s+/);
      const score = (t: Tool) => {
        const name = t.name.toLowerCase();
        const previous = (t.previousNames ?? []).join(' ').toLowerCase();
        const sub = t.subcategory.replace(/-/g, ' ');
        let total = 0;
        for (const term of terms) {
          if (name.startsWith(term)) total += 12;
          else if (name.includes(term)) total += 8;
          if (previous.includes(term)) total += 10;
          if (sub.includes(term)) total += 4;
          if (t.useCases.some((u) => u.includes(term) || (USE_CASES.find((x) => x.slug === u)?.name.toLowerCase().includes(term) ?? false))) {
            total += 3;
          }
          if ((searchIndex.get(t.slug) ?? '').includes(term)) total += 2;
        }
        return total;
      };
      return out
        .map((t) => ({ t, s: score(t) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s || a.t.editorRank - b.t.editorRank)
        .map((x) => x.t);
    }
  }
}

export function filterTools(filters: ToolFilters = {}): Tool[] {
  const {
    query = '',
    categories: categoryFilter,
    pricing,
    freeOnly = false,
    hasApi = false,
    platforms,
    useCases,
    openSourceOnly = false,
    sort = 'relevance'
  } = filters;

  const matched = TOOLS.filter((tool) => {
    if (categoryFilter?.length && !categoryFilter.includes(tool.category)) {
      return false;
    }
    if (pricing?.length && !pricing.includes(tool.pricing)) return false;
    if (freeOnly && !tool.freePlan) return false;
    if (hasApi && !tool.api) return false;
    if (openSourceOnly && !tool.openSource) return false;
    if (platforms?.length && !platforms.some((p) => tool.platforms.includes(p as never))) {
      return false;
    }
    if (useCases?.length && !useCases.some((u) => tool.useCases.includes(u))) {
      return false;
    }
    return true;
  });

  if (query.trim()) {
    return sortTools(
      matched.filter((tool) => matchesQuery(tool, query)),
      sort,
      query
    );
  }
  return sortTools(matched, sort === 'relevance' ? 'popularity' : sort);
}

export function searchTools(query: string, sort: ToolSort = 'relevance'): Tool[] {
  const matches = TOOLS.filter((t) => matchesQuery(t, query));
  return sortTools(matches, sort, query);
}

/**
 * Tools related to `tool`, scored by shared use cases, shared platforms,
 * shared audience, and a curated alternatives link. Returns the same
 * category as a fallback so every tool page always has a related list.
 */
export function relatedTools(tool: Tool, limit = 6): Tool[] {
  const scored = TOOLS.filter((t) => t.slug !== tool.slug).map((t) => {
    let score = 0;
    const sharedUseCases = t.useCases.filter((u) => tool.useCases.includes(u)).length;
    const sharedPlatforms = t.platforms.filter((p) => tool.platforms.includes(p)).length;
    const sharedUsers = t.targetUsers.filter((u) => tool.targetUsers.includes(u)).length;
    score += sharedUseCases * 3;
    score += sharedPlatforms;
    score += sharedUsers;
    if (tool.alternatives.includes(t.slug)) score += 5;
    if (t.alternatives.includes(tool.slug)) score += 5;
    if (t.category === tool.category) score += 2;
    if (t.subcategory === tool.subcategory) score += 2;
    return { tool: t, score };
  });

  const ranked = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.tool.editorRank - b.tool.editorRank)
    .map((x) => x.tool);

  if (ranked.length >= limit) return ranked.slice(0, limit);

  const seen = new Set(ranked.map((t) => t.slug));
  for (const t of toolsByRank()) {
    if (ranked.length >= limit) break;
    if (t.slug === tool.slug || seen.has(t.slug)) continue;
    ranked.push(t);
  }
  return ranked.slice(0, limit);
}

/**
 * The closest substitutes for `tool`: its curated alternatives first, then
 * tools sharing its subcategory.
 *
 * Deliberately does not fall back to shared use cases. Sharing a use case
 * makes two tools *related*, not substitutable, and this distinction is the
 * whole value of having both helpers: offering ChatGPT as a "Midjourney
 * alternative" because both are tagged image-generation is a category error
 * that makes the page actively misleading.
 *
 * A tool with no in-directory peer therefore returns nothing, and its page
 * renders the external competitors list instead — which is the honest answer
 * for Midjourney as the only image generator listed here.
 */
export function alternativesFor(tool: Tool, limit = 6): Tool[] {
  const out: Tool[] = [];
  const push = (t: Tool | undefined) => {
    if (t && t.slug !== tool.slug && !out.some((x) => x.slug === t.slug)) {
      out.push(t);
    }
  };

  for (const slug of tool.alternatives) push(getTool(slug));
  for (const t of toolsByRank()) {
    if (out.length >= limit) break;
    if (t.subcategory === tool.subcategory) push(t);
  }
  return out.slice(0, limit);
}

/** Tools in a category, ordered so non-active statuses sort last. */
export function toolsForCategoryPage(category: string): Tool[] {
  return toolsByCategory(category).sort((a, b) => {
    const aActive = a.status === 'active' || a.status === 'beta' ? 0 : 1;
    const bActive = b.status === 'active' || b.status === 'beta' ? 0 : 1;
    return aActive - bActive || a.editorRank - b.editorRank;
  });
}

export function toolCounts() {
  return {
    total: TOOLS.length,
    free: TOOLS.filter((t) => t.freePlan).length,
    api: TOOLS.filter((t) => t.api).length,
    openSource: TOOLS.filter((t) => t.openSource).length,
    needsVerification: TOOLS.filter((t) => t.needsVerification).length
  };
}

export function useCasesFor(tool: Tool) {
  return tool.useCases
    .map((slug) => USE_CASES.find((u) => u.slug === slug))
    .filter((u): u is (typeof USE_CASES)[number] => Boolean(u));
}

/**
 * Tools for a use case, ordered by editorial rank.
 *
 * Derived from each tool's own useCases field rather than from a list stored
 * on the use case. Storing it in both places would let the two disagree, and
 * the failure would be silent: a use-case page listing tools that do not
 * claim the use case, or missing tools that do.
 */
export function toolsForUseCase(slug: string): Tool[] {
  return TOOLS.filter((t) => t.useCases.includes(slug)).sort(
    (a, b) => a.editorRank - b.editorRank
  );
}

/**
 * A use case needs more than one tool to be worth a page. A page listing a
 * single product is thin content dressed as a landing page, so those are
 * skipped and the author gets a validator warning instead.
 */
export const MIN_TOOLS_FOR_USE_CASE_PAGE = 2;

export function publishableUseCases() {
  return USE_CASES.filter(
    (u) => toolsForUseCase(u.slug).length >= MIN_TOOLS_FOR_USE_CASE_PAGE
  );
}

export function useCaseBySlug(slug: string) {
  return USE_CASES.find((u) => u.slug === slug);
}

export function guidesForUseCase(slug: string) {
  const useCase = useCaseBySlug(slug);
  if (!useCase) return [];
  return useCase.guideSlugs
    .map((s) => GUIDE_SUMMARIES[s])
    .filter((s): s is string => Boolean(s));
}

/**
 * Guides that actually mention a tool.
 *
 * Derived by inverting the guides' own picks arrays rather than by storing a
 * tool-to-guides relationship anywhere. Storing it in both places would let
 * the two disagree, and the failure would be silent: a guide recommending a
 * tool with no back-link from the tool page, which is exactly the edge that
 * was missing from the Tool to Guide link chain.
 */
export function guidesMentioningTool(toolSlug: string): Array<{
  slug: string;
  h1: string;
  summary: string;
  intent: string;
}> {
  return GUIDES.filter((g) => g.picks.some((p) => p.toolSlug === toolSlug)).map(
    (g) => ({
      slug: g.slug,
      h1: g.h1,
      summary: GUIDE_SUMMARIES[g.slug] ?? g.intro.slice(0, 120),
      intent: g.intent
    })
  );
}

export function audiencesFor(tool: Tool) {
  return tool.targetUsers
    .map((slug) => AUDIENCES.find((a) => a.slug === slug))
    .filter((a): a is (typeof AUDIENCES)[number] => Boolean(a));
}

/**
 * Tools for an audience, ordered by editorial rank.
 *
 * Derived from each tool's own targetUsers field for the same reason use-case
 * tools are derived rather than stored: one relationship, one source.
 */
export function toolsForAudience(slug: string): Tool[] {
  return TOOLS.filter((t) => t.targetUsers.includes(slug)).sort(
    (a, b) => a.editorRank - b.editorRank
  );
}

/**
 * An audience page needs more than one tool to be worth publishing. Below
 * this the page is a single product with a heading, which is the same
 * thin-content failure the use-case pages guard against.
 */
export const MIN_TOOLS_FOR_AUDIENCE_PAGE = 2;

export function publishableAudiences() {
  return AUDIENCES.filter(
    (a) => toolsForAudience(a.slug).length >= MIN_TOOLS_FOR_AUDIENCE_PAGE
  );
}

export function audienceBySlug(slug: string) {
  return AUDIENCES.find((a) => a.slug === slug);
}

export function subcategoryFor(tool: Tool) {
  return subcategoriesFor(tool.category).find((s) => s.slug === tool.subcategory);
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/** Formats an ISO date as "September 2026" for freshness display. */
export function formatMonthYear(iso: string): string {
  const [y, m] = iso.split('-').map(Number);
  if (!y || !m || m < 1 || m > 12) return iso;
  return `${MONTHS[m - 1]} ${y}`;
}

/**
 * Formats an ISO date as "14 March 2023", falling back to month precision
 * when that is all the record holds. Partial dates are legitimate: some
 * products publicly launched in a month without recording a day.
 */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || m < 1 || m > 12) return iso;
  if (!d) return MONTHS[m - 1] + ' ' + y;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
