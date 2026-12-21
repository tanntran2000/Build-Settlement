'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e4b';
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'p7e-e4b-run.json'), 'utf8'));
const marker = path.join(root, 'delivery/RED-EDIT.json');
assert(!fs.existsSync(marker), 'One-time RED transition already exists');
assert.equal(cp.execFileSync('git', ['rev-parse', 'HEAD'], { cwd: cfg.worktree, encoding: 'utf8' }).trim(), cfg.base);
assert.equal(cp.execFileSync('git', ['status', '--porcelain'], { cwd: cfg.worktree, encoding: 'utf8' }), '');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const records = [];
function edit(file, transform) {
  assert(cfg.allowlist.includes(file)); assert(file.startsWith('tests/') || file.includes('/__tests__/'), 'RED is test-only');
  const dest = path.join(cfg.worktree, file), bytes = fs.readFileSync(dest), bom = bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191]));
  const source = bytes.toString('utf8').replace(/^\uFEFF/, ''), eol = source.includes('\r\n') ? '\r\n' : '\n';
  const next = transform(source.replaceAll('\r\n', '\n')).replace(/\n+$/, '') + '\n';
  const output = Buffer.from((bom ? '\uFEFF' : '') + next.replaceAll('\n', eol));
  assert(!bytes.equals(output), 'Expected changed file ' + file); fs.writeFileSync(dest, output);
  records.push({ path: file, bom, eol: eol === '\n' ? 'LF' : 'CRLF', beforeSha256: sha(bytes), afterSha256: sha(output) });
}
function replace(source, before, after) {
  assert(source.includes(before), 'Missing exact edit: ' + before);
  assert.equal(source.split(before).length, 2, 'Edit must occur exactly once: ' + before);
  return source.replace(before, after);
}
const append = name => fs.readFileSync(path.join(root, name), 'utf8').trimEnd();
const five = "['Profile', 'Skills', '18+', 'Relationship', 'History']";
const six = "['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']";
edit('packages/ui/src/__tests__/npc-ntr-view.test.ts', s =>
  "import { npcActionsView } from '../npc-actions-view.js';\nimport { interactionReportGroups } from '../report-letters.js';\n" + s.trimEnd() + '\n\n' + append('unit-additions.txt'));
edit('packages/ui/src/__tests__/npc-sheet-view.test.ts', s => {
  s = replace(s, "{ label: 'Hand · Outsider encounters', count: 4 }, { label: 'Outsider partners', count: 2 },", "{ label: 'Outsider partners', count: 2 },");
  return s.trimEnd() + '\n\n' + append('history-additions.txt');
});
edit('tests/e2e/npc-ntr.helpers.ts', s => s.trimEnd() + '\n\n' + append('browser-helper-additions.txt'));
edit('tests/e2e/npc-ntr.spec.ts', s => {
  s = replace(s, 'exportLife, keyActivate, selectArea', 'exportLife, go, keyActivate, keyPost, selectArea');
  s = replace(s, 'boundaryTable, endNtrWeek,', 'auditBodyDateControls, bodyDetails, bodyPanel, bodyPartNames, bodyScreenshot, chooseDateVenue, ntrBodyFixture, ntrDateFixture, boundaryTable, endNtrWeek,');
  // E09 is called by npc-bonds; keep its helper import there only.
  s = s.replace('auditBodyDateControls, ', '');
  s = replace(s, five, six);
  s = replace(s, "expect(await exportLife(page)).toStrictEqual(expected);\n      await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveCount(0);", "expect(await exportLife(page)).toStrictEqual(expected); await ntrReturn(page, s.npcs[0].character.id);\n      await expect(relationship(page)).toBeVisible();\n      await expect(relationship(page).getByRole('button', { name: 'Plead', exact: true })).toHaveCount(0);");
  return s.trimEnd() + '\n\n' + append('browser-spec-additions.txt');
});
edit('tests/e2e/npc-bonds.spec.ts', s => {
  s = replace(s, "import { auditNtrControls }", "import { auditBodyDateControls, auditNtrControls }");
  s = replace(s, "querySelectorAll('button')", "querySelectorAll('button,select')");
  s = replace(s, five, six);
  s = replace(s, "['Tamar — now Friend.'], [], [], [], []]", "['Tamar — now Friend.'], [\"Someone keeps lingering near Una at the Retainers' Hall.\"], [], [], []]");
  s = replace(s, "const prefixes =", "expect(interactions.ntr!.filter(row => row.npcId === npc(s, 4).character.id)).toStrictEqual([{ npcId: npc(s, 4).character.id, line: 'warning', text: \"Someone keeps lingering near Una at the Retainers' Hall.\" }]);\n    const prefixes =");
  return replace(s, 'await auditNtrControls(page, async root => { await audit(page, root, metrics); });', 'await auditNtrControls(page, async root => { await audit(page, root, metrics); });\n      await auditBodyDateControls(page, async root => { await audit(page, root, metrics); });');
});
edit('tests/e2e/npc-sheet.spec.ts', s => {
  s = replace(s, five, six);
  s = replace(s, "locator('[role=\"tabpanel\"][hidden]')).toHaveCount(4)", "locator('[role=\"tabpanel\"][hidden]')).toHaveCount(5)");
  return replace(s, "['profile', 'skills', '18plus', 'relationship', 'history']", "['profile', 'skills', '18plus', 'relationship', 'body-history', 'history']");
});
edit('tests/e2e/npc-actions.spec.ts', s => replace(s, five, six));
edit('tests/e2e/character-life-navigation.helpers.ts', s => replace(replace(s, 'hasSheet ? 6 : 1', 'hasSheet ? 7 : 1'), five, six));
fs.writeFileSync(marker, JSON.stringify({ base: cfg.base, branch: cfg.branch, phase: 'RED', productEdits: [], tests: records }, null, 2) + '\n');
console.log('Authored RED in exactly ' + records.length + ' test files; no product edits.');
