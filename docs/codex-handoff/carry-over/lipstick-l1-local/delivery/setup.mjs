import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery/';
const trial = '565df14f7002d2c62e9a393f1ce2d3e39f232f63';
function git(args) { const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (r.status !== 0) throw Error(r.stderr); return r.stdout; }
const head = git(['rev-parse', 'HEAD']).trim();
if (head !== '49a294090c3bef92bfc2778b3f812ea4ab4c9601' || git(['status', '--short']).trim()) throw Error('Wrong base or dirty worktree.');
const files = [
  'packages/core/src/lipstick/__tests__/catalog.test.ts',
  'packages/core/src/lipstick/__tests__/invariants.test.ts',
  'packages/core/src/lipstick/__tests__/fixtures/occupied-v20.json',
  'packages/persistence/src/__tests__/upgrade-v20.test.ts',
];
function write(file, text) { mkdirSync(path.dirname(cwd + '/' + file), { recursive: true }); writeFileSync(cwd + '/' + file, text); }
for (const file of files) write(file, git(['show', trial + ':' + file]));
let snapshot = git(['show', trial + ':packages/core/src/lipstick/__tests__/baseline.test.ts']);
snapshot = snapshot.replace("from '../../index.js'", "from '@haven/core'").replace("from '../../../../simulation/src/tile-trial-week.js'", "from '../tile-trial-week.js'");
write('packages/simulation/src/__tests__/baseline.test.ts', snapshot);
write('packages/simulation/src/__tests__/fixtures/base-v20.json', git(['show', trial + ':packages/core/src/lipstick/__tests__/fixtures/base-v20.json']));
// Capture mode compares first; it never overwrites the frozen witness on a difference.
const capture = snapshot.replace("import { readFileSync } from 'node:fs';", "import { readFileSync, writeFileSync } from 'node:fs';")
  .replace("  expect(actual).toStrictEqual(JSON.parse(readFileSync(file, 'utf8')));", "  expect(actual).toStrictEqual(JSON.parse(readFileSync(file, 'utf8')));\n  writeFileSync('C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery/base-v20-recaptured.json', JSON.stringify(actual, null, 2) + '\\n');");
write('packages/simulation/src/__tests__/baseline.test.ts', capture);
writeFileSync(out + 'baseline-final.ts.txt', snapshot);
const old = JSON.parse(readFileSync('C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/step-0/unit-failures.json', 'utf8'));
const unitFiles = [...new Set(old.map(row => row.file))].sort();
const helpers = ['packages/core/src/__tests__/helpers/npcs.ts','packages/simulation/src/__tests__/guard-bot/properties.ts','packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts'];
const browser = ['tests/e2e/mansion-rooms.spec.ts','tests/e2e/society.spec.ts','tests/e2e/tile-save.spec.ts','tests/e2e/world-session.spec.ts'];
writeFileSync(out + 'approved-existing-tests.json', JSON.stringify([...unitFiles, ...helpers, ...browser], null, 2) + '\n');
writeFileSync(out + 'progress.md', '# L1 RED/GREEN ledger — plan 576ca86d\n\nBase '+ head + '; tree 1d913236875ef593be7821d8c810b280a533e94a.\nApproval: “Duyệt kế hoạch son môi”; “Duyệt file và test L1”.\nReused p6c-c1; prior branches retained. No browser, full smoke, PR, new worktree, dependency install or other checkout write.\nPlan conditions 1–6 bind this run. Inline implementation; Orchestrator owns Tester/review.\nGraph p6c-c4 is stale for character/validate.ts and upgrade-v19.ts; source fallback used. Tests excluded from index; read directly.\n');
