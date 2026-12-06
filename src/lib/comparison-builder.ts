import type { Tool } from '../data/types.ts';
import { fieldPresentation, listItemPresentation, pricingRows } from './tool-facts.ts';

export interface ComparisonCell {
  value: string;
  status: string;
  sources: Array<{ title: string; url: string; checkedAt: string }>;
}

export interface ComparisonFact {
  label: string;
  cells: Record<string, ComparisonCell>;
}

const scalarFields = [
  ['Pricing model', 'pricing'],
  ['Free plan', 'freePlan'],
  ['API access', 'api'],
  ['Open-source status', 'openSource'],
  ['Status', 'status']
] as const;

function comparisonCell(tool: Tool, fieldPath: string, rawValue: unknown, today: string): ComparisonCell {
  const verification = fieldPresentation(tool, fieldPath, today);
  const value = verification.sources.length > 0 && !verification.stale
    ? typeof rawValue === 'boolean' ? (rawValue ? 'Yes' : 'No') : String(rawValue)
    : 'Not independently verified';
  return {
    value,
    status: verification.text,
    sources: verification.sources.map(({ sourceTitle, sourceUrl, lastCheckedAt }) => ({
      title: sourceTitle, url: sourceUrl, checkedAt: lastCheckedAt
    }))
  };
}

/** Build only from field-specific, non-stale evidence; legacy record dates do not verify comparison cells. */
export function buildComparisonFacts(tools: readonly Tool[], today: string): ComparisonFact[] {
  const facts: ComparisonFact[] = scalarFields.map(([label, fieldPath]) => ({
    label,
    cells: Object.fromEntries(tools.map((tool) => [tool.slug, comparisonCell(tool, fieldPath, tool[fieldPath], today)]))
  }));

  facts.push({
    label: 'Platforms',
    cells: Object.fromEntries(tools.map((tool) => {
      const items = listItemPresentation(tool, 'platforms', today);
      const verified = items.filter(({ check }) => check.sources.length > 0 && !check.stale);
      const parent = fieldPresentation(tool, 'platforms', today);
      return [tool.slug, {
        value: verified.length === items.length && items.length > 0
          ? verified.map(({ value }) => value).join(', ')
          : 'Not independently verified',
        status: parent.text,
        sources: parent.sources.map(({ sourceTitle, sourceUrl, lastCheckedAt }) => ({
          title: sourceTitle, url: sourceUrl, checkedAt: lastCheckedAt
        }))
      }];
    }))
  });

  facts.push({
    label: 'Pricing details',
    cells: Object.fromEntries(tools.map((tool) => {
      const tiers = pricingRows(tool, today);
      const lines = tiers.flatMap((tier) => {
        const name = tier.nameCheck.sources.length && !tier.nameCheck.stale ? tier.name : '';
        const price = tier.priceCheck.sources.length && !tier.priceCheck.stale ? tier.price : '';
        const period = tier.periodCheck.sources.length && !tier.periodCheck.stale ? tier.period : '';
        return name || price ? [`${name || 'Plan'}: ${price || 'Price not independently verified'}${period ? ` / ${period}` : ''}`] : [];
      });
      const check = fieldPresentation(tool, 'pricingTiers', today);
      return [tool.slug, {
        value: lines.length ? lines.join('; ') : 'Not independently verified',
        status: check.text,
        sources: check.sources.map(({ sourceTitle, sourceUrl, lastCheckedAt }) => ({
          title: sourceTitle, url: sourceUrl, checkedAt: lastCheckedAt
        }))
      }];
    }))
  });

  return facts;
}
