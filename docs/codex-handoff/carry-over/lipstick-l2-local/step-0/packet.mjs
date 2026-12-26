import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const dir = dirname(fileURLToPath(import.meta.url)), cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = '7348716313c78b38fae2b462c83c3c0544944c2e';
const git = (...args) => { const r = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }); if (r.status !== 0) throw Error(r.stderr); return r.stdout; };
const json = file => JSON.parse(readFileSync(join(dir, file), 'utf8'));
const head = git('rev-parse', 'HEAD').trim(), tree = git('rev-parse', 'HEAD^{tree}').trim();
if (git('status', '--porcelain').trim()) throw Error('Trial worktree must be clean before packaging.');
const files = git('diff', '--numstat', base, head).trim().split('\n').map(line => { const [plus, minus, file] = line.split('\t'); return { file, plus: +plus, minus: +minus, kind: file.startsWith('tools/') ? 'verification tools' : file.includes('/__tests__/') ? 'tests and helpers' : 'product' }; });
const stats = kind => files.filter(f => f.kind === kind).reduce((sum, f) => ({ plus: sum.plus + f.plus, minus: sum.minus + f.minus, files: sum.files + 1 }), { plus: 0, minus: 0, files: 0 });
const product = stats('product'), tests = stats('tests and helpers'), tools = stats('verification tools');
const suite = json('exact-head-suite.json'), bot = json('bot-results.json'), timing = json('trial-timing.json'), baseline = json('base-timing.json');
const isNew = name => /lipstick-[^/\\]+\.test\.ts$/.test(name);
const assertions = suite.testResults.flatMap(file => file.assertionResults.map(test => ({ file: file.name.replaceAll('\\', '/'), ...test })));
const failures = assertions.filter(t => t.status === 'failed'), existing = failures.filter(t => !isNew(t.file)), fresh = assertions.filter(t => isNew(t.file));
if (failures.some(t => isNew(t.file))) throw Error('New L2 tests still fail.');
if (bot.length !== 20 || bot.some(r => r.failure)) throw Error('Guard run is incomplete or failed.');
const coverage = {};
for (const row of bot) for (const [type, count] of Object.entries(row.coverage)) { const total = coverage[type] ??= { tried: 0, accepted: 0 }; total.tried += count.tried; total.accepted += count.accepted; }
const cell = text => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ');
const relative = file => file.slice(file.indexOf('packages/'));
const exit = file => { const s = readFileSync(join(dir, file), 'utf8'), found = [...s.matchAll(/^EXIT (\d+)$/gm)].at(-1); if (!s.includes('HEAD ' + head)) throw Error('Wrong exact-head log: ' + file); return found ? +found[1] : 'missing'; };
const gates = [['Diff whitespace', 'exact-head-diff.txt'], ['Lint', 'exact-head-lint.txt'], ['Typecheck (all workspaces, UI included)', 'exact-head-typecheck.txt'], ['Architecture scan', 'exact-head-check-architecture.txt'], ['Architecture tests', 'exact-head-test-architecture.txt'], ['All unit tests', 'exact-head-suite.txt'], ['Enabled-scene bot', 'exact-head-bot.txt'], ['Enabled-scene sameness and TUF timing', 'trial-measure-enabled-exact-head.txt']];
const measured = json('trial-measurement.json');
const oldTitle = name => existing.find(t => t.file.endsWith(name))?.fullName ?? name;
const document = [
  '# Lipstick L2 — Step 0 local trial', '',
  'Status: Step 0 packet complete; release held for the Orchestrator. No push, PR, browser run, smoke, merge, amend, reset, stash or clean. This is a measured local trial, not G4 approval.', '',
  'Trial: feat/lipstick-l2 at ' + head + '. Tree: ' + tree + '.',
  'Base: main ' + base + ', tree cb5e16ff1369cd556a11811a68cb3cf8c4dbe954. Reused p6c-c1; no new worktree or clone. Dependency manifests/lockfile equal the prior installed L1 tree, so npm ci was unnecessary.',
  'Authority: approved plan 3bb30296, owner quote “Duyệt kế hoạch son môi”; spec v0.2, plan wins. The specific Step 0 release authorizes this local coding trial despite the plan’s generic read-only Step 0 wording. Publication remains blocked until the Orchestrator quotes the owner’s answer.', '',
  'Delivery is staged only in C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/step-0, as the relay requires. Intended mailbox destination for a later authorized transfer: docs/codex-handoff/carry-over/lipstick-l2-local/step-0/. No delivery files were written into another checkout.', '',
  '## Existing tests: changes beyond a new key or rename', '',
  '| File | Existing test | Old expectation | Required expectation | Plan rule |', '|---|---|---|---|---|',
  '| packages/simulation/src/__tests__/npc-gift-command.test.ts | ' + cell(oldTitle('npc-gift-command.test.ts')) + ' | Seed 11 / 160 random steps accepts all seven: ASSIGN_NPC, BUILD, BUY_DRUG, END_WEEK, ENACT_LAW, NEXT_WEEK, REPLACE | Keep all seven required successes and every once-read comparison. New trace misses ENACT_LAW and REPLACE; propose explicit valid setup/probes for them, without dropping assertions or increasing the 160-step bound | L2.4 adds three command choices and lipstick purchases, shifting the generated trace |',
  '| packages/simulation/src/__tests__/guard-bot.test.ts | ' + cell(oldTitle('guard-bot.test.ts')) + ' | Exactly 59 commands; each has tried >= 1 across four fixed baselines | Exactly 62; retain tried >= 1 for all. New fixed trace has BUY_POTION tried=0, so a count-only change is insufficient. Propose deterministic coverage probes and a title naming the expanded coverage source; do not lower the minimum or change a seed/week count | L2.4 must play three additional commands and preserve prior command coverage |', '',
  'Existing expectation files remain unchanged. The full suite was run with the old assertions so this list is measured. No failing assertion, threshold or timeout was weakened. The external C3_F12 trial copy only prints the accepted names and retains the original assertion; it confirms that ENACT_LAW and REPLACE are the missing successes. These are proposals for the owner, not approved test rewrites.', '',
  '## Existing tests: only new keys or renames', '',
  '| File | Test | Old value | New value | Rule |', '|---|---|---|---|---|',
  '| packages/simulation/src/__tests__/guard-bot-self.test.ts | ' + cell(oldTitle('guard-bot-self.test.ts')) + ' | Explicit 59-member all array, unique count=59, and coverage keys equal all + MALFORMED | Add APPLY_LIPSTICK, BATHE, ANSWER_SCENE in generator order; unique count=62 and the three matching coverage keys. Replay equality and nonnegative coverage assertions stay intact | L2.4 three new commands |', '',
  'The two existing test utilities explicitly authorized in L2.4 do change: guard-bot/commands.ts gains the three shapes/readiness checks and lipstick purchases; guard-bot/properties.ts gains independent print/scene checks. They are not assertion rewrites. Earlier L2.1/L2.2/L2.3 full-suite runs passed 6053/6067/6120 cases respectively before the bot distribution changed.', '',
  '## Files outside the L2 list', '',
  '| File | Why the trial uses it | Alternative without it |', '|---|---|---|',
  '| packages/core/src/data/npc-lipstick-text.json | Four exact plan Text lines needed now: Tsundere scold/own print, unanswered scene Letters, allowed-man History | Add text to npc-lipstick.json and extend its type/validator (more outside-list files); deferring all text omits L2 History/Letters |',
  '| packages/simulation/src/__tests__/lipstick-fixture.ts | Shared valid adult fixtures, codec and atomic-refusal helpers | Inline the helpers in the four planned test files |',
  '| packages/simulation/src/__tests__/lipstick-guard.test.ts | Generator/property checks plus a successful generated Apply → Date → Answer → Bath chain | Put these cases in a planned lipstick test file |',
  '| packages/simulation/src/__tests__/lipstick-scene-lifecycle.test.ts | Fatal-roll and Wife-save checks using the existing archived fixture | Fold these four cases into lipstick-scenes.test.ts |',
  '| tools/lipstick-l2-measure.trial.ts | Reproducible 40 × 30 comparison and raw TUF timing | Move this verification-only source to the delivery and adjust its import paths/config |',
  '| tools/lipstick-l2-bot.trial.ts | Reproducible enabled-scene 20 × 104 run | Same external-script alternative |', '',
  'world-npc.ts is unnecessary: the Character Life dispatcher checks exact post/home command fields, revision and planning phase before routing them, and protects REPLACE the same way. Existing World/NPC commands have no Player scene state. No UI product file changes.', '',
  'The three existing expectation files in the first two tables also require owner approval for a later edit; they are untouched and are not included in the measured trial diff. Their alternatives are retaining a separate legacy-generator contract and adding extended coverage, or explicitly probing the missing old commands while preserving all existing minima. Merely changing 59 to 62 does not resolve all findings.', '',
  '## Fixtures, golden files and pins', '',
  'none to regenerate. No archived save, fixture directory, golden file or catalogue SHA pin changes. The new text file contains no tuning. base-sameness.json is external measurement evidence, captured on the approved base; it is not a shipped fixture or a replacement pin. Check the full diff/changed-files table and the unchanged catalogue tests in the final unit report.', '',
  '## Size and full measured file list', '',
  '| Category | Files | Added | Removed | Changed lines |', '|---|---:|---:|---:|---:|',
  ...[['Product', product], ['Tests and helpers', tests], ['Verification tools', tools]].map(([label, n]) => '| ' + label + ' | ' + n.files + ' | ' + n.plus + ' | ' + n.minus + ' | ' + (n.plus + n.minus) + ' |'), '',
  'Fixtures excluded: 0 lines. Total ' + files.reduce((sum, f) => sum + f.plus + f.minus, 0) + ' changed lines, below the approximate 1500-line split trigger. No split proposed. The shipped scene switch remains false, and the shop’s lipstick display remains L3, so main stays playable.', '',
  '| File | Added | Removed | Category |', '|---|---:|---:|---|',
  ...files.map(f => '| ' + f.file + ' | ' + f.plus + ' | ' + f.minus + ' | ' + f.kind + ' |'), '',
];
document.push(
  '## Results', '',
  '| Check | Measured result | Evidence |', '|---|---|---|',
  '| New unit cases | ' + fresh.filter(t => t.status === 'passed').length + '/' + fresh.length + ' passed in six new test files | exact-head-suite.json |',
  '| Full unit suite | ' + suite.numPassedTests + ' passed, ' + suite.numFailedTests + ' failed of ' + suite.numTotalTests + '; existing failures listed above | exact-head-suite.txt/json |',
  '| RED totals | L2.1: 28/29 failed; L2.2: 13/14; L2.3: 50/52; L2.4: 2/2. Additional Cherry final-week regression: 1 RED. Measurement switch assertion: 1 RED | l21-red-valid, l22-red, l23-red, l24-red, last-week-cherry-red, trial-measure-switch-red .txt |',
  '| Enabled-scene guard | 20 seeds, 2080 requested weeks, ' + bot.reduce((sum, r) => sum + r.weeksPlayed, 0) + ' actually played; ' + bot.filter(r => r.weeksPlayed === 104).length + ' reached 104, ' + bot.filter(r => r.fallen).length + ' natural falls; 0 property violations | exact-head-bot.txt and bot-results.json |',
  '| Enabled-scene sameness | ' + measured.digests + '/1200 full result/report digests equal the approved base, 40 seeds × 30 weeks, no lipstick and no route | trial-measure-enabled-exact-head.txt; base-sameness.json; tools/lipstick-l2-measure.trial.ts |', '',
  'Fourteen new unit cases are pre-existing-behaviour controls or added characterization and passed on their first run; they are not counted as RED. The original feature cases and the final-week/switch regressions have measured RED logs. The test starting-state/script corrections are itemized in progress.md and retained in their original failed logs.', '',
  '| New bot command | Random tries | Random accepted | Targeted generated exercise accepted |', '|---|---:|---:|---:|',
  ...['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE'].map(type => '| ' + type + ' | ' + coverage[type].tried + ' | ' + coverage[type].accepted + ' | 1 |'), '',
  'The targeted exercise uses the same seeded command generator, public dispatcher and independent checkStep properties, with a real Date opening a scene and leaving a print. Random tries are not presented as successful coverage. Natural falls are not counted as 104 played weeks. Cloud still owes the separate 500-seed run at the released final head.', '',
  '| 100-NPC End Week case | Base median ms | Trial median ms | Base/trial samples | TUF <50 ms |', '|---|---:|---:|---:|---|',
  ...[['Nobody wears lipstick', 'none'], ['All 100 wear lipstick', 'all100']].map(([label, key]) => '| ' + label + ' | ' + baseline[key].medianMs.toFixed(4) + ' | ' + timing[key].medianMs.toFixed(4) + ' | ' + baseline[key].rawMs.length + '/' + timing[key].rawMs.length + ' | ' + (timing[key].medianMs < 50 ? 'met' : 'NOT met') + ' |'), '',
  'Base and trial ran in turn, with 10 warmups and at least 10 seconds per case. Each sample executes the complete public END_WEEK on the same valid immutable Planning input (two 50-bed halls), including validation, copying and report construction. All-wear uses all six colours. No concurrent heavy gate ran during timing. Raw milliseconds are in base-timing.json and trial-timing.json. Trial scene.enabled is explicitly asserted true; the approved base has its shipped false switch. The no-route state prevents scenes while proving the enabled code leaves those games identical. Cloud’s not-slower-than-main requirement is not measured here.', '',
  '| Exact-head gate | Exit | Log |', '|---|---:|---|',
  ...gates.map(([label, file]) => '| ' + label + ' | ' + exit(file) + ' | ' + file + ' |'), '',
  'Architecture tests: 154 cases. UI typecheck: 0 errors, 0 warnings. Product data stays scene.enabled=false. No build, browser test or full smoke was run in this Step 0 release. Earlier TDD logs name HEAD and its committed tree while edits were still uncommitted; those metadata lines do not claim a clean working tree. The final gate/measurement logs above all name the exact final head and tree.', '',
  '## The eight requested points', '',
  '1. Posts/homes: SCENE_OPEN stays in character-life-command.ts. Exact keys/revision/phase are checked before ASSIGN_NPC, UNASSIGN_NPC and MOVE_NPC_HOME routing; REPLACE protects her post. world-npc.ts stays untouched.',
  '2. Global refusal guards are preserved, while scene checks target only her. Relevant existing sites: npc-interaction-command.ts npcActionAvailability (any pending refusal); npc-ntr-command.ts NTR_CHOOSE and the boundary/Allow branch; mansion-command.ts Player joining training and stale-role normalization. household-week.ts also globally blocks accepting another request during a refusal. None gains a global scene check.',
  '3. End Week: closeOpenScene → settleLove → payNpcWages → city/NPC/household/interaction steps. The owned closed Player is carried forward. Unanswered scenes apply silent and add one exact Letters line; all scenes clear, including answered, departed, Wife-save and fatal-roll cases.',
  '4. Expiry: weekly effects read the closed week, including Cherry’s last harassment chance. The body step clears expired lipstick/prints and smearWeek before final session validation; Lord prints clear at the interaction boundary. Lovers’ prints start in the opening week, ordinary expiry=input.week, Peach=input.week+1.',
  '5. consentChance has two product callers: simulation/src/npc-interaction-command.ts executeNpcInteractionCommand (roll), and ui/src/npc-actions-view.ts npcActionsView (button band/factors). No private chance formula was added. Test callers occur in core condition/gear.test.ts, simulation lipstick-colours/prints/guard tests, npc-arcs, npc-gift-command, npc-record-isolation, npc-ntr-hooks, and UI npc-actions-view tests; npc-interaction-consent tests also call it through their Reflect-based api helper. The same core terms supply Cherry +5 and foreign print −5.',
  '6. Report lines: InteractionReport.body adds tsundere and scene. report-letters.ts iterates body and displays row.text, without an exhaustive switch/label table. report-labels.ts already labels bathe and sceneFollow from L1. No UI entry was needed; actual workspace typecheck confirms it.',
  '7. Text needed in L2: the four fixed strings in the new core data file drive allowed-man History and End Week Letters. Scene opening/answer prose and the Follow presentation wait for L3; scene.view already pins the saved view, and its existing Peek text/Arousal remains in npc-ntr.json. L3 must reuse that exact text and the plan’s Text table, not roll or rewrite it.',
  '8. New refusal copy proposed below. SCENE_OPEN is exactly “Answer the scene with her first.” All other existing refusal text is reused.', '',
  '| Code | Proposed plain English sentence |', '|---|---|',
  '| GAGGED (apply only) | Take off her mouth gag before applying lipstick. |',
  '| NO_PRINTS | There are no lip prints to wash off. |',
  '| NO_SCENE | There is no unanswered scene. |', '',
  '## Questions / proposals for the Orchestrator’s owner question', '',
  '| Unspecified or conflicting point | Trial proposal, not an owner ruling | Cost if changed |', '|---|---|---|',
  '| Away lane selection: the salt lists a lane draw, but no distribution is specified | Reuse the existing route weights, lane.live + NPC_NTR.plan.laneWeightBonus; no new tuning value | Change awayLane and its deterministic lane tests if the owner chooses another rule |',
  '| Follow view selection: scene has no venue, so the existing Peek spot/cover mapping is underspecified | Reuse Peek clearPercent, select among configured clear views, and use the existing post cover for Door / Tavern cover for Away | Change view selection and add the chosen mapping test; saved scene.view remains authoritative |',
  '| Fixed Text must live in data, but no L2 text data file is allowlisted | Approve the single four-line data file listed above; leave the remaining scene presentation text to L3 | Otherwise expand npc-lipstick schema/type/validator or omit required L2 text |',
  '| Initial brief names a docs delivery path; relay says write delivery only to local-drafts | Stage here only, and let the Orchestrator transfer it when authorized | No checkout or protected branch is touched by this staging decision |', '',
  'No gameplay rule or tuning number was changed to resolve those open points. The two selection implementations are explicitly provisional trial proposals, not authority to ship. Cherry’s legal maximum harassment is 55 with shipped data; the existing 60 cap is retained and separately exercised with an over-range pure-helper input. No threshold was lowered.', '',
  '## Browser tests inspected, never executed', '',
  '| Scope read | Finding | Existing assertion changes proposed |', '|---|---|---|',
  '| npc-actions.spec.ts | Seven controls and existing refusal descriptions remain; no scene/lipstick input in fixtures | none |',
  '| npc-ntr.spec.ts and npc-ntr.helpers.ts | Existing pending-refusal/notice wording retained; expected command states come from dispatcher | none |',
  '| npc-items.spec.ts | C4_E07 still counts drugStore.always; lipsticks remain hidden until L3 | none |',
  '| npc-body.spec.ts | Existing maps/care text and empty image slots unchanged; no new scene input | none |',
  '| npc-homes.spec.ts | Existing no-scene Move/post expectations unchanged | none |', '',
  'This is a read-based impact list, not a browser PASS claim. L3 adds its own lipstick browser coverage.', '',
  '## Reproduction and retained environments', '',
  '1. Open the trial worktree p6c-c1 and verify git rev-parse HEAD equals the SHA above; git status --short is empty. Do not switch/reset a protected branch.',
  '2. Run npm test for the six new lipstick-*.test.ts files (listed in the diff). Expected: 108 passed. Full npm test retains the old expectations and therefore reports the three listed existing failures.',
  '3. Re-run the exact commands in the .txt logs using run.mjs; measurement labels beginning trial-measure set L2_MEASURE_MODE=trial, and the supplied measure.config.mjs/bot.config.mjs select verification-only sources. npm is launched through process.execPath/npm-cli.js with shell:false.',
  '4. Compare base-sameness.json against the trial run; examine every raw timing sample, bot row and original failure. SHA256SUMS.txt covers the delivery files. Run node verify.mjs from the delivery to check hashes, file sizes and email-address exclusion.',
  '5. The Orchestrator can now form one concrete owner question covering the existing test count, outside-list files, provisional choices and new refusal copy. No push is authorized by this packet.', '',
  'Retained: the existing main checkout D:/Thong_Tin/Build-Settlement and the existing feat-city-navigation-windows auxiliary environment were left untouched; p6c-c1 is retained for this unpushed local trial. feat/lipstick-state, feat/lipstick-l1 and feat/end-week-speed were not changed, pushed or deleted. No new worktree, dependency install or cleanup. Storage reclaimed: 0 bytes.', '',
  'Builder self-inspection and local tests only; the Orchestrator’s Tester/cloud review and release are still required. Open step-0.md’s first table to review the measured existing-test change before any publication.'
);
writeFileSync(join(dir, 'step-0.md'), document.join('\n') + '\n', 'utf8');
writeFileSync(join(dir, 'trial.patch'), git('diff', '--binary', base, head), 'utf8');
writeFileSync(join(dir, 'changed-files.json'), JSON.stringify({ head, tree, base, product, tests, tools, files }, null, 2));
writeFileSync(join(dir, 'result-summary.json'), JSON.stringify({ head, tree, newTests: fresh.length, passedNew: fresh.filter(t => t.status === 'passed').length, unit: { total: suite.numTotalTests, passed: suite.numPassedTests, failed: suite.numFailedTests }, existingFailures: existing.map(t => ({ file: relative(t.file), test: t.fullName })), bot: { seeds: bot.length, weeksPlayed: bot.reduce((sum, r) => sum + r.weeksPlayed, 0), fallen: bot.filter(r => r.fallen).length, coverage }, timing, gates: Object.fromEntries(gates.map(([label, file]) => [label, exit(file)])) }, null, 2));
const entries = readdirSync(dir).filter(name => name !== 'SHA256SUMS.txt').sort();
const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
for (const file of entries) {
  const path = join(dir, file), text = readFileSync(path, 'utf8');
  if (!statSync(path).isFile()) throw Error('Unexpected directory: ' + file);
  if (statSync(path).size > 5_000_000) throw Error('Oversize: ' + file);
  if (email.test(text)) throw Error('Email address found: ' + file);
  if (/(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/.test(text)) throw Error('Credential pattern found: ' + file);
}
writeFileSync(join(dir, 'SHA256SUMS.txt'), entries.map(file => createHash('sha256').update(readFileSync(join(dir, file))).digest('hex') + '  ' + file).join('\n') + '\n', 'utf8');
console.log(JSON.stringify({ head, tree, files: files.length, product, tests, tools, newTests: fresh.length, existingFailures: existing.length, deliveryFiles: entries.length + 1 }));
