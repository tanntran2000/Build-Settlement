const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4a';
const edits = [];
function edit(name, replacements, append = '') {
  const file = path.join(root, name), bytes = fs.readFileSync(file), raw = bytes.toString('utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n', bom = bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf;
  const blob = cp.spawnSync('git', ['rev-parse', 'HEAD:' + name], { cwd: root, encoding: 'utf8', windowsHide: true });
  if (blob.status !== 0) throw Error(blob.stderr);
  let text = raw.replace(/\r\n/g, '\n');
  for (const [before, after] of replacements) {
    if (text.split(before).length !== 2) throw Error(name + ': expected one exact occurrence: ' + before);
    text = text.replace(before, after);
  }
  if (append) text = text.replace(/\n+$/, '') + '\n' + append;
  text = text.replace(/\n+$/, '') + '\n';
  const next = text.replace(/\n/g, eol);
  fs.writeFileSync(file, next, 'utf8');
  edits.push({ path: name, baseBlob: blob.stdout.trim(), originalBom: bom, originalEol: eol === '\r\n' ? 'CRLF' : 'LF', sha256: crypto.createHash('sha256').update(next).digest('hex') });
}
const four = "['Profile', 'Skills', '18+', 'History']";
const five = "['Profile', 'Skills', '18+', 'Relationship', 'History']";
edit('tests/e2e/character-life-navigation.helpers.ts', [[four, five], ['toBe(hasSheet ? 5 : 1)', 'toBe(hasSheet ? 6 : 1)']]);
edit('tests/e2e/npc-actions.spec.ts', [[four, five]]);
edit('tests/e2e/npc-sheet.spec.ts', [
  [four, five],
  ["locator('[role=\"tabpanel\"][hidden]')).toHaveCount(3)", "locator('[role=\"tabpanel\"][hidden]')).toHaveCount(4)"],
  ["['profile', 'skills', '18plus', 'history']", "['profile', 'skills', '18plus', 'relationship', 'history']"],
]);
const oldLoop = "      for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(page, sheet(page), metrics); }";
edit('tests/e2e/npc-bonds.spec.ts', [
  [four, five],
  ["import { writeFile } from 'node:fs/promises';", "import { writeFile } from 'node:fs/promises';\nimport { auditNtrControls } from './npc-ntr.helpers.js';"],
  [oldLoop, oldLoop + "\n      await auditNtrControls(page, async root => { await audit(page, root, metrics); });\n      await boot(page, s); await show(page, npc(s).character.id);"],
]);
const integration = fs.readFileSync(path.join(__dirname, 'sheet-integration.txt'), 'utf8');
edit('packages/ui/src/__tests__/npc-sheet-view.test.ts', [], integration);
fs.writeFileSync(path.join(__dirname, 'RED-EDITS-WRITTEN.json'), JSON.stringify({ base: 'f2f0227d15939bf5ff252e469b48282f17339d89', edits }, null, 2), 'utf8');
console.log(JSON.stringify({ editedExistingFiles: edits.length, paths: edits.map(r => r.path), productEdits: [] }, null, 2));