'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e4b';
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'p7e-e4b-run.json'), 'utf8'));
const original = JSON.parse(fs.readFileSync(path.join(root, 'delivery/hold-red-typecheck/RED-EDIT.json'), 'utf8'));
const marker = path.join(root, 'delivery/RED-REPAIR-r1.json');
assert(!fs.existsSync(marker), 'One-time r1 repair already applied');
assert.equal(cp.execFileSync('git', ['rev-parse', 'HEAD'], { cwd: cfg.worktree, encoding: 'utf8' }).trim(), cfg.base);
assert.equal(cp.execFileSync('git', ['diff', '--cached', '--name-only'], { cwd: cfg.worktree, encoding: 'utf8' }), '');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const repairs = [];
function replace(s, before, after) {
  assert.equal(s.split(before).length, 2, 'Expected exactly one original: ' + before); return s.replace(before, after);
}
function edit(file, transform) {
  assert(cfg.allowlist.includes(file)); assert(file.startsWith('tests/') || file.includes('/__tests__/'));
  const dest = path.join(cfg.worktree, file), bytes = fs.readFileSync(dest), prior = original.tests.find(row => row.path === file);
  assert.equal(sha(bytes), prior.afterSha256, 'Original RED bytes changed: ' + file);
  const bom = bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191]));
  const source = bytes.toString('utf8').replace(/^\uFEFF/, ''), eol = source.includes('\r\n') ? '\r\n' : '\n';
  const next = transform(source.replaceAll('\r\n', '\n')).replace(/\n+$/, '') + '\n';
  const output = Buffer.from((bom ? '\uFEFF' : '') + next.replaceAll('\n', eol));
  fs.writeFileSync(dest, output); repairs.push({ path: file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: sha(bytes), afterSha256: sha(output) });
}
edit('packages/ui/src/__tests__/npc-ntr-view.test.ts', s => {
  s = replace(s, "factors: ['high Stress']", "factors: ['high Stress', 'sad', 'high Arousal']");
  return replace(s, "'Rested: high Stress.'", "'Rested: high Stress, sad, high Arousal.'");
});
edit('tests/e2e/npc-ntr.spec.ts', s => {
  s = replace(s, 'ntrSheet, openNtr, openRelationship, relationship', 'ntrSheet, openBody, openNtr, openRelationship, relationship');
  s = replace(s,
    "const s = await openNtr(page, ntrBodyFixture()); await keyActivate(page, ntrSheet(page).getByRole('tab', { name: 'History', exact: true }));",
    "const s = await openNtr(page, ntrBodyFixture());\n    await expect(ntrSheet(page).getByRole('tab', { name: 'Body history', exact: true }), 'E4B_TARGET: Body history tab is available').toBeVisible();\n    await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('End');\n    await expect(ntrSheet(page).getByRole('tab', { name: 'History', exact: true })).toBeFocused();");
  return replace(s,
    "await keyActivate(page, ntrSheet(page).getByRole('tab', { name: '18+', exact: true })); await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);",
    "await tabTo(page, ntrSheet(page).getByRole('tab', { selected: true })); await page.keyboard.press('Home');\n    await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');\n    await expect(ntrSheet(page).getByRole('tab', { name: '18+', exact: true })).toBeFocused();\n    await expect(ntrSheet(page).getByRole('tabpanel', { name: '18+', exact: true }).getByRole('progressbar')).toHaveCount(5);");
});
edit('tests/e2e/npc-ntr.helpers.ts', s => {
  s = replace(s, "s.npcs[0].life.hobbies = ['music'];", "s.npcs[0].life.hobbies = ['music', 'reading'];");
  return replace(s,
    "  if (tavern) {\n    s = ntrAct(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next;\n    s = ntrAct(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next;\n  }\n  if (brothel) s = ntrAct(s, 'BUILD', { tileId: 'slum-1', typeId: 'brothel' }).next;",
    `  function build(tileId: string, typeId: 'tavern' | 'brothel') {
    expect(s.city.phase, 'E4B BUILD starts in planning').toBe('planning');
    expect(Number.isSafeInteger(s.city.revision), 'E4B BUILD uses the current revision').toBe(true);
    expect(s.player.actions.week).toBe(s.city.world.week);
    expect(s.city.society!.wallRing).toBeGreaterThanOrEqual(2);
    expect(s.city.society!.pendingCard).toBeNull(); expect(s.player.purse.robbery).toBeNull();
    expect(s.player.actions.pending).toBeNull();
    expect(s.npcs[0].life.hobbies).toStrictEqual(['music', 'reading']);
    expect(core.isLiveCharacterLifeSessionState(s), 'E4B BUILD input is a complete live state').toBe(true);
    s = ntrCodec(s);
    const tile = s.city.tiles.find(row => row.id === tileId)!; expect(tile, 'E4B BUILD target tile exists').toBeDefined();
    expect(tile.building, 'E4B BUILD target is empty').toBeNull();
    expect(core.TRIAL_BUILDINGS[typeId].terrain).toContain(tile.terrain);
    for (const resource of ['gold', 'wood', 'iron'] as const) expect(stock(s)[resource], 'E4B BUILD has ' + resource).toBeGreaterThanOrEqual(core.TRIAL_BUILDINGS[typeId].cost[resource]);
    const revision = s.city.revision;
    s = ntrAct(s, 'BUILD', { tileId, typeId }).next;
    expect(s.city.revision).toBe(revision + 1);
    expect(s.city.tiles.find(row => row.id === tileId)!.building).toMatchObject({ typeId, level: 1, workers: 0, enabled: true });
    s = ntrCodec(s);
  }
  if (tavern) {
    build('service-1', 'tavern');
    s = ntrAct(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next;
  }
  if (brothel) build('slum-1', 'brothel');`);
});
fs.writeFileSync(marker, JSON.stringify({ release: '87bba49131d93efa11b16beddf3431690b2ee9e6', base: cfg.base,
  productEdits: [], rootCause: 'One hobby violates isNpcLife exactly-two-distinct-known-hobbies contract before dispatcher BUILD.', repairs }, null, 2) + '\n');
const current = { ...original, release: '87bba49131d93efa11b16beddf3431690b2ee9e6', originalEdit: 'hold-red-typecheck/RED-EDIT.json', repair: 'RED-REPAIR-r1.json',
  tests: original.tests.map(row => ({ ...row, afterSha256: repairs.find(r => r.path === row.path)?.afterSha256 ?? row.afterSha256 })) };
fs.writeFileSync(path.join(root, 'delivery/RED-EDIT.json'), JSON.stringify(current, null, 2) + '\n');
console.log('Applied the four r1 authoring corrections in three test files. Original author-red.cjs was not re-run.');
