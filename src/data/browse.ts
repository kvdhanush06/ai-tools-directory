import { TOOLS } from './tools.ts';
import type { Tool, VerificationStatus } from './types.ts';
import { fieldVerification } from '../lib/evidence.ts';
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
  field: 'freePlan' | 'api' | 'openSource';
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
      'Browse tools recorded with a free plan. See the verification status for each listing and check current limits with the vendor.',
    intro:
      'The directory records a free plan for each tool below. Check the field status beside each entry and confirm current limits on the vendor’s pricing page.',
    guidance: [
      'A free tier that resets monthly is genuinely usable. A one-time credit allowance is a trial wearing a free label, and we say so on the tool page.',
      'The number that decides whether a free plan survives contact with real work is the usage cap, not the feature list. Check the limit before committing.',
      'If you need an API at volume, free tiers rarely cover it. That is what the API filter below is for.'
    ],
    field: 'freePlan',
    facetNote: 'Some free plans are restricted to a single platform or a limited number of exports.'
  },
  {
    slug: 'with-api',
    title: 'AI tools with an API',
    h1: 'AI tools with an API',
    metaTitle: 'AI Tools With an API — Build On Top of Them',
    metaDescription:
      'Browse tools recorded with API access and see how each listing was verified. Check developer documentation for eligibility, rate limits, and pricing.',
    intro:
      'The directory records API access for these tools. Check the field status beside each entry and consult vendor documentation for access requirements.',
    guidance: [
      'A consumer subscription and an API account are usually billed separately. ChatGPT is the clearest example: the paid chat plan does not include API usage.',
      'Rate limits and context windows matter more than the headline model, because they determine whether your integration survives contact with real traffic.',
      'Open-source models and hosting providers appear here too, which is usually the right answer when you need to control where inference runs.'
    ],
    field: 'api',
    facetNote: 'Rate limits and tier restrictions apply; check the vendor documentation before building on an API.'
  },
  {
    slug: 'open-source',
    title: 'Open source AI tools',
    h1: 'Open source AI tools',
    metaTitle: 'Open Source AI Tools — Inspect, Modify, Self-Host',
    metaDescription:
      'Browse tools recorded as open source, see the verification status of each listing, and check the licence for the component you intend to use.',
    intro:
      'The directory records these tools as open source. Check the field status beside each entry and the licence for the specific software or model you plan to use.',
    guidance: [
      'Open source covers the client or library. It says nothing about the model weights, and where the weights carry their own licence you must read both.',
      'Self-hosting changes the economics rather than removing the work. You still run the infrastructure.',
      'A permissive licence on the library does not grant commercial rights to a hosted API built on someone else weights.'
    ],
    field: 'openSource',
    facetNote: 'Individual models, datasets, and hosted services may carry separate terms.'
  }
];

export const browseViewBySlug = new Map(BROWSE_VIEWS.map((v) => [v.slug, v]));

export function getBrowseView(slug: string): BrowseView | undefined {
  return browseViewBySlug.get(slug);
}

const listedStatuses = new Set<VerificationStatus>([
  'verified', 'independently-tested', 'partially-verified', 'vendor-stated',
  'community-submitted', 'not-independently-verified'
]);

export function browseResults(view: BrowseView, today = new Date().toISOString().slice(0, 10), tools: readonly Tool[] = TOOLS): Tool[] {
  return tools.filter((tool) => tool[view.field] && listedStatuses.has(fieldVerification(tool, view.field, today).status))
    .sort((a, b) => a.editorRank - b.editorRank);
}

export { formatMonthYear, SITE_URL };
