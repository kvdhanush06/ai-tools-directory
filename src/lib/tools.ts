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
import { matchesSearchTerm } from './search-match.ts';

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
  | 'editorial'
  | 'name-asc'
  | 'name-desc'
  | 'price-asc';

export const TOOL_SORTS: Array<{ value: ToolSort; label: string }> = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'editorial', label: 'Editorial order' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'price-asc', label: 'Free first' }
];

/** Normalize searchable text while keeping matching accents and punctuation independent. */
export function normalizeSearchText(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}

function searchCorpus(tool: Tool): string {
  const subcategoryName = tool.subcategory.replace(/-/g, ' ');
  const categoryName = getCategory(tool.category)?.name ?? tool.category;
  const useCaseLabels = tool.useCases
    .map((slug) => USE_CASES.find((useCase) => useCase.slug === slug))
    .filter(Boolean)
    .map((useCase) => `${useCase!.name} ${useCase!.shortName} ${useCase!.desc}`);
  const audienceLabels = tool.targetUsers
    .map((slug) => AUDIENCES.find((audience) => audience.slug === slug)?.name ?? '')
    .filter(Boolean);
  return [
    tool.name,
    ...(tool.previousNames ?? []),
    tool.tagline,
    tool.description,
    categoryName,
    subcategoryName,
    tool.company,
    tool.pricing,
    tool.pricingNote,
    ...useCaseLabels,
    ...audienceLabels,
    tool.features.join(' '),
    tool.integrations.join(' ')
  ].map((searchableValue) => normalizeSearchText(searchableValue)).join(' ');
}

const searchIndex = new Map<string, string>(
  TOOLS.map((tool) => [tool.slug, searchCorpus(tool)])
);
const searchTokens = new Map([...searchIndex].map(([slug, corpus]) => [
  slug,
  [...new Set(corpus.split(' ').filter(Boolean))]
]));

export function scoreToolQuery(tool: Tool, query: string): number {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return 0;
  const queryTerms = normalizedQuery.split(' ');
  const normalizedName = normalizeSearchText(tool.name);
  const normalizedPreviousNames = normalizeSearchText((tool.previousNames ?? []).join(' '));
  const searchableText = searchIndex.get(tool.slug) ?? '';
  const searchableTokens = searchTokens.get(tool.slug) ?? [];
  if (!queryTerms.every((term) => searchableText.includes(term)
    || searchableTokens.some((token) => matchesSearchTerm(term, token)))) return 0;
  let score = 0;
  if (normalizedName === normalizedQuery) score += 1000;
  else if (normalizedName.startsWith(normalizedQuery)) score += 500;
  else if (normalizedName.includes(normalizedQuery)) score += 250;
  for (const term of queryTerms) {
    if (normalizedName.split(' ').includes(term)) score += 100;
    else if (normalizedName.includes(term)) score += 60;
    if (normalizedPreviousNames.split(' ').includes(term)) score += 45;
    if (tool.features.some((feature) => normalizeSearchText(feature).split(' ').includes(term))) score += 30;
    if (searchableText.includes(term)) score += 5;
  }
  return score;
}

function matchesQuery(tool: Tool, query: string): boolean {
  return scoreToolQuery(tool, query) > 0;
}

function sortTools(tools: Tool[], sort: ToolSort, query?: string): Tool[] {
  const sortedTools = [...tools];
  switch (sort) {
    case 'name-asc':
      return sortedTools.sort((first, second) => first.name.localeCompare(second.name));
    case 'name-desc':
      return sortedTools.sort((first, second) => second.name.localeCompare(first.name));
    case 'price-asc':
      return sortedTools.sort((first, second) => {
        const freePlanDifference = Number(second.freePlan) - Number(first.freePlan);
        return freePlanDifference !== 0 ? freePlanDifference : first.editorRank - second.editorRank;
      });
    case 'editorial':
      return sortedTools.sort((first, second) => first.editorRank - second.editorRank);
    case 'relevance':
    default: {
      const normalizedQuery = normalizeSearchText(query ?? '');
      if (!normalizedQuery) return sortedTools.sort((first, second) => first.editorRank - second.editorRank || first.name.localeCompare(second.name));
      return sortedTools
        .map((tool) => ({ tool, score: scoreToolQuery(tool, normalizedQuery) }))
        .filter(({ score }) => score > 0)
        .sort((first, second) => second.score - first.score
          || first.tool.name.localeCompare(second.tool.name)
          || first.tool.slug.localeCompare(second.tool.slug))
        .map(({ tool }) => tool);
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
    if (platforms?.length && !platforms.some((platform) => tool.platforms.includes(platform as never))) {
      return false;
    }
    if (useCases?.length && !useCases.some((useCase) => tool.useCases.includes(useCase))) {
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
  return sortTools(matched, sort === 'relevance' ? 'editorial' : sort);
}

export function searchTools(query: string, sort: ToolSort = 'relevance'): Tool[] {
  const matches = TOOLS.filter((tool) => matchesQuery(tool, query));
  return sortTools(matches, sort, query);
}

/** Rank related tools by shared attributes, then fill remaining slots by editorial order. */
export function relatedTools(tool: Tool, limit = 6): Tool[] {
  const scoredTools = TOOLS.filter((candidate) => candidate.slug !== tool.slug).map((candidate) => {
    let score = 0;
    const sharedUseCases = candidate.useCases.filter((useCase) => tool.useCases.includes(useCase)).length;
    const sharedPlatforms = candidate.platforms.filter((platform) => tool.platforms.includes(platform)).length;
    const sharedUsers = candidate.targetUsers.filter((user) => tool.targetUsers.includes(user)).length;
    score += sharedUseCases * 3;
    score += sharedPlatforms;
    score += sharedUsers;
    if (tool.alternatives.includes(candidate.slug)) score += 5;
    if (candidate.alternatives.includes(tool.slug)) score += 5;
    if (candidate.category === tool.category) score += 2;
    if (candidate.subcategory === tool.subcategory) score += 2;
    return { tool: candidate, score };
  });

  const rankedTools = scoredTools
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score || first.tool.editorRank - second.tool.editorRank)
    .map(({ tool }) => tool);

  if (rankedTools.length >= limit) return rankedTools.slice(0, limit);

  const seenSlugs = new Set(rankedTools.map((candidate) => candidate.slug));
  for (const candidate of toolsByRank()) {
    if (rankedTools.length >= limit) break;
    if (candidate.slug === tool.slug || seenSlugs.has(candidate.slug)) continue;
    rankedTools.push(candidate);
  }
  return rankedTools.slice(0, limit);
}

/** Return curated alternatives first, then tools in the same subcategory. */
export function alternativesFor(tool: Tool, limit = 6): Tool[] {
  const alternatives: Tool[] = [];
  const addAlternative = (candidate: Tool | undefined) => {
    if (candidate && candidate.slug !== tool.slug && !alternatives.some((item) => item.slug === candidate.slug)) {
      alternatives.push(candidate);
    }
  };

  for (const slug of tool.alternatives) addAlternative(getTool(slug));
  for (const candidate of toolsByRank()) {
    if (alternatives.length >= limit) break;
    if (candidate.subcategory === tool.subcategory) addAlternative(candidate);
  }
  return alternatives.slice(0, limit);
}

/** Tools in a category, ordered so non-active statuses sort last. */
export function toolsForCategoryPage(category: string): Tool[] {
  return toolsByCategory(category).sort((first, second) => {
    const firstStatusRank = first.status === 'active' || first.status === 'beta' ? 0 : 1;
    const secondStatusRank = second.status === 'active' || second.status === 'beta' ? 0 : 1;
    return firstStatusRank - secondStatusRank || first.editorRank - second.editorRank;
  });
}

export function toolCounts() {
  return {
    total: TOOLS.length,
    free: TOOLS.filter((tool) => tool.freePlan).length,
    api: TOOLS.filter((tool) => tool.api).length,
    openSource: TOOLS.filter((tool) => tool.openSource).length,
    needsVerification: TOOLS.filter((tool) => tool.needsVerification).length
  };
}

export function useCasesFor(tool: Tool) {
  return tool.useCases
    .map((slug) => USE_CASES.find((useCase) => useCase.slug === slug))
    .filter((useCase): useCase is (typeof USE_CASES)[number] => Boolean(useCase));
}

/** Derive use-case membership from each tool's own tags. */
export function toolsForUseCase(slug: string): Tool[] {
  return TOOLS.filter((tool) => tool.useCases.includes(slug)).sort(
    (first, second) => first.editorRank - second.editorRank
  );
}

/** Pages need at least two tools to provide useful choice. */
export const MIN_TOOLS_FOR_USE_CASE_PAGE = 2;

export function publishableUseCases() {
  return USE_CASES.filter((useCase) => toolsForUseCase(useCase.slug).length >= MIN_TOOLS_FOR_USE_CASE_PAGE);
}

export function useCaseBySlug(slug: string) {
  return USE_CASES.find((useCase) => useCase.slug === slug);
}

export function guidesForUseCase(slug: string) {
  const useCase = useCaseBySlug(slug);
  if (!useCase) return [];
  return useCase.guideSlugs
    .map((guideSlug) => GUIDE_SUMMARIES[guideSlug])
    .filter((summary): summary is string => Boolean(summary));
}

/** Derive tool guide links from the guide recommendations. */
export function guidesMentioningTool(toolSlug: string): Array<{
  slug: string;
  h1: string;
  summary: string;
  intent: string;
}> {
  return GUIDES.filter((guide) => guide.picks.some((pick) => pick.toolSlug === toolSlug)).map(
    (guide) => ({
      slug: guide.slug,
      h1: guide.h1,
      summary: GUIDE_SUMMARIES[guide.slug] ?? guide.intro.slice(0, 120),
      intent: guide.intent
    })
  );
}

export function audiencesFor(tool: Tool) {
  return tool.targetUsers
    .map((slug) => AUDIENCES.find((audience) => audience.slug === slug))
    .filter((audience): audience is (typeof AUDIENCES)[number] => Boolean(audience));
}

/** Derive audience membership from each tool's own target-user tags. */
export function toolsForAudience(slug: string): Tool[] {
  return TOOLS.filter((tool) => tool.targetUsers.includes(slug)).sort(
    (first, second) => first.editorRank - second.editorRank
  );
}

/** Pages need at least two tools to provide useful choice. */
export const MIN_TOOLS_FOR_AUDIENCE_PAGE = 2;

export function publishableAudiences() {
  return AUDIENCES.filter((audience) => toolsForAudience(audience.slug).length >= MIN_TOOLS_FOR_AUDIENCE_PAGE);
}

export function audienceBySlug(slug: string) {
  return AUDIENCES.find((audience) => audience.slug === slug);
}

export function subcategoryFor(tool: Tool) {
  return subcategoriesFor(tool.category).find((subcategory) => subcategory.slug === tool.subcategory);
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/** Format an ISO date as a month and year for freshness labels. */
export function formatMonthYear(iso: string): string {
  const [year, month] = iso.split('-').map(Number);
  if (!year || !month || month < 1 || month > 12) return iso;
  return `${MONTHS[month - 1]} ${year}`;
}

/** Format an ISO date with day precision when available. */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || month < 1 || month > 12) return iso;
  if (!day) return MONTHS[month - 1] + ' ' + year;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
