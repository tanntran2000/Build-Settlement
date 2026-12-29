const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=path.dirname(__dirname),read=n=>fs.readFileSync(path.join(out,n),'utf8');
const head='90eeca4987533ac10a1927a2631072fd5c8755bf',tree='b663f270ddfc650578e0fbfafd20ab5d15965c59',base='d6562643c518f66f010cb8d40de1f963626997d0';
assert(/Tests\s+8 failed\s*\|\s*36 passed/.test(read('old-product-red.txt')));assert(/Tests\s+44 passed/.test(read('focused-green.txt')));
const browser=read('final-browser.txt'),timing=read('final-timing.txt');assert(/Exit: 0\n/.test(browser)&&/Exit: 0\n/.test(timing));
const n=browser.match(/(\d+) passed \(/)?.[1];assert(n);const stats=label=>JSON.parse(timing.match(new RegExp('^'+label+' (\\{.*\\})','m'))[1]);const a=stats('F1'),b=stats('F2');assert(b.median<50);
const save=timing.match(/100 posted NPC save bytes=(\d+)/)[1],size=read('final-size.txt').match(/First download (\d+) B gzip; delta from F1 (\d+) B/);assert(size&&Number(size[2])<=2000);
const rows=read('guard-summary.csv').trim().split('\n').slice(1).map(l=>l.split(','));assert.equal(rows.length,2);
const table=rows.map(r=>`| ${r[0]} | ${r[1]} / ${r[2]} | ${r[3]} | ${r[4]} | ${r[5]} | ${r[6]} / ${r[7]} | ${r[8]} | ${r[10]} | ${r[13]} |`).join('\n');
const text=`# P7-F F2 fix-2 after TASK-71

PR https://github.com/tanntran2000/Build-Settlement/pull/171. Fix base ${base}; pushed head ${head}, tree ${tree}. One commit: test(ui): make the Market regression fixture refuse upkeep. Feature base main c1b2e54464e4045b6ee85da7afe7b9322218353f. The remote ref is verified in logs/push-remote.txt.

Authority, Tân verbatim: “Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy”. Brief 2f74eaca; TASK-71 report docs/codex-handoff/reports/TASK-71.md at 46eb370c closes all four product findings of TASK-70 and identifies the remaining test-fixture fault.

## The sole change and corrected RED

Approved patch blob 44f31bed2c1b5bc234d49311cb81a409dc202371 was verified before git apply. Only packages/ui/src/__tests__/posts-view.test.ts changed: four additions, two deletions. The Market town has one Free resident instead of five, and checks byTile's unpaid-upkeep result before reading either view. Every pre-existing expected value stays. No product blob changed from the fix base. Scope verification applies the supplied patch to an isolated index and reproduces the exact final tree; the index is retained privately.

The old brief's nine-failure claim is corrected: aa774605 had seven. With this fixture, the two view test files run against product sources from 43dfb620 give exactly **8 failed / 36 passed**; the current product gives **44/44 passed**. The old-product.config.mjs Vitest loader reads the old product modules/data from Git and never replaces a checkout file. The actual override paths and eight failures are in logs/old-product-red.txt. Failures: two potion/opening cases, four crafting byTile cases, one unpaid Market and one best-Market delta. Staffed Smithy, staffed/supplied Hospital and Drug Store are positive controls that pass both versions. No failure was fabricated or assertion loosened.

Fix-1 measurements were cancelled before this run. T3 had already terminated the owned jobs; two process/ancestry inventories, listener checks for 4173/4174 and a headless-browser check confirmed no survivor. Interrupted statuses are KILLED, not passes. No untracked worktree file was found; partial external artifacts were retained and nothing deleted. See logs/old-job-cleanup.txt. No fix-1 packet is supplied and no measurement from its head certifies this head.

## Fresh exact-head results

Gates 1–7 ran in order at the final head, all exit 0: diff check; lint; full typecheck (0 errors/warnings); architecture (0 violations/cycles/errors); 154/154 architecture tests; 6,706/6,706 unit tests in 270 files; build. All source and tests stayed unchanged after the single commit.

Browser: ${n}/${n} Chromium passes, CI=1 and --trace off, after the production build and same-head regression build. Files: work-slots, goods-stock, character-life-boundary, character-life-navigation, world-npc-session, garrison, crime, ledger, outside, character-life-navigation-accessibility. No full smoke; the cloud Tester owns it. pictures/ has six fresh panel-only captures: Work/free places, team/rivals/Make lead, training, Pause question at 1280 px; team and training at 375 px in a 100-NPC town. Measured document width equals the 375 px viewport.

Sameness: 40 seeds × 30 weeks = 1,200/1,200 complete result/state comparisons equal F1 without an NPC posted to a Barracks or Watch House. The first F1 week starts training with no other delta. A fresh ordinary command proof, five seeds × two difficulties, also equals main for every complete command array; actual weeks and hashes are in tables/ordinary-commands.csv.

| Start | Seeds / games | Actual weeks | Fallen | Team games | Full / posted full Barracks games | Training games | Accepted lead changes | Violations |
|---|---|---|---|---|---|---|---|---|
${table}

All games target 104 weeks and may end only at a legitimate fall. All eight shard exits are 0; no missing or duplicate seed/difficulty pair. Every recorded column and command hash in these 1,500 fresh games matches the reviewed head 43dfb620 (logs/compare-bots.txt). This compares recorded outcomes/commands, not every stored state. Per-game data and assignments/volunteers/graduates are in tables/. Worker priority transitions are recorded; timing ran after all other owned jobs stopped.

End Week alone: 8 warmups per version and 100 alternating pairs, cloning excluded. F1 median ${a.median.toFixed(3)} ms; F2 median ${b.median.toFixed(3)} ms, below 50 ms, with 100 posted NPCs and three full training Barracks. Save ${save} B, below 1,048,576 B. Raw samples: tables/timing.csv.

First download: ${size[1]} B gzip, +${size[2]} B over F1 237,822 B; below +2,000 B and 250,000 B. The first measurement passed. final-size.txt records initial production JS/CSS by the same method as the original delivery. Lazy opening/retry still pass.

## Scope and relay

Fix-only changed lines: product 0, tests 6. Entire feature against main: product 587, tests 581, total 1,168 without JSON; no split. tables/files.csv and fix.patch contain the one-file change. No product, expected value, dependency, fixture file, golden file, rule number or save schema changed; ruleset stays tile-society-23. TASK-71's remaining fixture fault is addressed; no independent verdict for the new head is claimed here.

The trial/rules branches and existing execution worktree remain. No extra worktree, install, docs-branch push, merge, reset, stash, clean, amend or force push. Storage reclaimed: 0 B. Raw logs, engines, temporary indexes and interrupted partials are retained privately; shared logs are short excerpts with original hashes in execution-inventory.csv. UTF-8 without BOM, LF; no machine path, local user name, email, secret, trace archive, full JSON test report or file over 5 MB. SHA256SUMS.txt covers delivery files. The Orchestrator relays this packet; the Builder does not push docs.
`;
fs.writeFileSync(path.join(out,'packet.md'),text);console.log('Fix-2 packet written from completed exact-head results; exit=0');
