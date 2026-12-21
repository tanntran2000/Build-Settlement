'use strict';
// Read-only Git inspection; writes evidence only beneath this draft folder.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = __dirname;
const repo = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const log = [];
function git(args, cwd = repo, allowed = [0]) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
  log.push({ utc: new Date().toISOString(), cwd, args, exit: r.status, stderr: r.stderr });
  if (!allowed.includes(r.status)) throw Error(JSON.stringify(log.at(-1)));
  return r.stdout;
}
const write = (name, text) => fs.writeFileSync(path.join(root, name), text.replace(/\r\n/g, '\n').trimEnd() + '\n', 'utf8');
const base = git(['rev-parse', 'origin/main']).trim();
const tree = git(['rev-parse', 'origin/main^{tree}']).trim();
const all = git(['ls-tree', '-r', '--name-only', 'origin/main']).trim().split('\n');
const product = [
 'packages/core/src/interaction/rules.ts', 'packages/core/src/interaction/types.ts',
 'packages/core/src/interaction/invariants.ts', 'packages/core/src/character/types.ts',
 'packages/core/src/character/validate.ts', 'packages/core/src/character/session.ts',
 'packages/core/src/bonds/rules.ts', 'packages/core/src/world/random.ts',
 'packages/core/src/data/npc-interaction.json', 'packages/core/src/data/npc-ntr.json',
 'packages/core/src/data/validate.ts', 'packages/core/src/interaction/__tests__/npc-interaction-data.test.ts',
 'packages/core/src/ntr/rules.ts', 'packages/core/src/ntr/body.ts', 'packages/core/src/ntr/invariants.ts',
 'packages/core/src/ntr/types.ts', 'packages/core/src/ntr/catalog.ts', 'packages/core/src/world/npc-life.ts',
 'packages/core/src/world/npc.ts', 'packages/core/src/character/invariants.ts',
 'packages/simulation/src/npc-interaction-command.ts', 'packages/simulation/src/npc-interaction-week.ts',
 'packages/simulation/src/npc-bonds-week.ts', 'packages/simulation/src/npc-arcs-week.ts',
 'packages/simulation/src/npc-ntr-week.ts', 'packages/simulation/src/character-life-command.ts',
 'packages/simulation/src/household-week.ts', 'packages/simulation/src/npc-acquisition.ts',
 'packages/simulation/src/npc-auction.ts', 'packages/simulation/src/npc-secret-command.ts',
 'packages/persistence/src/character-life-save.ts', 'packages/persistence/src/session-records.ts',
 'packages/persistence/src/world-session-save.ts', 'packages/persistence/src/character-life-session-records.ts',
 'packages/ui/src/character-life-session.ts', 'packages/ui/src/world-npc-session.ts',
 'packages/ui/src/world-session.ts', 'packages/ui/src/npc-actions-view.ts',
 'packages/ui/src/report-labels.ts', 'packages/ui/src/report-letters.ts',
 'packages/simulation/src/__tests__/guard-bot/commands.ts',
 'packages/simulation/src/__tests__/guard-bot/properties.ts',
 'packages/simulation/src/__tests__/guard-bot/types.ts',
 'packages/simulation/src/__tests__/guard-bot/run.ts',
 'packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',
];
const tests = all.filter(p => /(?:npc-interaction|npc-ntr|npc-intents|npc-arcs|npc-bonds|npc-record-isolation|guard-bot|character-life-command|npc-actions-view|npc-interaction-forecast|npc-acquisition|npc-auction|npc-actions\.spec|npc-bonds\.spec)/.test(p) && /\.(ts|svelte)$/.test(p));
const selected = [...new Set([...product, ...tests])].filter(p => all.includes(p));
const sources = {};
let appendix = '# Pinned source evidence\n\nBase ' + base + ', tree ' + tree + '. All source comes from committed Git blobs.\n';
for (const p of selected) {
 const bytes = cp.execFileSync('git', ['show', 'origin/main:' + p], { cwd: repo, windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
 const source = bytes.toString('utf8');
 const blob = git(['rev-parse', 'origin/main:' + p]).trim();
 sources[p] = { blob, sha256: crypto.createHash('sha256').update(bytes).digest('hex'), text: source };
 appendix += '\n## ' + p + '\nBlob `' + blob + '`; SHA-256 `' + sources[p].sha256 + '`.\n~~~text\n' + source.split(/\r?\n/).map((line, i) => (i + 1) + ': ' + line).join('\n').trimEnd() + '\n~~~\n';
}
write('SOURCE-PINS.md', appendix);
write('source-index.json', JSON.stringify({ base, tree, sources }, null, 2));
const searches = [
 ['all-repo', ['grep', '-n', '-I', '-E', 'consentChance|NO_TAVERN|NO_VENUE|NTR_CHOOSE|NTR_CONFRONT|NTR_BOUNDARY|NTR_LET_GO|CharacterLifeActionType|LogAction|ntr-refuse|ntr-intervene|ntr-extra', 'origin/main', '--', '.']],
 ['packages-and-e2e', ['grep', '-n', '-I', '-E', 'weeksNeglected|letGo|withPlayer\\.|actions\\.entries|interactions|COMMAND_TYPES|BASELINE|baseline|across60|body\\.|sharing|pleas|boundaries', 'origin/main', '--', 'packages', 'tests/e2e']],
 ['routes', ['grep', '-n', '-I', '-E', 'isWorldNpcList|isLiveCharacterLifeSessionState|recover.*Ntr|recover.*Plan|recoverCharacterLife|decodeCharacterLife|recordsToSession|completeConsentAction|npcActionAvailability|pending.*action|player.actions.pending', 'origin/main', '--', 'packages']],
];
const counts = {};
for (const [name, args] of searches) {
 const output = git(args, repo, [0, 1]);
 write('SEARCH-' + name + '.txt', output);
 const lines = output.trimEnd().split('\n');
 const files = new Set(lines.map(l => l.match(/^origin\/main:(.*?):\d+:/)?.[1]).filter(Boolean));
 counts[name] = { matches: lines.length, paths: files.size };
}
const target = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2';
const housekeeping = {};
for (const args of [['rev-parse', 'HEAD'], ['status', '--porcelain'], ['merge-base', '--is-ancestor', 'HEAD', 'origin/main'], ['status', '--ignored', '--porcelain'], ['log', '--oneline', 'origin/main..HEAD'], ['submodule', 'status'], ['ls-files', '--others', '--exclude-standard']]) {
 const before = log.length;
 const output = git(args, target, args[0] === 'merge-base' ? [0, 1] : [0]);
 housekeeping[args.join(' ')] = { ...log[before], output };
}
let logicalBytes = 0, files = 0, dirs = 0;
const links = [], nested = [], traversalErrors = [];
function walk(dir, isRoot = false) {
 let entries;
 try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { traversalErrors.push({ path: dir, code: e.code }); return; }
 for (const entry of entries) {
  const p = path.join(dir, entry.name);
  const s = fs.lstatSync(p);
  if (entry.name === '.git' && !isRoot) nested.push(p);
  if (s.isSymbolicLink()) { links.push({ path: p, target: fs.readlinkSync(p) }); continue; }
  if (s.isDirectory()) { dirs++; walk(p); }
  else if (s.isFile()) { files++; logicalBytes += s.size; }
 }
}
walk(target, true);
Object.assign(housekeeping, { target, logicalBytes, files, dirs, links, nested, traversalErrors, allocatedBytes: null, allocatedBytesNote: 'Logical regular-file bytes measured without following junctions. Allocated clusters not inferred from logical size.', reclaimedBytes: 0 });
write('HOUSEKEEPING.json', JSON.stringify(housekeeping, null, 2));
write('INSPECTION-LOG.json', JSON.stringify({ base, tree, counts, selectedPaths: selected, commands: log }, null, 2));
console.log(JSON.stringify({ base, tree, counts, selectedPaths: selected.length, housekeeping }, null, 2));
