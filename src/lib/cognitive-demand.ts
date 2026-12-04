import type { Table } from 'mdast';
import { toString } from 'mdast-util-to-string';
import { visit } from 'unist-util-visit';
import { cognitiveTermsByLabel, type CognitiveTerm } from './terms';

/** Return the middle rank(s) out of six, or null when no objectives apply. */
export function medianCognitiveDemand(terms: readonly CognitiveTerm[]): string | null {
  if (terms.length === 0) return null;

  const ranks = terms.map((term) => term.rank).sort((a, b) => a - b);
  const lower = ranks[Math.floor((ranks.length - 1) / 2)];
  const upper = ranks[Math.floor(ranks.length / 2)];
  const scaleSize = cognitiveTermsByLabel.size;
  return lower === upper ? `${lower}/${scaleSize}` : `${lower}/${scaleSize}–${upper}/${scaleSize}`;
}

export function prepareCompetenceMatrix(table: Table, file: string) {
  const [header, ...rows] = table.children;
  const bloomColumn = header.children.findIndex((cell) => toString(cell) === 'Bloom');
  if (bloomColumn < 0) throw new Error(`Missing Bloom column in ${file}`);

  const objectives = rows.map((row, index) => {
    const label = toString(row.children[bloomColumn]);
    const term = cognitiveTermsByLabel.get(label);
    if (!term) throw new Error(`Unknown Bloom category "${label}" for objective ${index + 1} in ${file}`);
    return { row, term };
  });

  const demand: Record<string, string | null> = {};
  for (const [column, cell] of header.children.entries()) {
    if (column === 0 || column === bloomColumn) continue;
    let roleId: string | undefined;
    visit(cell, 'link', (link) => {
      roleId = link.url.match(/#(role-[a-z0-9-]+)$/)?.[1];
    });
    if (!roleId || roleId in demand) throw new Error(`Invalid or duplicate role header "${toString(cell)}" in ${file}`);

    const assigned = objectives.filter(({ row }) => toString(row.children[column]) === 'x');
    demand[roleId] = medianCognitiveDemand(assigned.map(({ term }) => term));
  }
  const sortedRows = objectives.sort((a, b) => a.term.rank - b.term.rank).map(({ row }) => row);
  return {
    table: { ...table, children: [header, ...sortedRows] },
    cognitiveDemandByRole: demand,
  };
}

export function cognitiveDemandByRole(table: Table, file: string): Record<string, string | null> {
  return prepareCompetenceMatrix(table, file).cognitiveDemandByRole;
}
