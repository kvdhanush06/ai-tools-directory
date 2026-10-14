import type { Tool } from '../data/types.ts';
import { AUTHOR, absUrl } from '../consts.ts';
import { getCategory, PLATFORMS } from './tools.ts';

export interface FaqEntry {
  q: string;
  a: string;
}

const SCHEMA = 'https://schema.org';

function tierAmount(price: string): string | undefined {
  const numeric = price.replace(/[^0-9.]/g, '');
  if (!numeric) return undefined;
  const n = Number(numeric);
  return Number.isFinite(n) ? n.toFixed(2) : undefined;
}

/**
 * SoftwareApplication markup for a tool page.
 *
 * Replaces an implementation that hardcoded price "0" and InStock for
 * every tool regardless of pricing model, which described 13 of the 32
 * paid products incorrectly. Offers are now derived from the pricing
 * tiers rendered in the sidebar, so the markup and the visible table
 * cannot disagree.
 *
 * Tiers whose price is not a known number are omitted from offers rather
 * than guessed. Only attributes backed by visible page content are
 * emitted: there is no aggregateRating, because the site collects no
 * ratings, and no review, because none are published.
 */
export function toolSoftwareApplication(tool: Tool) {
  const cat = getCategory(tool.category);
  const pageUrl = absUrl(`/tool/${tool.slug}`);

  const offers = tool.pricingTiers.flatMap((tier) => {
    if (tier.price === 'Custom') {
      return [
        {
          '@type': 'Offer',
          name: tier.name,
          url: tool.pricingUrl ? absUrl(tool.pricingUrl) : pageUrl
        }
      ];
    }
    const amount = tierAmount(tier.price);
    if (amount === undefined) return [];
    return [
      {
        '@type': 'Offer',
        name: tier.name,
        price: amount,
        priceCurrency: 'USD',
        availability: `${SCHEMA}InStock`,
        url: tool.pricingUrl ? absUrl(tool.pricingUrl) : pageUrl
      }
    ];
  });

  const operatingSystems = tool.platforms
    .filter((p) => p !== 'api' && p !== 'web')
    .map((p) => PLATFORMS[p].label);

  return {
    '@type': 'SoftwareApplication',
    '@id': `${pageUrl}#software`,
    name: tool.name,
    ...(tool.previousNames?.length ? { alternateName: tool.previousNames } : {}),
    url: pageUrl,
    description: tool.description,
    applicationCategory: cat?.schemaCategory ?? 'SoftwareApplication',
    applicationSubCategory: tool.subcategory.replace(/-/g, ' '),
    ...(operatingSystems.length ? { operatingSystem: operatingSystems.join(', ') } : {}),
    isAccessibleForFree: tool.freePlan,
    ...(offers.length ? { offers } : {}),
    /**
     * The author of a tool is the vendor who makes it, not this site. It is
     * an Organization because that is what a company is, and it is distinct
     * from the publishing entity in the site-level graph.
     */
    author: {
      '@type': 'Organization',
      name: tool.company,
      ...(tool.country
        ? {
            address: {
              '@type': 'PostalAddress',
              addressCountry: tool.country
            }
          }
        : {})
    },
    dateModified: tool.verifiedAt,
    keywords: [
      cat?.name,
      tool.subcategory.replace(/-/g, ' '),
      ...tool.useCases.map((u) => u.replace(/-/g, ' '))
    ]
      .filter(Boolean)
      .join(', ')
  };
}

/**
 * FAQPage markup, generated from the same array that renders the visible
 * definition list. A page with no visible FAQ must not emit this.
 */
export function faqPage(faq: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: entry.a }
    }))
  };
}

export function itemListOfTools(tools: Tool[], name: string) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: tools.length,
    itemListElement: tools.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absUrl(`/tool/${t.slug}`),
      name: t.name
    }))
  };
}

export function collectionPage(name: string, path: string, description: string) {
  return {
    '@type': 'CollectionPage',
    '@id': `${absUrl(path)}#collection`,
    name,
    url: absUrl(path),
    description,
    isPartOf: { '@id': `${absUrl('/')}#website` }
  };
}

export function articleNode(options: {
  headline: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    '@type': 'Article',
    '@id': `${absUrl(options.path)}#article`,
    headline: options.headline,
    description: options.description,
    url: absUrl(options.path),
    mainEntityOfPage: absUrl(options.path),
    datePublished: options.publishedAt,
    dateModified: options.updatedAt,
    author: { '@id': AUTHOR.personId },
    publisher: { '@id': AUTHOR.personId },
    inLanguage: 'en'
  };
}
