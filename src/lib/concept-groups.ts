import { z } from 'astro/zod';

const stableId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const groupSchema = z.record(stableId, z.strictObject({
  label: z.string().trim().min(1),
  order: z.int(),
  concepts: z.record(stableId, z.int()),
})).default({});

export function groupOverviewRows<T extends { id: string }>(
  groups: unknown, rows: readonly T[], file: string,
): { label?: string; rows: T[] }[] {
  const parsed = groupSchema.safeParse(groups);
  if (!parsed.success) throw new Error(`Invalid concept groups in ${file}: ${z.prettifyError(parsed.error)}`);

  const knownIds = new Set(rows.map(({ id }) => id));
  const assigned = new Set<string>();
  const sections: { label?: string; rows: T[] }[] = [];
  for (const [groupId, group] of Object.entries(parsed.data).sort(([, a], [, b]) => a.order - b.order)) {
    for (const id of Object.keys(group.concepts)) {
      if (!knownIds.has(id)) throw new Error(`Unknown concept "${id}" in group "${groupId}" in ${file}`);
      if (assigned.has(id)) throw new Error(`Duplicate group assignment for "${id}" in ${file}`);
      assigned.add(id);
    }
    // Start from the overview order so tied indices retain the editor's row order.
    const members = rows.filter(({ id }) => Object.hasOwn(group.concepts, id));
    members.sort((a, b) => group.concepts[a.id] - group.concepts[b.id]);
    if (members.length) sections.push({ label: group.label, rows: members });
  }

  const remaining = rows.filter(({ id }) => !assigned.has(id));
  if (!sections.length) return [{ rows: remaining }];
  if (remaining.length) sections.push({ label: 'Ungrouped', rows: remaining });
  return sections;
}
