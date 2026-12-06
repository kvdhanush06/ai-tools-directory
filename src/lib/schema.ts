import type { Tool } from '../data/types.ts';
import { AUTHOR, absUrl } from '../consts.ts';
import { getCategory, PLATFORMS } from './tools.ts';
import { fieldPresentation, listItemPresentation, pricingRows } from './tool-facts.ts';

/** Serialize JSON for a raw script element without allowing HTML markup breakout. */
export function safeJsonForHtml(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined) throw new TypeError('Expected a JSON-serializable value');

  return json.replace(/[<>&\u2028\u2029]/g, (character) => ({
    '<': '\\u003c',
    '>': '\\u003e',
    '&': '\\u0026',
    '\u2028': '\\u2028',
    '\u2029': '\\u2029'
  })[character] ?? character);
}

export interface FaqEntry {
  question: string;
  answer: string;
  structuredAnswer?: string;
}

export function toolSoftwareApplication(tool: Tool, today = new Date().toISOString().slice(0, 10)) {
  return toolSoftwareApplicationPresentation(tool, today).markup;
}

// Machine-readable assertions can only use current, verified visible values.
export function toolSoftwareApplicationPresentation(tool: Tool, today: string) {
  const reviewDates: Record<string, string> = {};
  const offerReviewDates: string[] = [];
  function isVerified(path: string, property?: string) {
    const check = fieldPresentation(tool, path, today);
    if (property && check.currentVerified && check.nextReviewAt) {
      if (!reviewDates[property] || check.nextReviewAt < reviewDates[property]) reviewDates[property] = check.nextReviewAt;
    }
    return check.currentVerified;
  }

  const pageUrl = absUrl(`/tool/${tool.slug}`);
  const offers = pricingRows(tool, today).flatMap((tier) => {
    if (!tier.priceCheck.currentVerified) return [];
    // A price string with an ambiguous currency is insufficient for an Offer.
    const amount = /^(?:USD \$?)(\d+(?:\.\d{1,2})?)$|^\$?(\d+(?:\.\d{1,2})?) USD$/.exec(tier.price);
    if (!amount) return [];
    const price = Number(amount[1] ?? amount[2]);
    if (!Number.isFinite(price)) return [];
    if (tier.priceCheck.nextReviewAt) offerReviewDates.push(tier.priceCheck.nextReviewAt);
    return [{
      '@type': 'Offer',
      price: price.toFixed(2),
      priceCurrency: 'USD',
      url: pageUrl
    }];
  });

  const operatingSystems = listItemPresentation(tool, 'platforms', today).flatMap(({ value, check }) => {
    if (!value || value === 'api' || value === 'web' || !check.currentVerified) return [];
    const label = PLATFORMS[value].label;
    if (check.nextReviewAt) reviewDates[`operatingSystem.${label}`] = check.nextReviewAt;
    return [label];
  });
  const alternateNames = listItemPresentation(tool, 'previousNames', today).flatMap(({ value, check }) => {
    if (!value || !check.currentVerified) return [];
    if (check.nextReviewAt) reviewDates[`alternateName.${value}`] = check.nextReviewAt;
    return [value];
  });

  const markup = {
    '@type': 'SoftwareApplication',
    '@id': `${pageUrl}#software`,
    name: tool.name,
    ...(alternateNames.length ? { alternateName: alternateNames } : {}),
    url: pageUrl,
    ...(isVerified('description', 'description') ? { description: tool.description } : {}),
    ...(isVerified('category', 'applicationCategory') ? { applicationCategory: getCategory(tool.category)?.schemaCategory } : {}),
    ...(isVerified('subcategory', 'applicationSubCategory') ? { applicationSubCategory: tool.subcategory.replace(/-/g, ' ') } : {}),
    ...(operatingSystems.length ? { operatingSystem: operatingSystems.join(', ') } : {}),
    ...((!tool.freePlan || offers.some(({ price }) => price === '0.00')) && isVerified('freePlan', 'isAccessibleForFree')
      ? { isAccessibleForFree: tool.freePlan }
      : {}),
    ...(offers.length ? { offers } : {}),
    ...(isVerified('company', 'author') ? { author: {
      '@type': 'Organization', name: tool.company,
      ...(isVerified('country', 'author.address') ? { address: { '@type': 'PostalAddress', addressCountry: tool.country } } : {})
    } } : {})
  };
  return { markup, reviewDates, offerReviewDates };
}

/** Build FAQ markup from the entries rendered in the page definition list. */
export function faqPage(faq: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.structuredAnswer ?? entry.answer }
    }))
  };
}

export function itemListOfTools(tools: Tool[], name: string) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absUrl(`/tool/${tool.slug}`),
      name: tool.name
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
