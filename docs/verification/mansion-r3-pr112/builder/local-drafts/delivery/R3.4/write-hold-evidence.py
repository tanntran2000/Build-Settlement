import hashlib
import json
from pathlib import Path
import subprocess

delivery = Path(__file__).resolve().parent.parent
here = delivery / "R3.4"
base = "ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb"
parent = "5c517bd42dd8403cbaefd4480d4aeb601aa8c85e"
head = "a47773e4ca7f01e3e61f3f33512e227d4e281361"
tree = "dffc95743124881560bb4133089cd6cb5143d4f0"
base_tree = "1b9a6b1a892f188400379539a1806c31b90dc0d7"
approval = "Duy\u1ec7t c\u1ea3 hai"
plan_sha = "b98e1623e4d3b4bdbda2f7003cad03bae75ecb84f06ee49f542758071304640c"
units = (here / "full-unit-before-perf.txt").read_text(encoding="utf-8")
env = (here / "perf-first-environment.txt").read_text(encoding="utf-8")
assert all(text in units for text in (head, tree, "3602 passed", "168 passed", "Exit: 0"))
assert all(text in env for text in (head, tree, "Paired and isolated exit: 1", "Instrumentation exit: 0",
                                   "Before CPU: 1%", "After CPU: 2%", "Listener count on ports 4173/4174: 0"))
assert subprocess.check_output(["git","status","--porcelain"]) == b""
assert subprocess.check_output(["git","rev-parse","HEAD","HEAD^{tree}"]).decode().splitlines() == [head, tree]
assert hashlib.sha256((delivery.parent / "binding-plan-86bd6c1.md").read_bytes()).hexdigest() == plan_sha
assert "Exit: 0" in (here / "perf-raw-proof.txt").read_text(encoding="utf-8")
assert "Exit: 0" in (here / "approved-byte-proof.txt").read_text(encoding="utf-8")
summary = json.loads((here / "perf/measurement-first/measurement-summary.json").read_bytes())
outside = json.loads((here / "perf/instrumentation-first/outside-summary.json").read_bytes())
assert summary["head"] == head and summary["headTree"] == tree

table = [
    "| Difficulty | Metric | Base | Head | Pooled delta | Pooled A/A limit | Block Q87.5 delta | Block A/A limit | Result |",
    "|---|---|---:|---:|---:|---:|---:|---:|---|",
]
for record in summary["paired"]:
    for metric, measure in record["metrics"].items():
        ab = record["pooled"]
        failed = [test for test, met in (("pooled", measure["pooledMet"]), ("block", measure["blockMet"])) if not met]
        result = "FAIL " + ", ".join(failed) if failed else "PASS"
        table.append(
            f"| {record['difficulty'].title()} | {metric} | {ab['baseMs'][metric]:.4f} | {ab['headMs'][metric]:.4f} | "
            f"{measure['pooledCandidate']:+.4f} | {measure['pooledBound']:.4f} | "
            f"{measure['blockCandidate']:+.4f} | {measure['controlBound']:.4f} | {result} |"
        )
isolated = [
    "| Difficulty | Median (ms) | p95 (ms) | Median limit (ms) | Samples | Result |",
    "|---|---:|---:|---:|---:|---|",
]
for row in summary["isolated"]:
    s = row["ms"]
    assert row["met"]
    isolated.append(f"| {row['difficulty'].title()} | {s['median']:.4f} | {s['p95']:.4f} | {row['thresholdMedianMs']:.4f} | {s['n']:,} | PASS |")

stages = [
    "| Difficulty | Closing terms | Opening quote | Early funding | Crime resolution | B1 receipt | Closing terms check/build | Report assembly |",
    "|---|---|---:|---:|---:|---:|---:|---:|",
]
for row in outside["outside"]:
    values = [row["ms"][key]["median"] for key in (
        "openingQuote", "earlyFunding", "crimeResolution", "b1Receipt", "closingTerms", "reportAssembly"
    )]
    stage = "Rebuild" if row["rebuilt"] else "Reuse"
    stages.append("| " + " | ".join([row["difficulty"].title(), stage] + [f"{v:.4f}" for v in values]) + " |")

hold = f"""# R3.4 paired-performance HOLD

Correction 13 requires HOLD when either difficulty exceeds the Correction 8 item 3 paired rule. Normal misses the pooled median, the block median and the pooled p95. Easy misses the pooled median. The paired and isolated command exited 1 and the candidate-stage instrumentation command exited 0.

- Branch `feat/mansion-needs`, head `{head}`, tree `{tree}`, parent `{parent}`.
- Base `{base}`, tree `{base_tree}`. Candidate and base decoded the same original R2 v15 fixtures, with 100 NPCs and a full Mansion. [Normal fixture](perf/fixtures/normal-full-mansion-v15.json) | [Easy fixture](perf/fixtures/easy-full-mansion-v15.json)
- Owner T\u00e2n, verbatim, \u201c{approval}\u201d. The single R3.4 commit applies the two approved expectations. Full unit passed at that head, 3,602 tests in 168 files. [Correction 13](../../binding-plan-86bd6c1.md) | [Exact byte proof](approved-byte-proof.txt) | [Full unit log](full-unit-before-perf.txt)

## End Week paired result

All values are milliseconds. Each difficulty used 16 alternating AB/BA blocks, a matched A/A control, and 24 dispatches per side per block, yielding 384 samples per side per difficulty. The exact R2 rule uses pooled nearest-rank median and p95. Their candidate deltas must fit within the smaller of the absolute pooled A/A delta and Q87.5 of the absolute A/A block deltas. The signed candidate Q87.5 block delta must also fit the corresponding absolute A/A block bound. [Predeclared rule](perf/f3-rule.mjs) | [Runner](perf/measure-mansion-week.mjs)

{chr(10).join(table)}

Ports 4173 and 4174 were free. The CPU samples were 1% before the run and 2% after it. The wrapper held keep-awake through the end of instrumentation. The environment log captures the top processes, pre-run hashes, both commands, exit codes and timestamps. [Environment log](perf-first-environment.txt) | [Raw paired samples](perf/measurement-first/raw-paired.ndjson) | [Full statistics](perf/measurement-first/measurement-summary.json) | [Recomputed results](perf-raw-proof.txt)

## Isolated `runMansionWeek`

{chr(10).join(isolated)}

[Normal raw samples in ns](perf/measurement-first/normal-isolated-raw-ns.json) | [Easy raw samples in ns](perf/measurement-first/easy-isolated-raw-ns.json)

## Candidate stage diagnostics

Medians are in milliseconds, with 128 samples per scenario. Rebuild starts from the same corresponding R2 fixture with one valid Hall renewal departure. The measurements describe candidate stages outside `runMansionWeek`. [Stage statistics](perf/instrumentation-first/outside-summary.json) | [Normal reuse](perf/instrumentation-first/normal-reuse-outside-raw-ns.json) | [Normal rebuild](perf/instrumentation-first/normal-rebuilt-outside-raw-ns.json) | [Easy reuse](perf/instrumentation-first/easy-reuse-outside-raw-ns.json) | [Easy rebuild](perf/instrumentation-first/easy-rebuilt-outside-raw-ns.json)

{chr(10).join(stages)}

## Delivery status

The worktree is clean at the local candidate commit. The recorded paired failure is the threshold decision for this round. Gates 1\u20137, full smoke and the branch push are pending the owner's HOLD decision. [Delivery README](../README.md) | [SHA-256 index](../SHA256SUMS.txt)
"""
# Backquotes are markdown in the generated files.
hold = hold.replace("\\\x60", "\x60")
( here / "R3-PERF-HOLD.md").write_text(hold, encoding="utf-8", newline="\n")

inventory = json.loads((delivery.parent / "STEP0-byte-inventory.json").read_bytes())["existingByteChanges"]
rows = []
for entry in inventory:
    fname = Path(entry["path"]).name
    rows.append(f"| {fname}:{entry['line']} | {entry['reason']} | Correction 11 |")
rows.extend((
    "| catalog-golden.json | Exact 60-week golden. The parent replay matched the approved after-file SHA-256. | Correction 13 item 1 |",
    "| mansion-view.test.ts:30 | Exact Master Suite refusal copy. | Correction 13 item 2 |",
))
readme_path = delivery / "README.md"
past = readme_path.read_text(encoding="utf-8")
assert "\ufffd" not in past
_, _, history = past.partition("\n\n")
history = history.replace("**Current status \u2014 Correction 12 HOLD.**", "**Status at Correction 12 \u2014 golden HOLD.**", 1)
start = f"""# Mansion R3 delivery evidence

**Current status \u2014 R3.4 performance HOLD.** The approved golden and Suite assertion are committed, and full unit passed. The predeclared paired comparison exceeded its A/A control on both difficulties. Isolated `runMansionWeek` passed on both. [R3.4 HOLD and full result table](R3.4/R3-PERF-HOLD.md)

- Local branch `feat/mansion-needs`, head `{head}`, tree `{tree}`. Base `{base}`, tree `{base_tree}`.
- T\u00e2n, verbatim, \u201c{approval}\u201d. Binding plan SHA-256 `{plan_sha}`. [Correction 13](../binding-plan-86bd6c1.md)
- The exact-head full unit run exited 0 with 3,602 tests in 168 files. Correction 12 calibration remains 18/18 scored cells and 6/6 levy cases. Gates 1\u20137, full smoke and push are pending the paired-performance HOLD. [Full unit log](R3.4/full-unit-before-perf.txt) | [Calibration](correction-12/calibration-summary.md)

| Task | RED or pre-approval mismatch | Commit | GREEN or recorded outcome |
|---|---|---|---|
| R3.4 approved golden and Suite line | [Three golden mismatches and Suite line at 0a1b254](R3-pre-approval-unit-audit.txt) and [exact approved replay and delta at 5c517bd](correction-12/R3-GOLDEN-HOLD.md) | `{head}` | [Full unit at exact head](R3.4/full-unit-before-perf.txt), [exact byte proof](R3.4/approved-byte-proof.txt) |
| R3.4 paired and isolated performance | [Predeclared rule and environment](R3.4/perf-first-environment.txt) | `{head}` | [Paired HOLD, isolated PASS](R3.4/R3-PERF-HOLD.md), [raw re-scoring](R3.4/perf-raw-proof.txt) |

## Existing expectation changes

The twelve Correction 11 substitutions are listed in [the exact diff](existing-expectations.diff) and [the byte inventory](../STEP0-byte-inventory.json). The two Correction 13 changes are in [the approval commit diff](R3.4/correction-13-expectations.diff) with the [golden semantic path diff](correction-12/catalog-golden.semantic-diff.json) and [Suite line delta](correction-12/suite-refusal-proposed-delta.json). The exact-head proof checks all fourteen authorized changes, the 121 persistence pins and the original golden generator, timeouts, full comparison and mutation guard. [Scope and hash proof](R3.4/approved-byte-proof.txt)

| Existing expectation | Approved change | Approval |
|---|---|---|
{chr(10).join(rows)}

[SHA-256 index](SHA256SUMS.txt)

## Historical evidence at Correction 12

"""
start = start.replace("\\\x60", "\x60")
readme = start + history
for path, contents in ((here / "R3-PERF-HOLD.md", hold), (readme_path, readme)):
    assert approval in contents and "\ufffd" not in contents and "Duy?t" not in contents
    path.write_text(contents, encoding="utf-8", newline="\n")
