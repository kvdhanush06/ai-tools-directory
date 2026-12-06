import { z } from 'astro/zod';
import { evidenceMatchesValue, evidenceSupportsStatus, fieldValue, requiresClaimEvidence } from '../lib/evidence.ts';

const NonBlankStringSchema = z.string().refine((value) => value.trim().length > 0, 'Expected non-blank text');
const SlugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Expected a lowercase kebab-case slug');
const TextListSchema = z.array(NonBlankStringSchema);
const SlugListSchema = z.array(SlugSchema).refine(
  (slugs) => new Set(slugs).size === slugs.length,
  'Slugs must be unique'
);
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
const FieldPathSchema = z.string().regex(/^[a-z][a-zA-Z0-9]*(?:\.[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*)*$/, 'Expected a dot-separated field path');
const LaunchDateSchema = z.string().refine((value) => {
  const fullDate = value.length === 7 ? `${value}-01` : value;
  return DateStringSchema.safeParse(fullDate).success;
}, 'Expected a valid YYYY-MM or YYYY-MM-DD date');

export const ToolStatusSchema = z.enum(['active', 'acquired', 'renamed', 'pivoted', 'beta', 'discontinued']);
export const PricingModelSchema = z.enum([
  'free', 'free-tier', 'free-trial', 'freemium', 'paid', 'usage-based',
  'credit-based', 'seat-based', 'one-time', 'open-source', 'enterprise', 'contact-sales',
  'unknown', 'not-disclosed'
]);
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
}).refine((evidence) => evidence.firstObservedAt <= evidence.lastCheckedAt, {
  path: ['lastCheckedAt'], message: 'Expected last checked date on or after first observation'
});

export const FieldClaimSchema = z.strictObject({
  fieldPath: FieldPathSchema,
  status: VerificationStatusSchema,
  evidence: z.array(ClaimEvidenceSchema),
  nextReviewAt: DateStringSchema.optional()
}).refine((claim) => !requiresClaimEvidence(claim.status)
  || claim.evidence.some((source) => evidenceSupportsStatus(claim.status, source)), {
  path: ['evidence'], message: 'This claim status requires evidence with a matching status and source type'
});

export const ChangeEventSchema = z.strictObject({
  id: SlugSchema,
  toolSlug: SlugSchema,
  fieldPath: FieldPathSchema,
  previousValue: z.json(),
  newValue: z.json(),
  changedAt: DateStringSchema,
  evidenceIds: TextListSchema,
  actor: NonBlankStringSchema,
  reviewDecision: z.enum(['accepted', 'rejected', 'deferred', 'disputed'])
}).refine((event) => event.reviewDecision !== 'accepted' || event.evidenceIds.length > 0, {
  path: ['evidenceIds'], message: 'An accepted change requires supporting evidence'
});

export const HistoricalEvidenceSchema = z.strictObject({
  toolSlug: SlugSchema,
  fieldPath: FieldPathSchema,
  evidence: ClaimEvidenceSchema
});

export const InteroperabilityClaimSchema = z.strictObject({
  protocol: z.enum(['mcp', 'a2a', 'rest', 'openapi', 'plugin']),
  role: z.enum(['client', 'server', 'host', 'gateway', 'registry', 'agent']),
  version: NonBlankStringSchema.optional(),
  transport: TextListSchema.optional(),
  official: z.boolean(),
  documentationUrl: HttpsUrlSchema,
  testedAt: DateStringSchema.optional(),
  evidenceIds: TextListSchema.refine((ids) => new Set(ids).size === ids.length, 'Evidence IDs must be unique')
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
  evidenceIds: TextListSchema.refine((ids) => new Set(ids).size === ids.length, 'Evidence IDs must be unique')
});

export const PricingTierSchema = z.strictObject({
  name: NonBlankStringSchema,
  price: NonBlankStringSchema,
  currency: z.string().regex(/^[A-Z]{3}$/).optional(),
  billingInterval: z.enum(['month', 'year', 'one-time', 'usage', 'custom']).optional(),
  unit: NonBlankStringSchema.optional(),
  includedUsage: NonBlankStringSchema.optional(),
  overagePrice: NonBlankStringSchema.optional(),
  trialDuration: NonBlankStringSchema.optional(),
  freeTierLimits: NonBlankStringSchema.optional(),
  billingRequirements: TextListSchema.optional(),
  creditCardRequired: z.boolean().optional(),
  regionalCaveat: NonBlankStringSchema.optional(),
  priceExpiresAt: DateStringSchema.optional(),
  period: z.enum(['month', 'year', 'one-time', 'custom']),
  highlights: TextListSchema,
  limits: z.string().optional()
}).refine((tier) => !tier.billingInterval || tier.billingInterval === tier.period
  || (tier.billingInterval === 'usage' && tier.period === 'custom'), {
  path: ['period'],
  message: 'Pricing period must agree with billing interval'
});

const ToolRecordSchema = z.strictObject({
  slug: SlugSchema,
  name: NonBlankStringSchema,
  previousNames: TextListSchema.refine((names) => new Set(names).size === names.length, 'Previous names must be unique').optional(),
  logo: AssetUrlSchema.optional(),
  website: HttpsUrlSchema,
  pricingUrl: HttpsUrlSchema.optional(),
  documentationUrl: HttpsUrlSchema.optional(),
  changelogUrl: HttpsUrlSchema.optional(),
  apiDocsUrl: HttpsUrlSchema.optional(),
  description: NonBlankStringSchema,
  tagline: NonBlankStringSchema,
  category: SlugSchema,
  subcategory: SlugSchema,
  useCases: SlugListSchema,
  pricing: PricingModelSchema,
  pricingNote: z.string(),
  pricingTiers: z.array(PricingTierSchema).min(1).refine((tiers) =>
    new Set(tiers.map(({ name }) => name.trim().toLowerCase())).size === tiers.length,
  'Pricing tier names must be unique'),
  pricingAvailability: z.enum(['available', 'waitlist', 'beta', 'discontinued', 'unknown', 'not-disclosed']).optional(),
  freePlan: z.boolean(),
  freePlanNote: z.string(),
  trial: z.boolean(),
  trialNote: z.string(),
  platforms: z.array(PlatformSchema).refine((platforms) => new Set(platforms).size === platforms.length, 'Platforms must be unique'),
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
  governanceDisclosures: z.array(GovernanceDisclosureSchema).refine((disclosures) =>
    new Set(disclosures.map(({ facet }) => facet)).size === disclosures.length,
  'Governance facets must be unique').optional()
});

type ToolRecord = z.infer<typeof ToolRecordSchema>;

function validToolPath(fieldPath: string, tool?: ToolRecord): boolean {
  const pathSegments = fieldPath.split('.');
  let schema: z.ZodType = ToolRecordSchema;
  let currentValue: unknown = tool;
  for (const [segmentIndex, pathSegment] of pathSegments.entries()) {
    if (schema instanceof z.ZodOptional) schema = schema.unwrap() as z.ZodType;
    if (schema instanceof z.ZodObject) {
      if (!Object.hasOwn(schema.shape, pathSegment)) return false;
      schema = schema.shape[pathSegment];
      currentValue = currentValue && typeof currentValue === 'object' && Object.hasOwn(currentValue, pathSegment)
        ? Reflect.get(currentValue, pathSegment)
        : undefined;
    } else if (schema instanceof z.ZodArray) {
      if (segmentIndex === 1 && pathSegments[0] === 'governanceDisclosures') {
        if (!GovernanceDisclosureSchema.shape.facet.safeParse(pathSegment).success) return false;
        currentValue = tool?.governanceDisclosures?.find(({ facet }) => facet === pathSegment);
        if (tool && currentValue === undefined) return false;
      } else {
        if (!/^(0|[1-9]\d*)$/.test(pathSegment)) return false;
        if (tool && (!Array.isArray(currentValue) || !Object.hasOwn(currentValue, pathSegment))) return false;
        currentValue = Array.isArray(currentValue) ? currentValue[Number(pathSegment)] : undefined;
      }
      schema = schema.element as z.ZodType;
    } else {
      return false;
    }
  }
  return true;
}

export function toolFieldPathExists(tool: ToolRecord, fieldPath: string): boolean {
  return validToolPath(fieldPath, tool);
}

export function toolFieldPathInSchema(fieldPath: string): boolean {
  return validToolPath(fieldPath);
}

export const ToolSchema = ToolRecordSchema.superRefine((tool, context) => {
  const fieldPaths = new Set<string>();
  const evidenceIds = new Set<string>();
  for (const [claimIndex, claim] of (tool.fieldClaims ?? []).entries()) {
    if (fieldPaths.has(claim.fieldPath)) {
      context.addIssue({ code: 'custom', path: ['fieldClaims', claimIndex, 'fieldPath'], message: 'Expected one claim per field path' });
    }
    fieldPaths.add(claim.fieldPath);

    if (!toolFieldPathExists(tool, claim.fieldPath)) {
      context.addIssue({ code: 'custom', path: ['fieldClaims', claimIndex, 'fieldPath'], message: 'Field path does not match tool data' });
      continue;
    }
    const requiresEvidence = requiresClaimEvidence(claim.status);
    const currentValue = requiresEvidence ? fieldValue(tool, claim.fieldPath) : undefined;
    for (const [sourceIndex, source] of claim.evidence.entries()) {
      if (evidenceIds.has(source.id)) {
        context.addIssue({ code: 'custom', path: ['fieldClaims', claimIndex, 'evidence', sourceIndex, 'id'],
          message: 'Expected a unique evidence ID within the tool record' });
      }
      evidenceIds.add(source.id);

      if (requiresEvidence && evidenceSupportsStatus(claim.status, source) && !evidenceMatchesValue(source, currentValue)) {
        context.addIssue({ code: 'custom', path: ['fieldClaims', claimIndex, 'evidence', sourceIndex, 'observedValue'],
          message: 'Supporting observations must match the exact field value' });
      }
    }
  }
  for (const [disclosureIndex, disclosure] of (tool.governanceDisclosures ?? []).entries()) {
    const field = `governanceDisclosures.${disclosure.facet}`;
    const claim = tool.fieldClaims?.find(({ fieldPath }) => fieldPath === field);
    const sources = claim?.evidence.filter(({ id }) => disclosure.evidenceIds.includes(id)) ?? [];
    if (claim && claim.status !== disclosure.status) {
      context.addIssue({ code: 'custom', path: ['governanceDisclosures', disclosureIndex, 'status'], message: 'Disclosure and facet claim must agree on status' });
    }
    if (disclosure.evidenceIds.some((id) => !sources.some((source) => source.id === id))
      || (requiresClaimEvidence(disclosure.status) && !sources.some((source) =>
        evidenceSupportsStatus(disclosure.status, source) && evidenceMatchesValue(source, fieldValue(tool, field))))) {
      context.addIssue({ code: 'custom', path: ['governanceDisclosures', disclosureIndex, 'evidenceIds'],
        message: 'Disclosure evidence must resolve to matching sources for this facet' });
    }
  }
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
  question: NonBlankStringSchema,
  answer: NonBlankStringSchema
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
  picks: z.array(GuidePickSchema).refine((picks) =>
    new Set(picks.map(({ toolSlug }) => toolSlug)).size === picks.length,
  'Guide picks must use unique tools'),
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
  tools: SlugListSchema.min(2),
  intro: NonBlankStringSchema,
  verdict: NonBlankStringSchema,
  rows: z.array(ComparisonRowSchema).refine((rows) =>
    new Set(rows.map(({ label }) => label.trim().toLowerCase())).size === rows.length,
  'Comparison row labels must be unique'),
  faq: FaqSchema,
  updatedAt: DateStringSchema
});

export const AlternativeSchema = z.strictObject({
  slug: SlugSchema,
  title: NonBlankStringSchema,
  focusTool: SlugSchema,
  intro: NonBlankStringSchema,
  picks: z.array(GuidePickSchema).refine((picks) =>
    new Set(picks.map(({ toolSlug }) => toolSlug)).size === picks.length,
  'Alternative picks must use unique tools'),
  whenNotToSwitch: TextListSchema,
  faq: FaqSchema,
  updatedAt: DateStringSchema
}).refine((alternative) => !alternative.picks.some(({ toolSlug }) => toolSlug === alternative.focusTool), {
  path: ['picks'], message: 'The focus tool cannot also be an alternative pick'
});
