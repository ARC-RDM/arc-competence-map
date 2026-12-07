import assert from 'node:assert/strict';
import { test } from 'node:test';
import { groupOverviewRows } from '../src/lib/concept-groups.ts';

const rows = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ id }));
const [a, b, c, d, e, f] = rows;
const file = 'overview.md';

test('orders groups and members independently and preserves source order for ties', () => {
  const groups = {
    last: { label: 'Last', order: 20, concepts: { c: 1 } },
    first: { label: 'First', order: 10, concepts: { d: 2, b: 2, e: 1 } },
    second: { label: 'Second', order: 10, concepts: { a: 10 } },
    empty: { label: 'Empty', order: 0, concepts: {} },
  };
  assert.deepEqual(groupOverviewRows(groups, rows, file), [
    { label: 'First', rows: [e, b, d] },
    { label: 'Second', rows: [a] },
    { label: 'Last', rows: [c] },
    { label: 'Ungrouped', rows: [f] },
  ]);
});

test('preserves the ungrouped overview and omits empty sections', () => {
  for (const groups of [undefined, {}, { empty: { label: 'Empty', order: 0, concepts: {} } }]) {
    assert.deepEqual(groupOverviewRows(groups, rows, file), [{ rows }]);
  }
  const groups = { only: { label: 'Only', order: 1, concepts: { a: 1 } } };
  assert.deepEqual(groupOverviewRows(groups, rows.slice(0, 1), file), [{ label: 'Only', rows: [a] }]);
});

test('reports malformed group metadata and invalid assignments with the source file', () => {
  const valid = { label: 'Group', order: 10, concepts: { a: 1 } };
  for (const groups of [
    null, [], { 'bad id': valid }, { g: { ...valid, label: ' ' } },
    { g: { ...valid, order: '1' } }, { g: { ...valid, concepts: { a: 0.5 } } },
    { g: { ...valid, concepts: [] } }, { g: { ...valid, typo: 'unknown field' } },
  ]) {
    assert.throws(() => groupOverviewRows(groups, rows, file), /Invalid concept groups in overview\.md/);
  }
  assert.throws(() => groupOverviewRows({ g: { ...valid, concepts: { missing: 1 } } }, rows, file),
    /Unknown concept "missing".*overview\.md/);
  assert.throws(() => groupOverviewRows({ g: valid, h: valid }, rows, file),
    /Duplicate group assignment for "a".*overview\.md/);
});
