import { defineCollection } from 'astro:content';
import type { Loader } from 'astro/loaders';
import { ALTERNATIVES } from './data/alternatives.ts';
import { categories } from './data/categories.ts';
import { COMPARISONS } from './data/comparisons.ts';
import { GUIDES } from './data/guides.ts';
import { AlternativeSchema, ComparisonSchema, GuideSchema, ToolSchema } from './data/schema.ts';
import { AUDIENCES, SUBCATEGORIES, USE_CASES } from './data/taxonomy.ts';
import { TOOLS } from './data/tools.ts';

function directoryLoader<T extends { slug: string }>(filePath: string, records: readonly T[]): Loader {
  return {
    name: filePath,
    async load({ parseData, store }) {
      const ids = new Set<string>();
      const entries = [];
      for (const [index, record] of records.entries()) {
        if (record == null) throw new Error(`${filePath}: record #${index + 1} must be an object`);

        const id = record.slug;
        if (ids.has(id)) throw new Error(`${filePath}: duplicate slug "${id}"`);

        const data = await parseData({ id, data: record, filePath });
        ids.add(id);
        entries.push({ id, data });
      }

      store.clear();
      for (const entry of entries) store.set(entry);
    }
  };
}

function requireReference(source: string, target: string, validTargets: Set<string>): void {
  if (!validTargets.has(target)) throw new Error(`${source} references unknown slug "${target}"`);
}

function validateDirectoryReferences(): void {
  const categorySlugs = new Set(categories.map(({ slug }) => slug));
  const subcategoriesBySlug = new Map(SUBCATEGORIES.map((subcategory) => [subcategory.slug, subcategory]));
  const subcategorySlugs = new Set(subcategoriesBySlug.keys());
  const useCaseSlugs = new Set(USE_CASES.map(({ slug }) => slug));
  const audienceSlugs = new Set(AUDIENCES.map(({ slug }) => slug));
  const toolSlugs = new Set(TOOLS.map(({ slug }) => slug));
  const guideSlugs = new Set(GUIDES.map(({ slug }) => slug));

  for (const tool of TOOLS) {
    requireReference(`tool "${tool.slug}" category`, tool.category, categorySlugs);
    const subcategory = subcategoriesBySlug.get(tool.subcategory);
    requireReference(`tool "${tool.slug}" subcategory`, tool.subcategory, subcategorySlugs);
    if (subcategory?.category !== tool.category) {
      throw new Error(`tool "${tool.slug}" subcategory "${tool.subcategory}" does not belong to category "${tool.category}"`);
    }
    for (const slug of tool.useCases) requireReference(`tool "${tool.slug}" use case`, slug, useCaseSlugs);
    for (const slug of tool.targetUsers) requireReference(`tool "${tool.slug}" audience`, slug, audienceSlugs);
    for (const slug of tool.secondaryCategories ?? []) requireReference(`tool "${tool.slug}" secondary category`, slug, categorySlugs);
    for (const slug of tool.alternatives) requireReference(`tool "${tool.slug}" alternative`, slug, toolSlugs);
  }

  for (const useCase of USE_CASES) {
    for (const slug of useCase.guideSlugs) requireReference(`use case "${useCase.slug}" guide`, slug, guideSlugs);
  }
  for (const guide of GUIDES) {
    for (const pick of guide.picks) requireReference(`guide "${guide.slug}" tool`, pick.toolSlug, toolSlugs);
  }
  for (const comparison of COMPARISONS) {
    for (const slug of comparison.tools) requireReference(`comparison "${comparison.slug}" tool`, slug, toolSlugs);
    for (const row of comparison.rows) {
      for (const slug of Object.keys(row.values)) {
        requireReference(`comparison "${comparison.slug}" row "${row.label}" tool`, slug, new Set(comparison.tools));
      }
    }
  }
  for (const alternative of ALTERNATIVES) {
    requireReference(`alternative "${alternative.slug}" focus tool`, alternative.focusTool, toolSlugs);
    for (const pick of alternative.picks) requireReference(`alternative "${alternative.slug}" pick`, pick.toolSlug, toolSlugs);
  }
}

validateDirectoryReferences();

export const collections = {
  tools: defineCollection({ loader: directoryLoader('src/data/tools.ts', TOOLS), schema: ToolSchema }),
  guides: defineCollection({ loader: directoryLoader('src/data/guides.ts', GUIDES), schema: GuideSchema }),
  comparisons: defineCollection({ loader: directoryLoader('src/data/comparisons.ts', COMPARISONS), schema: ComparisonSchema }),
  alternatives: defineCollection({ loader: directoryLoader('src/data/alternatives.ts', ALTERNATIVES), schema: AlternativeSchema })
};
