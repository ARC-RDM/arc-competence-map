import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toString } from 'mdast-util-to-string';
import { readFrontmatter } from '../src/lib/frontmatter.ts';
import { tableFromMatrixRows } from '../src/lib/matrix-frontmatter.ts';

const roles = [
  { id: 'role-workspace-user', abbreviation: 'WU', name: 'Workspace user' },
  { id: 'role-ds', abbreviation: 'DS', name: 'Data Steward' },
  { id: 'role-pi', abbreviation: 'PI', name: 'Principal Investigator' },
];
const terms = new Map([
  ['bloom-understand', { keyword: 'Understand' }],
  ['bloom-apply', { keyword: 'Apply' }],
]);

test('reads required targets, a pending decision and an omitted role in directory order', () => {
  const { meta, body } = readFrontmatter(`---
rows:
  - objective: Working with a template
    entries:
      DS: { status: unassessed }
      workspace-user:
        targets: [bloom-understand, bloom-apply]
        detail: Explain and use the template.
---
Matrix notes.
`, 'matrix.md');
  assert.equal(body, 'Matrix notes.\n');
  const [header, row] = tableFromMatrixRows(meta.rows, roles, 'matrix.md', terms).children;
  assert.equal(header.children[1].children[0].url, '/target-audience/#role-workspace-user');
  assert.deepEqual(row.children.map((cell) => toString(cell)), [
    'Working with a template', 'Understand + Apply — Explain and use the template.',
    'not assessed in this draft', '',
  ]);
});

test('reports the source file for malformed frontmatter', () => {
  for (const source of ['---\nrows: []', '---\n- a list\n---', '---\nrows: [\n---', '---\nrows: *missing\n---']) {
    assert.throws(() => readFrontmatter(source, 'example.md'), /example\.md/);
  }
});

test('rejects duplicate role aliases, unknown identifiers and malformed entries', () => {
  const open = { status: 'unassessed' };
  for (const [entries, diagnostic] of [
    [{ 'workspace-user': open, WU: open }, /duplicate entry/i],
    [{ 'role-ds': open }, /unknown role/i],
    [{ DS: { targets: ['bloom-unknown'] } }, /unknown bloom target/i],
    [{ DS: { ...open, targets: ['bloom-apply'] } }, /targets/],
    [{ DS: { targets: ['bloom-apply'], detial: 'Typo' } }, /detial/],
  ]) {
    const rows = [{ objective: 'Working with a template', entries }];
    assert.throws(() => tableFromMatrixRows(rows, roles, 'matrix.md', terms), diagnostic);
  }
});
