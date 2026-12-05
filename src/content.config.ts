import { defineCollection } from 'astro:content';
import type { Loader } from 'astro/loaders';
import { ALTERNATIVES } from './data/alternatives.ts';
import { COMPARISONS } from './data/comparisons.ts';
import { GUIDES } from './data/guides.ts';
import { AlternativeSchema, ComparisonSchema, GuideSchema, ToolSchema } from './data/schema.ts';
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

export const collections = {
  tools: defineCollection({ loader: directoryLoader('src/data/tools.ts', TOOLS), schema: ToolSchema }),
  guides: defineCollection({ loader: directoryLoader('src/data/guides.ts', GUIDES), schema: GuideSchema }),
  comparisons: defineCollection({ loader: directoryLoader('src/data/comparisons.ts', COMPARISONS), schema: ComparisonSchema }),
  alternatives: defineCollection({ loader: directoryLoader('src/data/alternatives.ts', ALTERNATIVES), schema: AlternativeSchema })
};
