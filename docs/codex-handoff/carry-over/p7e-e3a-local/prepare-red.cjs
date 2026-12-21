'use strict';
// Test and timing-support edits only; preserve each existing file's BOM/EOL.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a';
const base = '618a0e9372e9496bcb6b5d7858adf40031d12794';
assert.equal(cp.execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8', windowsHide: true }).trim(), base);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const results = [];
function edit(file, update) {
 const absolute = path.join(root, file), before = fs.readFileSync(absolute), source = before.toString('utf8');
 const bom = source.startsWith('\ufeff'), eol = source.includes('\r\n') ? '\r\n' : '\n';
 const plain = source.replace(/^\ufeff/, '').replace(/\r\n/g, '\n');
 const changed = update(plain); assert.notEqual(changed, plain, file + ': no change');
 const after = Buffer.from((bom ? '\ufeff' : '') + changed.trimEnd().replace(/\n/g, eol) + eol);
 fs.writeFileSync(absolute, after);
 results.push({ file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: sha(before), afterSha256: sha(after) });
}
function once(source, before, after) {
 assert.equal(source.split(before).length, 2, 'Expected exactly one edit anchor: ' + before);
 return source.replace(before, after);
}
edit('packages/core/src/interaction/__tests__/npc-interaction-data.test.ts', source => source + String.raw`
it.each([false, true])('E3A_LOG accepts a paid ntrChoose and preserves a later pending refusal %s', pendingDate => {
  const check = required<Check>('isPlayerActionLog');
  const entry = { seq: 0, action: 'ntrChoose', npcId: 'npc_w1_guild_0', outcome: 'done' };
  const entries = pendingDate ? [entry, { seq: 1, action: 'date', npcId: entry.npcId, outcome: 'refused' }] : [entry];
  const pending = pendingDate ? { seq: 1, action: 'date', npcId: entry.npcId, part: null } : null;
  const log = { week: 2, entries, pending };
  expect(check(log), 'E3A target: paid choice is a genuine saved action').toBe(true);
  for (const outcome of ['refused', 'forced', 'forceFailed', 'refusalAccepted'])
    expect(check({ week: 2, entries: [{ ...entry, outcome }], pending: null })).toBe(false);
  expect(check({ week: 2, entries: [{ ...entry, npcId: null }], pending: null })).toBe(false);
  expect(check({ week: 2, entries: [{ ...entry, seq: 1 }], pending: null })).toBe(false);
  expect(check({ week: 2, entries: [{ ...entry, choice: 'peek' }], pending: null })).toBe(false);
  expect(required<Check>('isNpcInteraction')({ ...EMPTY_INTERACTION, lastActionWeek: { ntrChoose: 2 } })).toBe(false);
});
`);
edit('packages/simulation/src/__tests__/guard-bot.test.ts', source => {
 let next = once(source, "it('tries all 48 command types across the four fixed baselines'", "it('tries all 52 command types across the four fixed baselines'");
 next = once(next, "measure('coverage', () => {\n        expect(cache.size).toBe(4);", "measure('coverage', () => {\n        expect(ALL_COMMAND_TYPES).toHaveLength(52);\n        expect(cache.size).toBe(4);");
 return next;
});
edit('packages/simulation/src/__tests__/guard-bot-self.test.ts', source => {
 let next = once(source, "import { crisisFixture, fixtureStep } from './crisis-fixture-helper.js';", "import { crisisFixture, fixtureStep } from './crisis-fixture-helper.js';\nimport { mainFixture } from './fixtures/p7e-e2-path-diff.js';");
 next = once(next, "const all = ['BUILD', 'REPLACE', 'UPGRADE', 'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET',", "const all = ['BUILD', 'REPLACE', 'UPGRADE', 'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET',\n    'NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO',");
 next = once(next, 'expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(48);', 'expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(52);');
 return next + String.raw`
it('E3A_GUARD generates all four valid NTR commands and checks each successful state independently', () => {
  const { commands, properties } = bot(), state = mainFixture('hall-39', 1), n = state.npcs[0];
  Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  n.ntr.lanes = [{ id: 'strangers', live: 75, core: 0 }]; n.ntr.lastTier = 'corrupted';
  n.ntr.planned = { week: state.city.world.week, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false };
  n.ntr.confrontations = [{ id: 'guard-card', laneId: 'strangers', kind: 'harassment', week: state.city.world.week }];
  expect(isLiveCharacterLifeSessionState(state), 'E3A guard setup').toBe(true);
  const before = snapshot(state), found = new Map<string, unknown>();
  const types = ['NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO'];
  for (let ticket = 0; ticket < 512; ticket++) {
    let calls = 0;
    const raw: unknown = commands.drawCommand(state, () => calls++ === 0 ? 0 : calls === 2 ? (ticket + 0.5) / 512 : 0);
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      const type: unknown = Reflect.get(raw, 'type');
      if (typeof type === 'string' && types.includes(type) && !found.has(type)) found.set(type, raw);
    }
  }
  const expectedRevision = state.city.revision, npcId = n.character.id;
  expect(types.map(type => found.get(type))).toStrictEqual([
    { type: 'NTR_CHOOSE', expectedRevision, npcId, choice: 'intervene' },
    { type: 'NTR_CONFRONT', expectedRevision, npcId, confrontationId: 'guard-card', answer: 'plead' },
    { type: 'NTR_BOUNDARY', expectedRevision, npcId, laneId: 'strangers', kind: 'harassment', allowed: true },
    { type: 'NTR_LET_GO', expectedRevision, npcId },
  ]);
  for (const type of types) {
    const result = realExecute(deepFreeze(structuredClone(state)), found.get(type));
    expect(result.success, type + ' generated command is applicable').toBe(true);
    expect(properties.checkStep(state, before, result, true)).toBe(null);
    if (result.success) expect(ntrChecker()(result.next)).toBe(null);
  }
  expect(snapshot(state)).toBe(before);
});
`;
});
edit('packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts', source => {
 let next = once(source, "export const E2B2_BASE = '000cf9744f44da28df01acddae0e29151889d37e';", "export const E2B2_BASE = '618a0e9372e9496bcb6b5d7858adf40031d12794';");
 next = once(next, "export const E2B2_TREE = '3874891e8cffe9586fbbb1c42a69490280edc64f';", "export const E2B2_TREE = 'a1132ace5cf36de7ed63fcad214ec5ec3c6b8628';");
 return next;
});
fs.writeFileSync(path.join(__dirname, 'delivery/RED-EDIT.json'), JSON.stringify({ base, edits: results }, null, 2) + '\n', 'utf8');
console.log(JSON.stringify(results, null, 2));
