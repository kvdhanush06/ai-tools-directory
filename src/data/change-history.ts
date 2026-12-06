import { ChangeEventSchema, HistoricalEvidenceSchema, toolFieldPathInSchema } from './schema.ts';
import { evidenceMatchesValue, evidenceSupportsStatus } from '../lib/evidence.ts';
import type { ChangeEvent, ClaimEvidence, HistoricalEvidence, Tool } from './types.ts';

// Append reviewed changes as they happen. The field-evidence implementation
// made no tool fact changes and has no earlier events to backfill.
export const CHANGE_HISTORY: readonly ChangeEvent[] = [];
export const HISTORICAL_EVIDENCE: readonly HistoricalEvidence[] = [];

export function validateChangeHistory(
  events: readonly unknown[], tools: readonly Tool[], today: string, snapshots: readonly unknown[] = HISTORICAL_EVIDENCE
): string[] {
  const errors: string[] = [];
  const toolsBySlug = new Map(tools.map((tool) => [tool.slug, tool]));
  const eventIds = new Set<string>();
  const archivedEvidence = new Map<string, ClaimEvidence>();
  const evidenceKey = (toolSlug: string, fieldPath: string, id: string) => JSON.stringify([toolSlug, fieldPath, id]);

  for (const [index, record] of snapshots.entries()) {
    const result = HistoricalEvidenceSchema.safeParse(record);
    const at = `historical evidence record #${index + 1}`;
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${at} ${issue.path.join('.')}: ${issue.message}`);
      }
      continue;
    }
    const { toolSlug, fieldPath, evidence } = result.data;
    if (!toolsBySlug.has(toolSlug)) errors.push(`${at}: unknown tool "${toolSlug}"`);
    if (!toolFieldPathInSchema(fieldPath)) errors.push(`${at}: unknown field path "${fieldPath}"`);
    if (evidence.lastCheckedAt > today) errors.push(`${at}: lastCheckedAt is in the future`);
    const key = evidenceKey(toolSlug, fieldPath, evidence.id);
    if (archivedEvidence.has(key)) errors.push(`${at}: duplicate snapshot for ${toolSlug}.${fieldPath} evidence "${evidence.id}"`);
    archivedEvidence.set(key, evidence);
  }

  for (const [index, record] of events.entries()) {
    const result = ChangeEventSchema.safeParse(record);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`change history record #${index + 1} ${issue.path.join('.')}: ${issue.message}`);
      }
      continue;
    }

    const event = result.data;
    const at = `change event "${event.id}"`;
    if (eventIds.has(event.id)) errors.push(`${at}: duplicate event id`);
    eventIds.add(event.id);
    if (event.changedAt > today) errors.push(`${at} changedAt: date is in the future`);

    const tool = toolsBySlug.get(event.toolSlug);
    if (!tool) {
      errors.push(`${at}: unknown tool "${event.toolSlug}"`);
      continue;
    }

    if (!toolFieldPathInSchema(event.fieldPath)) {
      errors.push(`${at}: unknown field path "${event.fieldPath}" on ${tool.slug}`);
    }

    const claim = tool.fieldClaims?.find((item) => item.fieldPath === event.fieldPath);
    for (const id of new Set(event.evidenceIds)) {
      const source = archivedEvidence.get(evidenceKey(tool.slug, event.fieldPath, id))
        ?? claim?.evidence.find((item) => item.id === id);
      if (!source) {
        errors.push(`${at}: evidence "${id}" does not resolve for ${tool.slug}.${event.fieldPath}`);
        continue;
      }
      if (event.reviewDecision === 'accepted') {
        if (source.lastCheckedAt > event.changedAt) {
          errors.push(`${at}: evidence "${id}" was checked after changedAt`);
        }
        if ((!evidenceSupportsStatus('verified', source) && !evidenceSupportsStatus('vendor-stated', source))
          || !evidenceMatchesValue(source, event.newValue)) {
          errors.push(`${at}: evidence "${id}" does not support the accepted value`);
        }
      }
    }
  }

  return errors;
}
