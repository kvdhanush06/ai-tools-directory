export type ToolStatus =
  | 'active'
  | 'acquired'
  | 'renamed'
  | 'pivoted'
  | 'beta'
  | 'discontinued';

export type PricingModel =
  | 'free'
  | 'freemium'
  | 'paid'
  | 'usage-based'
  | 'open-source';

export type Platform =
  | 'web'
  | 'ios'
  | 'android'
  | 'macos'
  | 'windows'
  | 'linux'
  | 'api';

export interface Category {
  slug: string;
  name: string;
  desc: string;
  longDesc: string;
  schemaCategory: string;
  order: number;
}

export interface Subcategory {
  slug: string;
  category: string;
  name: string;
  desc: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: 'month' | 'year' | 'one-time' | 'custom';
  highlights: string[];
  limits?: string;
}

export interface Tool {
  slug: string;
  name: string;
  previousNames?: string[];
  logo?: string;
  website: string;
  pricingUrl?: string;
  description: string;
  tagline: string;
  category: string;
  subcategory: string;
  useCases: string[];
  pricing: PricingModel;
  pricingNote: string;
  pricingTiers: PricingTier[];
  freePlan: boolean;
  freePlanNote: string;
  trial: boolean;
  trialNote: string;
  platforms: Platform[];
  api: boolean;
  apiNote: string;
  integrations: string[];
  targetUsers: string[];
  features: string[];
  alternatives: string[];
  competitors?: string[];
  pros: string[];
  limitations: string[];
  company: string;
  country: string;
  launched: string;
  openSource: boolean;
  screenshots?: string[];
  status: ToolStatus;
  statusNote?: string;
  editorRank: number;
  verifiedAt: string;
  needsVerification: boolean;
}

export interface UseCase {
  slug: string;
  name: string;
  shortName: string;
  desc: string;
  longDesc: string;
  guideSlugs: string[];
}

export interface Audience {
  slug: string;
  name: string;
  pageTitle: string;
  metaTitle: string;
  metaDescription: string;
  desc: string;
  longDesc: string;
  notFor: string[];
  startHere: string[];
}

export interface ComparisonRow {
  label: string;
  values: Record<string, string>;
}

export interface Comparison {
  slug: string;
  title: string;
  tools: string[];
  intro: string;
  verdict: string;
  rows: ComparisonRow[];
  faq: Array<{ q: string; a: string }>;
  updatedAt: string;
}

export interface Alternative {
  slug: string;
  title: string;
  focusTool: string;
  intro: string;
  picks: Array<{
    toolSlug: string;
    reason: string;
  }>;
  whenNotToSwitch: string[];
  faq: Array<{ q: string; a: string }>;
  updatedAt: string;
}

export interface GuideBlock {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface GuidePick {
  toolSlug: string;
  reason: string;
}

export interface Guide {
  slug: string;
  title: string;
  intent: 'best' | 'how-to' | 'vs' | 'free' | 'tutorial' | 'use-case';
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  picksHeading: string;
  picks: GuidePick[];
  sections: GuideBlock[];
  faq: Array<{ q: string; a: string }>;
  publishedAt: string;
  updatedAt: string;
}
