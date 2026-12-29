const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const out=path.dirname(__dirname),base='c1b2e54464e4045b6ee85da7afe7b9322218353f',head='43dfb620c3aff27c9b2b1299ff56af4525931fea',tree='4aff556a7df4233c63e5967fa792e2a6a213c43b';
const read=file=>fs.readFileSync(path.join(out,file),'utf8');
const browser=read('final-browser.txt'),timing=read('final-timing.txt');assert(/Exit: 0\n/.test(browser));assert(/Exit: 0\n/.test(timing));
const browserCount=browser.match(/(\d+) passed \(/)?.[1];assert(browserCount);
const stat=label=>JSON.parse(timing.match(new RegExp('^'+label+' (\\{.*\\})','m'))[1]);
const a=stat('F1'),b=stat('F2'),save=timing.match(/100 posted NPC save bytes=(\d+)/)[1];assert(b.median<50);
const bot=read('guard-summary.csv').trim().split('\n').slice(1).map(l=>l.split(','));assert.equal(bot.length,2);
const botRows=bot.map(r=>`| ${r[0]} | ${r[1]} / ${r[2]} | ${r[3]} | ${r[4]} | ${r[5]} | ${r[6]} / ${r[7]} | ${r[8]} | ${r[10]} | ${r[13]} |`).join('\n');
const commits=spawnSync('git',['log','--format=%H %s',base+'..HEAD'],{shell:false,encoding:'utf8'});assert.equal(commits.status,0);fs.writeFileSync(path.join(out,'tables/commits.txt'),commits.stdout);
const text=`# P7-F F2 delivery

Base ${base}, tree 9760af0b4b6d5c349aa0d3713093dc6906e1d283. Pushed branch: feat/work-slots-screens. Head ${head}, tree ${tree}. Normal push succeeded; the remote ref is verified in logs/push-remote.txt. No PR was opened.

Authority: “Duyệt file và test F2”, plan 7afaf1c0165914746d8570b3b6cb12a8b47cba1f, clarifications 18–28. Trial 751414446ab0e94b790564728e79de13925142c8 and rules branch 1acc80addb9ada5a297bd9b2849a9822526fb4c0 are unchanged. All commits since base are in tables/commits.txt; the six release commits start at 2cc624ec. release.patch applies to base and reproduces the exact final tree.

## RED and GREEN

| Point | Observed RED before product edit | GREEN |
|---|---|---|
| 18 | Playwright discovery TypeError; 0 tests | Default JSON imports with attributes; 774 tests/50 files after fix, 776 after new browser cases |
| 19 | Two Farm/full row label and selected-row browser case failed | Distinct tile names and complete selected row; work-slots 9/9 |
| 20 | Sole-lead unit and both-map browser case failed | Her name alone; helpers suffix only with helpers; 82/82 focused units and 9/9 browser |
| 21 | Excluded rival-helper browser assertion failed | Only a counted helper gets the half-part line; 9/9 browser |
| 22 | City sums / Captain Security unit failed | One summed line of each kind, one paused line, Security retained; 82/82 |
| 23 | Three edits / new-session preview-count unit failed | One actual weekly preview per immutable session; 82/82 |
| 24 | Exact copy, pause reason, dialog and garrison/raid cases failed | JSON copy, correct Pause/Replace question and reason; 82/82 units, 9/9 browser |
| 25 | Prepared 20-week play had no team | Opt-in start only; team, recruit, no violation and complete environment-independent replay; guard file 13/13 |
| 26 | Approved patch applied; unit copy cases included in 13 intended failures | All approved old tests pass in final units/browser; no unexpected existing failure |

UI RED totals: 13 failed / 69 passed (four unit files), 4 failed / 5 passed (work-slots). RED commit d6264a7e; GREEN e711a5b8. The supplied patch blob 9b1ef94919f340bd104076563240be726dfa6428 was verified before git apply. Exact existing assertion changes are in tables/test-changes.md and release.patch. The crime forecast stays 7%.

First whole-unit attempt at 14e4e11e: 6,693 passed; only the new combined play/replay case exceeded 20,000 ms. One test scheduling fix (43dfb620) separates setup and replay; all assertions, both 20-week runs and every 20,000 ms limit remain. No existing test or threshold was loosened.

## Final gates and measurements

All at the final head: gates 1–7 in order, exits 0: diff check; lint; full typecheck (0 errors/warnings); architecture (0 violations/cycles/errors); architecture tests 154/154; units 6,695/6,695 in 270 files; build. Logs are named final-gate-1 through final-gate-7.

Selected Chromium browser: ${browserCount}/${browserCount}, exit 0, CI=1 and --trace off, after the normal production build and a same-head regression build. Files: work-slots, goods-stock, character-life-boundary, character-life-navigation, world-npc-session, garrison, crime, ledger, outside, character-life-navigation-accessibility. No full smoke was run; the cloud Tester owns it.

Sameness: 40 seeds × 30 weeks = 1,200/1,200 deep-equal complete command results against F1, with no NPC in a Barracks or Watch House. The imported F1 guard-filled Barracks starts training next End Week; removing just the new training labels/report rows leaves the whole first week equal.

Ordinary bot proof: 5 seeds × 2 difficulties, target 104 weeks, complete command arrays equal main in every pair. Legitimate falls end some games before week 104; all actual weeks and hashes are in tables/ordinary-commands.csv. The opt-in flag is stored in replay; ordinary generator draws are unchanged.

| Bot start | Seeds / games | Actual weeks | Fallen | Games with teams | Full / posted full Barracks | Training games | Accepted lead changes | Violations |
|---|---|---|---|---|---|---|---|---|
${botRows}

Each game targets 104 weeks and may end only at a legitimate fall. All eight worker exits are 0; no missing/duplicate seed × difficulty pair. tables/guard-summary.csv also has accepted assignments, volunteers and graduates. Per-game CSVs retain maxima and command hashes. Ordinary has GUARD_BOT_POSTS=0; prepared has GUARD_BOT_POSTS=1. Workers run below normal priority while the browser is active; any later priority change is recorded in logs. These are correctness runs, not the timing sample.

End Week measured alone, 8 warmups per version then 100 alternating pairs, cloning excluded: F1 median ${a.median.toFixed(3)} ms; F2 median ${b.median.toFixed(3)} ms, below 50 ms. Town: 100 posted NPCs and three full training Barracks. Save ${save} B, below 1,048,576 B. Full sample table: tables/timing.csv (also logs/final-timing.txt).

First production download: 239,212 B gzip = JS 233,353 + CSS 5,859; +1,390 B over F1 237,822 B, 610 B below the +2,000 B cap and below 250,000 B. The first UI measurement was 239,862 B (+2,040); the first fix moved report-only consumers/copy into the lazy letters module, preserving compatible exports. No approved copy was dropped. New cards load on opening; failed loads retry in the passing browser case.

## Scope and delivery

43 changed files: every one is in F2 or explicitly approved by points 25–27; tables/files.csv assigns authority per file. Changed lines excluding JSON: product 526, tests 505, total 1,031. This is below 2,000; one playable PR as point 28. No dependency, fixture, golden file, persistence schema or ruleset change; ruleset remains tile-society-23. Only six new panel pictures were made:

| 1280 px | 375 px |
|---|---|
| pictures/01-work-free-1280.png | pictures/05-team-375.png |
| pictures/02-team-rivals-1280.png | pictures/06-barracks-375.png |
| pictures/03-barracks-training-1280.png | |
| pictures/04-close-question-1280.png | |

No unresolved plan contradiction or missing approved text. Fresh read-only review at 14e4e11e found no Critical/Important issue; only the test phase scheduling changed afterward. Deferred minor: a stale Work draft pointing to a replaced/removed post has an empty repeated-row paragraph until changed or refused (PostTeam.svelte:47). This pre-existing edge is outside the specified valid/full-row cases; no speculative copy was added. All findings are listed in native-review.md.

The existing execution worktree and both protected local branches are retained. No extra worktree, install, docs-branch push, PR, merge, reset, stash, clean, amend or force push. Storage reclaimed: 0 B. Shared evidence replaces machine paths/local user names/email addresses; originals remain privately archived with hashes in execution-inventory.csv. No trace archive, full JSON test report or file over 5 MB. SHA256SUMS.txt uses UTF-8 without BOM and LF.
`;
fs.writeFileSync(path.join(out,'packet.md'),text);console.log('Packet written from completed result files; exit=0');
