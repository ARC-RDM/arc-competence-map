import type { Table, TableCell } from 'mdast';
import { toString } from 'mdast-util-to-string';
import { EXIT, visit } from 'unist-util-visit';
import { cognitiveTargetsForCell, cognitiveTermsByLabel, type CognitiveTerm } from './terms';

function highestRequiredRank(targets: readonly CognitiveTerm[]) {
  return Math.max(...targets.map((term) => term.rank));
}

function medianDemand(ranks: number[]) {
  if (ranks.length === 0) return null;
  ranks.sort((a, b) => a - b);
  const lower = ranks[Math.floor((ranks.length - 1) / 2)];
  const upper = ranks[Math.floor(ranks.length / 2)];
  const scaleSize = cognitiveTermsByLabel.size;
  const label = lower === upper ? `${lower}/${scaleSize}` : `${lower}/${scaleSize}–${upper}/${scaleSize}`;
  return { lower, upper, label };
}

/** Each cell contributes its highest required rank. A single term is a one-target cell. */
export function medianCognitiveDemand(cells: readonly (CognitiveTerm | readonly CognitiveTerm[])[]): string | null {
  const ranks = cells.flatMap((cell) => {
    if ('rank' in cell) return [cell.rank];
    return cell.length ? [highestRequiredRank(cell)] : [];
  });
  return medianDemand(ranks)?.label ?? null;
}

// Older matrices store one level per row and mark its applicable role cells with x.
function roleTargetTable(table: Table, file: string): Table {
  const bloomColumn = table.children[0].children.findIndex((cell) => toString(cell) === 'Bloom');
  if (bloomColumn < 0) return table;
  return {
    ...table,
    align: table.align?.filter((_, column) => column !== bloomColumn),
    children: table.children.map((row, index) => {
      const label = toString(row.children[bloomColumn]);
      if (index > 0 && !cognitiveTermsByLabel.has(label)) {
        throw new Error(`Unknown Bloom category "${label}" for objective ${index} in ${file}`);
      }
      const cells = row.children.filter((_, column) => column !== bloomColumn);
      const children = cells.map((cell, column): TableCell => {
        if (index === 0 && column === 0) return { ...cell, children: [{ type: 'text', value: 'Objective focus' }] };
        if (index === 0 || column === 0 || toString(cell) !== 'x') return cell;
        return { ...cell, children: [{ type: 'text', value: label }] };
      });
      return { ...row, children };
    }),
  };
}

export function roleIdFromHeader(cell: TableCell): string | undefined {
  let id: string | undefined;
  visit(cell, 'link', (link) => {
    id = link.url.match(/#(role-[a-z0-9-]+)$/)?.[1];
    if (id) return EXIT;
  });
  return id;
}

export function prepareCompetenceMatrix(source: Table, file: string) {
  const table = roleTargetTable(source, file);
  const [header, ...rows] = table.children;
  const objectives = rows.map((row) => ({ row, lowestRank: cognitiveTermsByLabel.size + 1 }));
  const demand: Record<string, string | null> = {};
  const mediansByRole: Record<string, ReturnType<typeof medianDemand>> = {};
  const coverageByRole: Record<string, { assigned: number; open: number }> = {};
  for (const [column, cell] of header.children.entries()) {
    if (column === 0) continue;
    const roleId = roleIdFromHeader(cell);
    if (!roleId || roleId in demand) throw new Error(`Invalid or duplicate role header "${toString(cell)}" in ${file}`);

    const assignedRanks: number[] = [];
    let open = 0;
    for (const [index, objective] of objectives.entries()) {
      const targetCell = objective.row.children[column];
      const value = toString(targetCell);
      if (!value) continue;
      if (value === 'not assessed in this draft') {
        open++;
        continue;
      }
      const targets = cognitiveTargetsForCell(value);
      if (!targets?.length) throw new Error(`Invalid Bloom target "${value}" for ${roleId}, objective ${index + 1} in ${file}`);
      const highestRank = highestRequiredRank(targets);
      targetCell.data ??= {};
      targetCell.data.hProperties ??= {};
      targetCell.data.hProperties['data-sort-low'] = highestRank;
      assignedRanks.push(highestRank);
      for (const target of targets) objective.lowestRank = Math.min(objective.lowestRank, target.rank);
    }
    const median = medianDemand(assignedRanks);
    mediansByRole[roleId] = median;
    demand[roleId] = median?.label ?? null;
    coverageByRole[roleId] = { assigned: assignedRanks.length, open };
  }
  const sortedRows = objectives.sort((a, b) => a.lowestRank - b.lowestRank).map(({ row }) => row);
  return {
    table: { ...table, children: [header, ...sortedRows] },
    cognitiveDemandByRole: demand,
    mediansByRole,
    coverageByRole,
  };
}

export function cognitiveDemandByRole(table: Table, file: string): Record<string, string | null> {
  return prepareCompetenceMatrix(table, file).cognitiveDemandByRole;
}
