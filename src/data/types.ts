import type { z } from 'astro/zod';
import type {
  AlternativeSchema,
  AudienceSchema,
  CategorySchema,
  ChangeEventSchema,
  ClaimEvidenceSchema,
  ComparisonRowSchema,
  ComparisonSchema,
  FieldClaimSchema,
  GovernanceDisclosureSchema,
  GuideBlockSchema,
  GuidePickSchema,
  GuideSchema,
  HistoricalEvidenceSchema,
  InteroperabilityClaimSchema,
  PlatformSchema,
  PricingModelSchema,
  PricingTierSchema,
  SubcategorySchema,
  ToolSchema,
  ToolStatusSchema,
  UseCaseSchema,
  VerificationStatusSchema
} from './schema.ts';

export type ToolStatus = z.infer<typeof ToolStatusSchema>;
export type PricingModel = z.infer<typeof PricingModelSchema>;
export type Platform = z.infer<typeof PlatformSchema>;
export type Category = z.infer<typeof CategorySchema>;
export type Subcategory = z.infer<typeof SubcategorySchema>;
export type PricingTier = z.infer<typeof PricingTierSchema>;
export type Tool = z.infer<typeof ToolSchema>;
export type UseCase = z.infer<typeof UseCaseSchema>;
export type Audience = z.infer<typeof AudienceSchema>;
export type ComparisonRow = z.infer<typeof ComparisonRowSchema>;
export type Comparison = z.infer<typeof ComparisonSchema>;
export type Alternative = z.infer<typeof AlternativeSchema>;
export type GuideBlock = z.infer<typeof GuideBlockSchema>;
export type GuidePick = z.infer<typeof GuidePickSchema>;
export type Guide = z.infer<typeof GuideSchema>;
export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;
export type ClaimEvidence = z.infer<typeof ClaimEvidenceSchema>;
export type ChangeEvent = z.infer<typeof ChangeEventSchema>;
export type HistoricalEvidence = z.infer<typeof HistoricalEvidenceSchema>;
export type FieldClaim = z.infer<typeof FieldClaimSchema>;
export type InteroperabilityClaim = z.infer<typeof InteroperabilityClaimSchema>;
export type GovernanceDisclosure = z.infer<typeof GovernanceDisclosureSchema>;
