import { z } from 'astro/zod';

const NonBlankStringSchema = z.string().refine((value) => value.trim().length > 0, 'Expected non-blank text');
const SlugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Expected a lowercase kebab-case slug');
const TextListSchema = z.array(NonBlankStringSchema);
const SlugListSchema = z.array(SlugSchema);
const UnsafeUrlCharacterPattern = /[\s\u0000-\u001f\u007f-\u009f\\]/u;
const HostnameLabelPattern = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export const HttpsUrlSchema = z.string().refine((value) => {
  if (!value.startsWith('https://') || UnsafeUrlCharacterPattern.test(value)) return false;

  const url = URL.parse(value);
  if (!url || url.username || url.password) return false;

  // The URL parser validates bracketed IP addresses. Check DNS label syntax separately.
  if (url.hostname.startsWith('[')) return true;
  const hostname = url.hostname.replace(/\.$/, '');
  return hostname.length <= 253 && hostname.split('.').every((label) => HostnameLabelPattern.test(label));
}, 'Expected an HTTPS URL with a valid hostname and without credentials or unsafe characters');

const AssetUrlSchema = z.string().refine((value) => {
  if (value.startsWith('/') && !value.startsWith('//')) return !UnsafeUrlCharacterPattern.test(value);
  return HttpsUrlSchema.safeParse(value).success;
}, 'Expected a safe root-relative asset path or HTTPS URL');

export const DateStringSchema = z.iso.date();
const LaunchDateSchema = z.string().refine((value) => {
  const fullDate = value.length === 7 ? `${value}-01` : value;
  return DateStringSchema.safeParse(fullDate).success;
}, 'Expected a valid YYYY-MM or YYYY-MM-DD date');

export const ToolStatusSchema = z.enum(['active', 'acquired', 'renamed', 'pivoted', 'beta', 'discontinued']);
export const PricingModelSchema = z.enum(['free', 'freemium', 'paid', 'usage-based', 'open-source']);
export const PlatformSchema = z.enum(['web', 'ios', 'android', 'macos', 'windows', 'linux', 'api']);

export const VerificationStatusSchema = z.enum([
  'verified', 'partially-verified', 'vendor-stated', 'independently-tested',
  'community-submitted', 'not-independently-verified', 'not-disclosed',
  'unknown', 'not-applicable', 'stale', 'disputed', 'unavailable'
]);

export const ClaimEvidenceSchema = z.strictObject({
  id: NonBlankStringSchema,
  sourceUrl: HttpsUrlSchema,
  sourceTitle: NonBlankStringSchema,
  sourceType: z.enum([
    'official-pricing', 'official-product', 'official-documentation',
    'official-api-documentation', 'official-changelog', 'official-security',
    'official-repository', 'official-package-registry', 'independent-reporting',
    'independent-testing', 'submission'
  ]),
  publisher: NonBlankStringSchema,
  locator: z.string().optional(),
  observedValue: NonBlankStringSchema,
  firstObservedAt: DateStringSchema,
  lastCheckedAt: DateStringSchema,
  status: VerificationStatusSchema,
  reviewer: z.string().optional(),
  method: NonBlankStringSchema,
  confidence: z.enum(['high', 'medium', 'low']).optional()
});

export const FieldClaimSchema = z.strictObject({
  fieldPath: NonBlankStringSchema,
  status: VerificationStatusSchema,
  evidence: z.array(ClaimEvidenceSchema),
  nextReviewAt: DateStringSchema.optional()
});

export const InteroperabilityClaimSchema = z.strictObject({
  protocol: z.enum(['mcp', 'a2a', 'rest', 'openapi', 'plugin']),
  role: z.enum(['client', 'server', 'host', 'gateway', 'registry', 'agent']),
  version: NonBlankStringSchema.optional(),
  transport: TextListSchema.optional(),
  official: z.boolean(),
  documentationUrl: HttpsUrlSchema,
  testedAt: DateStringSchema.optional(),
  evidenceIds: TextListSchema
});

export const GovernanceDisclosureSchema = z.strictObject({
  facet: z.enum([
    'sso', 'scim', 'rbac', 'audit-logs', 'encryption-in-transit', 'encryption-at-rest',
    'data-retention', 'data-deletion', 'customer-data-training-policy', 'data-residency',
    'private-deployment', 'self-hosting', 'dpa', 'subprocessors', 'vulnerability-disclosure',
    'security-contact', 'soc-2', 'iso-27001', 'hipaa-documentation', 'enterprise-administration'
  ]),
  status: VerificationStatusSchema,
  disclosure: NonBlankStringSchema.optional(),
  scope: NonBlankStringSchema.optional(),
  documentationUrl: HttpsUrlSchema.optional(),
  checkedAt: DateStringSchema.optional(),
  evidenceIds: TextListSchema
});

export const PricingTierSchema = z.strictObject({
  name: NonBlankStringSchema,
  price: NonBlankStringSchema,
  period: z.enum(['month', 'year', 'one-time', 'custom']),
  highlights: TextListSchema,
  limits: z.string().optional()
});

export const ToolSchema = z.strictObject({
  slug: SlugSchema,
  name: NonBlankStringSchema,
  previousNames: TextListSchema.optional(),
  logo: AssetUrlSchema.optional(),
  website: HttpsUrlSchema,
  pricingUrl: HttpsUrlSchema.optional(),
  description: NonBlankStringSchema,
  tagline: NonBlankStringSchema,
  category: SlugSchema,
  subcategory: SlugSchema,
  useCases: SlugListSchema,
  pricing: PricingModelSchema,
  pricingNote: z.string(),
  pricingTiers: z.array(PricingTierSchema).min(1),
  freePlan: z.boolean(),
  freePlanNote: z.string(),
  trial: z.boolean(),
  trialNote: z.string(),
  platforms: z.array(PlatformSchema),
  api: z.boolean(),
  apiNote: z.string(),
  integrations: TextListSchema,
  targetUsers: SlugListSchema,
  features: TextListSchema.min(1),
  alternatives: SlugListSchema,
  competitors: TextListSchema.optional(),
  pros: TextListSchema.min(1),
  limitations: TextListSchema.min(1),
  company: NonBlankStringSchema,
  country: NonBlankStringSchema,
  launched: LaunchDateSchema,
  openSource: z.boolean(),
  screenshots: z.array(AssetUrlSchema).optional(),
  status: ToolStatusSchema,
  statusNote: z.string().optional(),
  editorRank: z.number().min(1),
  verifiedAt: DateStringSchema,
  needsVerification: z.boolean(),
  secondaryCategories: SlugListSchema.optional(),
  capabilities: SlugListSchema.optional(),
  deployment: SlugListSchema.optional(),
  fieldClaims: z.array(FieldClaimSchema).optional(),
  interoperability: z.array(InteroperabilityClaimSchema).optional(),
  governanceDisclosures: z.array(GovernanceDisclosureSchema).optional()
});

const NamedTaxonomySchema = z.strictObject({
  slug: SlugSchema,
  name: NonBlankStringSchema,
  desc: NonBlankStringSchema
});

export const CategorySchema = NamedTaxonomySchema.extend({
  longDesc: NonBlankStringSchema,
  schemaCategory: NonBlankStringSchema,
  order: z.number()
});

export const SubcategorySchema = NamedTaxonomySchema.extend({
  category: SlugSchema
});

export const UseCaseSchema = NamedTaxonomySchema.extend({
  shortName: NonBlankStringSchema,
  longDesc: NonBlankStringSchema,
  guideSlugs: SlugListSchema
});

export const AudienceSchema = NamedTaxonomySchema.extend({
  pageTitle: NonBlankStringSchema,
  metaTitle: NonBlankStringSchema,
  metaDescription: NonBlankStringSchema,
  longDesc: NonBlankStringSchema,
  notFor: TextListSchema,
  startHere: TextListSchema
});

const FaqSchema = z.array(z.strictObject({
  q: NonBlankStringSchema,
  a: NonBlankStringSchema
}));

export const GuideBlockSchema = z.strictObject({
  heading: NonBlankStringSchema.optional(),
  paragraphs: TextListSchema.optional(),
  list: TextListSchema.optional()
});

export const GuidePickSchema = z.strictObject({
  toolSlug: SlugSchema,
  reason: NonBlankStringSchema
});

export const GuideSchema = z.strictObject({
  slug: SlugSchema,
  title: NonBlankStringSchema,
  intent: z.enum(['best', 'how-to', 'vs', 'free', 'tutorial', 'use-case']),
  h1: NonBlankStringSchema,
  metaTitle: NonBlankStringSchema,
  metaDescription: NonBlankStringSchema,
  intro: NonBlankStringSchema,
  picksHeading: NonBlankStringSchema,
  picks: z.array(GuidePickSchema),
  sections: z.array(GuideBlockSchema),
  faq: FaqSchema,
  publishedAt: DateStringSchema,
  updatedAt: DateStringSchema
});

export const ComparisonRowSchema = z.strictObject({
  label: NonBlankStringSchema,
  values: z.record(SlugSchema, NonBlankStringSchema)
});

export const ComparisonSchema = z.strictObject({
  slug: SlugSchema,
  title: NonBlankStringSchema,
  tools: SlugListSchema,
  intro: NonBlankStringSchema,
  verdict: NonBlankStringSchema,
  rows: z.array(ComparisonRowSchema),
  faq: FaqSchema,
  updatedAt: DateStringSchema
});

export const AlternativeSchema = z.strictObject({
  slug: SlugSchema,
  title: NonBlankStringSchema,
  focusTool: SlugSchema,
  intro: NonBlankStringSchema,
  picks: z.array(GuidePickSchema),
  whenNotToSwitch: TextListSchema,
  faq: FaqSchema,
  updatedAt: DateStringSchema
});
