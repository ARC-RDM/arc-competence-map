import { z } from 'astro/zod';

const nonemptyText = z.string().trim().min(1);
const roleFields = z.object({
  id: z.string().regex(/^(?!role-)[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: nonemptyText,
  abbreviation: nonemptyText,
  order: z.number().int(),
  goals: z.array(nonemptyText).default([]),
});

export function readAudienceRoles<T extends { file: string; meta: unknown }>(documents: T[]) {
  const keys = new Map<string, string>();
  const roles = documents.map((doc) => {
    const role = roleFields.safeParse(doc.meta);
    if (!role.success) throw new Error(`Invalid audience role in ${doc.file}: ${z.prettifyError(role.error)}`);
    const { id, abbreviation } = role.data;
    for (const key of new Set([id, abbreviation])) {
      const previous = keys.get(key);
      if (previous) throw new Error(`Duplicate role key "${key}" in ${doc.file}, already used in ${previous}`);
      keys.set(key, doc.file);
    }
    return { ...role.data, id: 'role-' + id, doc };
  });
  roles.sort((a, b) => a.order - b.order);
  return new Map(roles.map((role) => [role.id, role]));
}
