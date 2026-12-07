import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readAudienceRoles } from '../src/lib/target-audience.ts';

const steward = {
  file: 'ds.md',
  meta: { id: 'ds', name: 'Data Steward', abbreviation: 'DS', order: 20, goals: ['Help a project describe its data.'] },
};
const workspace = {
  file: 'wu.md',
  meta: { id: 'wu', name: 'Workspace user', abbreviation: 'WU', order: 10 },
};

test('orders the audience directory and preserves role anchors, goals and source documents', () => {
  const roles = readAudienceRoles([steward, workspace]);
  assert.deepEqual([...roles.keys()], ['role-wu', 'role-ds']);
  assert.deepEqual(roles.get('role-wu').goals, []);
  const role = roles.get('role-ds');
  assert.deepEqual(role.goals, steward.meta.goals);
  assert.equal(role.doc, steward);
});

test('rejects duplicate IDs, abbreviations and ambiguous matrix keys', () => {
  for (const fields of [{ id: 'ds' }, { abbreviation: 'DS' }, { abbreviation: 'ds' }]) {
    const conflicting = { ...workspace, meta: { ...workspace.meta, ...fields } };
    assert.throws(() => readAudienceRoles([steward, conflicting]), /Duplicate role key.*wu\.md.*ds\.md/);
  }
});

test('identifies the role file for invalid metadata', () => {
  for (const fields of [
    { id: 'role-ds' }, { id: 'Data Steward' }, { name: '' }, { abbreviation: ' ' },
    { order: 1.5 }, { goals: 'a goal' }, { goals: [''] },
  ]) {
    const invalid = { ...steward, meta: { ...steward.meta, ...fields } };
    assert.throws(() => readAudienceRoles([invalid]), /Invalid audience role in ds\.md/);
  }
});
