import { z } from 'astro/zod';
import type { Table, TableCell, TableRow } from 'mdast';
import type { MatrixRole } from './catalog';
import type { CognitiveTerm } from './terms';

const nonemptyText = z.string().trim().min(1);
const matrixRows = z.array(z.strictObject({
  objective: nonemptyText,
  entries: z.record(z.string(), z.unknown()),
}));
const requiredEntry = z.strictObject({
  targets: z.array(z.string()).min(1),
  detail: nonemptyText.optional(),
});
const unassessedEntry = z.strictObject({ status: z.literal('unassessed') });
type TermsById = ReadonlyMap<string, Pick<CognitiveTerm, 'keyword'>>;

function read<T>(schema: z.ZodType<T>, value: unknown, location: string): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new Error(`Invalid matrix data in ${location}: ${z.prettifyError(result.error)}`);
  return result.data;
}

function entryText(value: unknown, location: string, termsById: TermsById): string {
  if (value !== null && typeof value === 'object' && 'status' in value) {
    read(unassessedEntry, value, location);
    return 'not assessed in this draft';
  }
  const { targets, detail } = read(requiredEntry, value, location);
  const labels = targets.map((id) => {
    const term = termsById.get(id);
    if (!term) throw new Error(`Unknown Bloom target "${id}" in ${location}`);
    return term.keyword;
  });
  return labels.join(' + ') + (detail ? ` — ${detail}` : '');
}

function textCell(value: string): TableCell {
  return { type: 'tableCell', children: value ? [{ type: 'text', value }] : [] };
}

export function tableFromMatrixRows(rows: unknown, roles: readonly MatrixRole[], file: string, termsById: TermsById): Table {
  const roleIds = new Map<string, string>();
  const header = [textCell('Objective focus')];
  for (const role of roles) {
    const id = role.id.replace(/^role-/, '');
    for (const key of [id, role.abbreviation]) {
      if (!key) continue;
      if (roleIds.has(key) && roleIds.get(key) !== role.id) throw new Error(`Ambiguous role key "${key}" in ${file}`);
      roleIds.set(key, role.id);
    }
    header.push({ type: 'tableCell', children: [{
      type: 'link', url: `/target-audience/#${role.id}`, children: [{ type: 'text', value: role.name }],
    }] });
  }

  const body = read(matrixRows, rows, file).map(({ objective, entries }, index): TableRow => {
    const location = `${file}, row ${index + 1}`;
    const values = new Map<string, string>();
    for (const [key, entry] of Object.entries(entries)) {
      const id = roleIds.get(key);
      if (!id) throw new Error(`Unknown role "${key}" in ${location}`);
      if (values.has(id)) throw new Error(`Duplicate entry for role "${key}" in ${location}`);
      values.set(id, entryText(entry, `${location}, role ${key}`, termsById));
    }
    return {
      type: 'tableRow',
      children: [textCell(objective), ...roles.map((role) => textCell(values.get(role.id) ?? ''))],
    };
  });
  return { type: 'table', children: [{ type: 'tableRow', children: header }, ...body] };
}
