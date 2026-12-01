from pathlib import Path
import json,subprocess
out=Path(__file__).resolve().parent
inv=json.loads((out.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
header='''# MANSION R4 delivery ledger — current anti-loop HOLD

Plan: binding-plan-c463cf6.md, correction22, SHA2562163f861ad5c6eddbba1e6abb0c15a873b190c1e26929bcb644fd5b03bfa4809. Assigned worktree remains C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01. Branch feat/mansion-furniture; HEAD7042a4f0ac1ed7abf2064b046204bd22b0acd758; committed tree a308b7e206130d0bae0ec5373076b6e7d6f09629.

CURRENT: R4.1 and R4.2 complete/committed. R4.3 stopped under AGENTS4 after two unsuccessful fixes of a new workshop test fixture. See R4.3-AntiLoop-HOLD.md and R4.3-fixture-proposal.json. No UI product edit or third fixture fix. Two uncommitted new test files are preserved in r43-new-tests/. R4.4 not started; no calibration/performance/quiet final gates/full smoke/push/PR/merge. The third-round proposal is un-applied and untested.

Owner Tân, verbatim release decisions: "Duyệt cả 7" (correction20), "Duyệt sửa 1 dòng" (correction21), "Duyệt sửa 2 fixture" (correction22). Previous R4.1/R4.2 HOLD documents, status files and proposal files are historical snapshots. Their approvals were applied exactly; they do not describe the current HOLD. Historical R1–R3 evidence and all27 sealed frozen files/pins keep their bytes.

## Task ledger

| Task | RED / controls | Commit | GREEN / current result |
|---|---|---|---|
| R4.1 | R4.1-red.txt:23failed/3codec controls; Pen and imported zero-growth REDs;5mutation probes detected and restored |4a02ab3a2a94f03db610ef287815c76b4c2dcf20, feat(simulation): mansion furniture; tree f996f9d0328d6d2c3b22118979c90697001433b3|R4.1-final-unit.txt:3648/3648 in170files; lint/core+simulation types exit0|
| R4.2 | R4.2-red.txt:16failed at4a02ab3;8mutation probes;19training/departure cases|7042a4f0ac1ed7abf2064b046204bd22b0acd758, feat(simulation): mansion training yard|R4.2-final-unit.txt:3667/3667 in171files; R4.2-lint/types exit0|
| R4.3 | R4.3-unit-red.txt and browser-red-build.txt at7042a4f: missing model/controls; both1280/1600 browser REDs |none|HOLD on new workshop fixture after2fixes; no UI product edit|
| R4.4 |not started|none|Calibration, paired/isolated perf, quiet exact-head gates1–7 and full CI=1 smoke pending|

R4.3 fixture attempts and concrete root cause: direct invalid building injection replaced by public BUILD but lacked Iron; then stocks funded, but both Makers units were still allocated to the starting Processor. Read-only diagnosis confirms pool2, Processor2, Smithy cap1. Proposed one-line release of plain-1 workers before staffing; no third fix or virtual verification. Exact current/proposed source bytes and hashes are retained. The earlier missing-view failures are expected RED; the unresolved setup error triggers the owner anti-loop rule.

Rulings/adaptations: use the owner's delivery directory instead of skill scratch; reuse the assigned worktree; preserve all evidence instead of skill cleanup; independent Astra review belongs to Orchestrator. Hall uses one shared transient active-post predicate/context and retains postTileId; no new saved field or upgrade. No gameplay value, threshold, timeout or assertion was loosened. No final independent review or completion claim at HOLD.

## Approved existing changes, with diffs

The sealed inventory is ../STEP0-byte-inventory.json SHA256f692c76ca88d13c8c75f9beac5c716fe7363a9102f4ef31a0d04def65f23fcd4. Its8room arrays,16furniture rows, catalog cap5 and46source-line substitutions were approved by correction20. All46 exact substitutions are listed below. The report field is transient training:[]; save fixtures/golden remain unchanged. The original frozen proposal JSON flags remain historical rather than being rewritten after approval. Actual task patches and the final existing-expectation diff record what was applied.

Correction21 extra input, applied without changing assertions:

```diff
-  stock(s).gold = 2500;
+  stock(s).gold = 2600;
```

Correction22 extra setup, both applied with approved after hashes:

```diff
 mansion-command.test.ts before original Maid assignment:
+  inMansion.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = 2;
+  addRoom(inMansion, 'training-yard');
 mansion-roles.test.ts before original const npc / training assignment:
+  s.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = 2;
+  const mansion = s.city.society!.mansion;
+  mansion.rooms.push({ id: 'room-' + mansion.nextRoomSeq++, typeId: 'training-yard', level: 1, furniture: [] });
```

No other existing expected value/hash/fixture change was applied. Every current changed existing test is in approved-existing-test-diff.patch. Raw original/proposed files and replay attribution for the released HOLDs remain retained.

'''
parts=[header]
for i,c in enumerate(inv['existingByteChanges'],1):
 parts.append(f"### Correction20 substitution {i}: {c['path']}:{c['line']}\n\nReason: {c['reason']}\n\n```diff\n"+'\n'.join('-'+s for s in c['before'].splitlines())+'\n'+'\n'.join('+'+s for s in c['after'].splitlines())+'\n```\n\n')
parts.append('''## Artifact and environment notes

Full command/UTC/exit/HEAD/tree logs are retained. Mutation sources were restored byte-identically. The first R4.1 mutation filter matched no tests due quoted command handling; it was retried with unambiguous single-word filters, and only detected probes count as proof. Two PowerShell console transcripts were losslessly transcoded from UTF16 to UTF8, with original raw bytes in .bin and hashes in R4.2-encoding-conversions.json; individual authoritative test logs were UTF8 from the logger.

R4.1-committed.patch and R4.2-committed.patch preserve task commits. Old WIP patches, proposal-only virtual GREEN logs and frozen HOLD status files are historical, never substituted for actual task GREEN. New R4.3 tests and raw browser RED traces/error contexts are copied in named subfolders. SHA256SUMS.txt covers every delivery file except itself, LF-only. All text evidence is strict UTF8 and owner quotes/—/→ preserved.

Assigned worktree and existing main checkout retained; no new worktree, clone, dependency install or cleanup,0bytes reclaimed. This local packet is not G5 evidence; eventual approved exact-head evidence must still be committed on the WP docs branch under AGENTS6 before G5. Only dot/owner merges. A queued message does not release the current anti-loop HOLD.
''')
(out/'README.md').write_text(''.join(parts),encoding='utf-8',newline='\n')
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
r=subprocess.run(['git','diff','3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9','--','**/__tests__/*.test.ts','tests/e2e/character-life-navigation.helpers.ts'],cwd=root,capture_output=True);assert r.returncode==0
(out/'approved-existing-test-diff.patch').write_bytes(r.stdout)
print('Current README rebuilt with all46 exact substitutions plus correction21/22 diffs.')
