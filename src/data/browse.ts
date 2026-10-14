import { TOOLS } from './tools.ts';
import type { Tool } from './types.ts';
import { formatMonthYear } from '../lib/tools.ts';
import { SITE_URL } from '../consts.ts';

export interface BrowseView {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Rendered above the table, visible on the page. */
  guidance: string[];
  filter: (t: Tool) => boolean;
  facetNote: string;
}

/**
 * Crawlable filter pages.
 *
 * The interactive search on /search applies these same filters in the
 * browser, but a filter that only exists as JavaScript state is invisible
 * to a crawler. Each of these is a real static page at a real URL, so
 * "free AI tools" and "AI tools with an API" are indexable and linkable.
 *
 * Every one of them links onward to the tool pages it lists, and back to
 * /ai-tools, so they sit in the internal link graph rather than floating
 * as thin landing pages.
 */
export const BROWSE_VIEWS: BrowseView[] = [
  {
    slug: 'free',
    title: 'Free AI tools',
    h1: 'Free AI tools',
    metaTitle: 'Free AI Tools — Durable Free Tiers, Not Just Trials',
    metaDescription:
      'AI tools with a free plan you can rely on. What each free tier actually includes, and where the limits bite first.',
    intro:
      'A free plan and a free trial are different things. A trial ends; a plan you can build a habit on does not. Everything here has a durable free tier, with the limit that matters noted below.',
    guidance: [
      'A free tier that resets monthly is genuinely usable. A one-time credit allowance is a trial wearing a free label, and we say so on the tool page.',
      'The number that decides whether a free plan survives contact with real work is the usage cap, not the feature list. Check the limit before committing.',
      'If you need an API at volume, free tiers rarely cover it. That is what the API filter below is for.'
    ],
    filter: (t) => t.freePlan,
    facetNote: 'Some free plans are restricted to a single platform or a limited number of exports.'
  },
  {
    slug: 'with-api',
    title: 'AI tools with an API',
    h1: 'AI tools with an API',
    metaTitle: 'AI Tools With an API — Build On Top of Them',
    metaDescription:
      'AI tools that expose a documented API, so you can call them from your own application rather than only through a web interface.',
    intro:
      'If you are building rather than browsing, the web interface is the wrong interface. Everything listed here documents an API you can call directly, with the access model noted where it differs from the consumer plan.',
    guidance: [
      'A consumer subscription and an API account are usually billed separately. ChatGPT is the clearest example: the paid chat plan does not include API usage.',
      'Rate limits and context windows matter more than the headline model, because they determine whether your integration survives contact with real traffic.',
      'Open-source models and hosting providers appear here too, which is usually the right answer when you need to control where inference runs.'
    ],
    filter: (t) => t.api,
    facetNote: 'Rate limits and tier restrictions apply; check the vendor documentation before building on an API.'
  },
  {
    slug: 'open-source',
    title: 'Open source AI tools',
    h1: 'Open source AI tools',
    metaTitle: 'Open Source AI Tools — Inspect, Modify, Self-Host',
    metaDescription:
      'AI tools published under an open-source licence, where you can read the implementation, self-host, or build on top of it.',
    intro:
      'Open source matters when you need to inspect what the software does with your data, self-host it, or modify it. The licence governs what you may do; the licence is listed on each tool page.',
    guidance: [
      'Open source covers the client or library. It says nothing about the model weights, and where the weights carry their own licence you must read both.',
      'Self-hosting changes the economics rather than removing the work. You still run the infrastructure.',
      'A permissive licence on the library does not grant commercial rights to a hosted API built on someone else weights.'
    ],
    filter: (t) => t.openSource,
    facetNote: 'The directory records the tool licence; individual models and datasets may carry separate terms.'
  }
];

export const browseViewBySlug = new Map(BROWSE_VIEWS.map((v) => [v.slug, v]));

export function getBrowseView(slug: string): BrowseView | undefined {
  return browseViewBySlug.get(slug);
}

export function browseResults(view: BrowseView): Tool[] {
  return TOOLS.filter(view.filter).sort((a, b) => a.editorRank - b.editorRank);
}

export { formatMonthYear, SITE_URL };
