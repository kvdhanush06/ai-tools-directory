import type { ClaimEvidence, FieldClaim, Tool, VerificationStatus } from '../data/types.ts';

export interface FieldVerificationState {
  status: VerificationStatus;
  valueStatus: VerificationStatus;
  stale: boolean;
  nextReviewAt?: string;
  evidence: readonly ClaimEvidence[];
}

type ReviewPriority = 'high' | 'medium' | 'low';

interface StaleClaim {
  toolSlug: string;
  fieldPath: string;
  dueDate: string | undefined;
  priority: ReviewPriority;
}

export const REVIEW_PRIORITIES = {
  high: ['pricing', 'pricingUrl', 'pricingNote', 'pricingTiers', 'freePlan', 'freePlanNote',
    'trial', 'trialNote', 'api', 'apiNote', 'platforms', 'status', 'statusNote', 'availability',
    'supportedModels', 'governanceDisclosures', 'deployment', 'interoperability'],
  medium: ['integrations', 'features', 'limitations', 'capabilities', 'openSource', 'website']
};

const priorityOrder = { high: 0, medium: 1, low: 2 };
const evidenceRequiredStatuses = new Set<VerificationStatus>([
  'verified', 'partially-verified', 'vendor-stated', 'independently-tested', 'community-submitted'
]);

export function requiresClaimEvidence(status: VerificationStatus): boolean {
  return evidenceRequiredStatuses.has(status);
}

export function evidenceSupportsStatus(status: VerificationStatus, source: ClaimEvidence): boolean {
  const independentlyTested = source.status === 'independently-tested' && source.sourceType === 'independent-testing';
  const verified = independentlyTested || (source.status === 'verified' && source.sourceType !== 'submission');
  switch (status) {
    case 'independently-tested': return independentlyTested;
    case 'verified': return verified;
    case 'partially-verified': return verified || (source.status === 'partially-verified' && source.sourceType !== 'submission');
    case 'vendor-stated': return source.sourceType.startsWith('official-') && ['vendor-stated', 'verified'].includes(source.status);
    case 'community-submitted': return source.sourceType === 'submission' && source.status === 'community-submitted';
    case 'disputed': return source.status === 'disputed';
    default: return source.status === status;
  }
}

function publicDisclosureValue({ facet, disclosure, scope, documentationUrl }: NonNullable<Tool['governanceDisclosures']>[number]) {
  return { facet, disclosure, scope, documentationUrl };
}

export function fieldValue(tool: Tool, fieldPath: string): unknown {
  const parts = fieldPath.split('.');
  let value: unknown = tool;
  for (const [index, part] of parts.entries()) {
    if (index === 1 && parts[0] === 'governanceDisclosures') {
      value = tool.governanceDisclosures?.find(({ facet }) => facet === part);
    } else {
      value = value && typeof value === 'object' && Object.hasOwn(value, part) ? Reflect.get(value, part) : undefined;
    }
  }
  if (parts[0] !== 'governanceDisclosures') return value;
  if (parts.length === 1) return tool.governanceDisclosures?.map(publicDisclosureValue);
  if (parts.length === 2) {
    const disclosure = tool.governanceDisclosures?.find(({ facet }) => facet === parts[1]);
    return disclosure && publicDisclosureValue(disclosure);
  }
  return value;
}

function canonicalJson(value: unknown): string | undefined {
  return JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
    ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]]))
    : item);
}

export function evidenceMatchesValue(source: ClaimEvidence, value: unknown): boolean {
  if (value === undefined) return false;
  try {
    return canonicalJson(JSON.parse(source.observedValue)) === canonicalJson(value);
  } catch {
    return false;
  }
}

function claimVerification(claim: FieldClaim | undefined, today: string, value: unknown): FieldVerificationState {
  const declaredStatus = claim?.status ?? 'not-independently-verified';
  const evidence = claim?.evidence.filter((source) => evidenceSupportsStatus(declaredStatus, source)
    && (!requiresClaimEvidence(declaredStatus) || evidenceMatchesValue(source, value))) ?? [];
  const valueStatus = requiresClaimEvidence(declaredStatus) && !evidence.length
    ? 'not-independently-verified'
    : declaredStatus;
  const nextReviewAt = claim?.nextReviewAt;
  const stale = valueStatus !== 'disputed' && (valueStatus === 'stale' || Boolean(nextReviewAt && nextReviewAt < today));
  return {
    valueStatus,
    status: stale ? 'stale' : valueStatus,
    stale,
    nextReviewAt,
    evidence
  };
}

export function fieldVerification(tool: Tool, fieldPath: string, today: string): FieldVerificationState {
  const claim = tool.fieldClaims?.find((item) => item.fieldPath === fieldPath);
  const path = fieldPath.split('.');
  const disclosure = path[0] === 'governanceDisclosures' && path.length === 2
    ? tool.governanceDisclosures?.find(({ facet }) => facet === path[1])
    : undefined;
  const selectedClaim = disclosure ? {
    fieldPath, status: disclosure.status,
    evidence: claim?.evidence.filter(({ id }) => disclosure.evidenceIds.includes(id)) ?? [],
    nextReviewAt: claim?.nextReviewAt
  } : claim;
  return claimVerification(selectedClaim, today, fieldValue(tool, fieldPath));
}

function reviewPriority(fieldPath: string): ReviewPriority {
  const root = fieldPath.split('.')[0];
  if (REVIEW_PRIORITIES.high.includes(root)) return 'high';
  if (REVIEW_PRIORITIES.medium.includes(root)) return 'medium';
  return 'low';
}

export function staleClaims(tools: readonly Tool[], today: string): StaleClaim[] {
  const stale: StaleClaim[] = [];
  for (const tool of tools) {
    for (const claim of tool.fieldClaims ?? []) {
      if (!fieldVerification(tool, claim.fieldPath, today).stale) continue;
      stale.push({
        toolSlug: tool.slug,
        fieldPath: claim.fieldPath,
        dueDate: claim.nextReviewAt,
        priority: reviewPriority(claim.fieldPath)
      });
    }
  }
  return stale.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
    || (a.dueDate ?? '').localeCompare(b.dueDate ?? '')
    || a.toolSlug.localeCompare(b.toolSlug)
    || a.fieldPath.localeCompare(b.fieldPath));
}
