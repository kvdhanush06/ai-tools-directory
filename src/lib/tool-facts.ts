import type { Tool, VerificationStatus } from '../data/types.ts';
import { fieldVerification, type FieldVerificationState } from './evidence.ts';
import { formatDate, PLATFORMS } from './tools.ts';

const verificationLabels: Record<VerificationStatus, string> = {
  verified: 'Verified against sources',
  'partially-verified': 'Partially verified',
  'vendor-stated': 'Vendor-stated',
  'independently-tested': 'Independently tested',
  'community-submitted': 'Community-submitted',
  'not-independently-verified': 'Not independently verified',
  'not-disclosed': 'Not disclosed',
  unknown: 'Unknown',
  'not-applicable': 'Not applicable',
  stale: 'Stale',
  disputed: 'Disputed',
  unavailable: 'Unavailable'
};

const hiddenValueStatuses = new Set<VerificationStatus>(['unknown', 'not-disclosed', 'unavailable', 'not-applicable']);

function presentClaim(state: FieldVerificationState) {
  const label = verificationLabels[state.valueStatus];
  const sources = state.evidence.map(({ sourceUrl, sourceTitle, lastCheckedAt }) => ({ sourceUrl, sourceTitle, lastCheckedAt }));
  const showValue = !hiddenValueStatuses.has(state.valueStatus);
  const canBecomeStale = Boolean(state.nextReviewAt && state.valueStatus !== 'disputed' && state.valueStatus !== 'stale');
  const staleLabel = state.stale && state.valueStatus !== 'stale';
  const text = [
    label,
    ...(staleLabel ? ['Stale'] : []),
    ...(state.nextReviewAt ? [`Review due ${state.nextReviewAt}`] : []),
    ...sources.map(({ sourceTitle, lastCheckedAt }) => `${sourceTitle} (source checked ${lastCheckedAt})`)
  ].join(' · ');
  return {
    label, text, sources, showValue, canBecomeStale, staleLabel,
    stale: state.stale,
    nextReviewAt: state.nextReviewAt,
    currentVerified: !state.stale && (state.valueStatus === 'verified' || state.valueStatus === 'independently-tested')
  };
}

export type FieldPresentation = ReturnType<typeof presentClaim>;

export function fieldPresentation(tool: Tool, fieldPath: string, today: string): FieldPresentation {
  return presentClaim(fieldVerification(tool, fieldPath, today));
}

export function interoperabilityPresentation(tool: Tool, today: string) {
  return (tool.interoperability ?? []).map((claim, claimIndex) => ({
    ...claim,
    check: fieldPresentation(tool, `interoperability.${claimIndex}`, today)
  })).filter(({ check }) => check.showValue && check.sources.length > 0);
}

function hasExactClaim(tool: Tool, fieldPath: string): boolean {
  return tool.fieldClaims?.some((claim) => claim.fieldPath === fieldPath) ?? false;
}

type StringListField = 'features' | 'integrations' | 'limitations' | 'platforms' | 'previousNames' | 'pros' | 'screenshots' | 'targetUsers' | 'useCases';

export function listItemPresentation<P extends StringListField>(tool: Tool, fieldPath: P, today: string) {
  const parentCheck = fieldPresentation(tool, fieldPath, today);
  return (tool[fieldPath] ?? []).map((item: NonNullable<Tool[P]>[number], itemIndex: number) => {
    const itemPath = `${fieldPath}.${itemIndex}`;
    const hasItemClaim = hasExactClaim(tool, itemPath);
    const check = hasItemClaim ? fieldPresentation(tool, itemPath, today) : parentCheck;
    return { index: itemIndex, value: check.showValue ? item : undefined, exact: hasItemClaim, check };
  });
}

export function pricingRows(tool: Tool, today: string) {
  const groupCheck = fieldPresentation(tool, 'pricingTiers', today);
  return tool.pricingTiers.flatMap((tier, tierIndex) => {
    const tierPath = `pricingTiers.${tierIndex}`;
    const rowExact = hasExactClaim(tool, tierPath);
    const rowCheck = rowExact ? fieldPresentation(tool, tierPath, today) : groupCheck;
    const tierField = (fieldName: string) => rowCheck.showValue || hasExactClaim(tool, `${tierPath}.${fieldName}`)
      ? fieldPresentation(tool, `${tierPath}.${fieldName}`, today) : rowCheck;
    const nameCheck = tierField('name');
    const priceCheck = tierField('price');
    const periodCheck = tierField('period');
    const limitCheck = tierField('limits');
    const extraFields = ['currency', 'unit', 'includedUsage', 'overagePrice', 'trialDuration', 'freeTierLimits',
      'billingRequirements', 'creditCardRequired', 'regionalCaveat', 'priceExpiresAt'] as const;
    const extras = Object.fromEntries(extraFields.map((field) => [field, {
      check: tierField(field), value: (tier as unknown as Record<string, unknown>)[field]
    }])) as Record<(typeof extraFields)[number], { check: FieldPresentation; value: unknown }>;
    if (![nameCheck, priceCheck, periodCheck, limitCheck, ...Object.values(extras).map(({ check }) => check)]
      .some(({ showValue }) => showValue)) return [];
    return [{
      index: tierIndex, nameCheck, priceCheck, periodCheck, limitCheck,
      rowCheck, rowExact,
      name: nameCheck.showValue ? tier.name : '',
      price: priceCheck.showValue ? tier.price : '',
      period: periodCheck.showValue ? tier.period : undefined,
      limits: limitCheck.showValue ? tier.limits : undefined,
      extras: Object.fromEntries(Object.entries(extras).map(([fieldName, { check, value }]) =>
        [fieldName, check.showValue ? Array.isArray(value) ? value.join(', ') : value : undefined])),
      extraChecks: Object.fromEntries(Object.entries(extras).map(([fieldName, { check }]) => [fieldName, check]))
    }];
  });
}

export function governancePresentation(tool: Tool, today: string) {
  const collectionCheck = fieldPresentation(tool, 'governanceDisclosures', today);
  return (tool.governanceDisclosures ?? []).map((disclosure) => {
    const fieldPath = `governanceDisclosures.${disclosure.facet}`;
    const facetClaim = hasExactClaim(tool, fieldPath);
    const typedCheck = fieldPresentation(tool, fieldPath, today);
    const check = facetClaim ? typedCheck : !collectionCheck.showValue ? collectionCheck : typedCheck;
    const details = (['disclosure', 'scope', 'documentationUrl'] as const).flatMap((field) => {
      const path = `${fieldPath}.${field}`;
      const exact = hasExactClaim(tool, path);
      const value = disclosure[field];
      if (!value && !exact) return [];
      const detailCheck = exact ? fieldPresentation(tool, path, today) : check;
      return [{ fieldPath: path, field, exact, check: detailCheck, value: detailCheck.showValue ? value : undefined }];
    });
    return {
      label: disclosure.facet.replaceAll('-', ' '),
      value: details.filter(({ field }) => field !== 'documentationUrl').map(({ value }) => value).filter(Boolean).join(' · '),
      checkedAt: disclosure.checkedAt,
      check, details
    };
  });
}

export function toolFaq(tool: Tool, audiences: ReadonlyMap<string, string>, today: string) {
  const platformItems = listItemPresentation(tool, 'platforms', today);
  const platforms = platformItems.flatMap(({ value }) => value ? [PLATFORMS[value].label] : []);
  const audienceItems = listItemPresentation(tool, 'targetUsers', today);
  const visibleAudiences = audienceItems.flatMap(({ value }) => value ? [audiences.get(value)].filter(Boolean) : []);
  const limitationItems = listItemPresentation(tool, 'limitations', today);
  const limitations = limitationItems.flatMap(({ value }) => value ? [value] : []);
  const checksFor = (field: string, items: readonly { check: FieldPresentation }[]) => items.length
    ? items.map(({ check }) => check) : [fieldPresentation(tool, field, today)];
  const entries = [
    { question: `Does ${tool.name} have a free plan?`, answer: tool.freePlanNote, paths: ['freePlan', 'freePlanNote'] },
    { question: `Is there a free trial for ${tool.name}?`, answer: tool.trialNote, paths: ['trial', 'trialNote'] },
    { question: `Does ${tool.name} have an API?`, answer: tool.apiNote, paths: ['api', 'apiNote'] },
    { question: `What platforms does ${tool.name} support?`,
      answer: platforms.length ? `${tool.name} is available on ${platforms.join(', ')}.` : '',
      checks: checksFor('platforms', platformItems) },
    { question: `Who is ${tool.name} built for?`, answer: visibleAudiences.length ? `${tool.name} is aimed at ${visibleAudiences.join(', ')}.` : '',
      checks: checksFor('targetUsers', audienceItems) },
    { question: `Who makes ${tool.name}?`, answer: `${tool.name} is made by ${tool.company}, based in ${tool.country}. It launched on ${formatDate(tool.launched)}.`,
      paths: ['company', 'country', 'launched'] },
    { question: `What are the main limitations of ${tool.name}?`, answer: limitations.join(' '), checks: checksFor('limitations', limitationItems) }
  ];

  return entries.map(({ question, answer, paths, checks: itemChecks }) => {
    const selectedChecks = itemChecks ?? (paths ?? []).map((path) => fieldPresentation(tool, path, today));
    const checksByText = new Map(selectedChecks.map((check) => [check.text, check]));
    const checks = [...checksByText.values()];
    const hiddenChecks = checks.filter((check) => !check.showValue);
    const visibleChecks = !itemChecks && hiddenChecks.length ? hiddenChecks : checks;
    const visibleAnswer = !itemChecks && hiddenChecks.length ? '' : answer;
    return {
      question,
      answer: visibleAnswer,
      checks: visibleChecks,
      structuredAnswer: [visibleAnswer, ...visibleChecks.map(({ text }) => text)].filter(Boolean).join(' ')
    };
  });
}
