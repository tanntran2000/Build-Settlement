import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

root = Path(__file__).resolve().parent
parent = "a47773e4ca7f01e3e61f3f33512e227d4e281361"
head = "eda80e703862a8b38eb4936526c9ba82ef7c52bf"
tree = "1adada14a1fa96ba494246f04c7297db99fce6db"
base = "ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb"
plan_sha = "723b4212ef40036559b8deaa2f9e920c453a841a29dbc865cc4f8ef5afd2f21e"
astra_sha = "91c7d907c71d16540d4d467016a7c8027b79fa674565f770d71e3c8d0eb05336"
raw = lambda p: p.read_bytes()
def sha(p):
    with p.open('rb') as fd:
        return hashlib.file_digest(fd,"sha256").hexdigest()
def save(p, text):
    p.write_text(text,encoding="utf-8",newline="\n")
assert sha(root.parent.parent/"binding-plan-967dc14.md")==plan_sha
assert sha(root.parent.parent/"astra-review/astra-round1.md")==astra_sha
assert subprocess.check_output(["git","status","--porcelain"]) == b""
assert subprocess.check_output(["git","rev-parse","HEAD","HEAD^{tree}"]).decode().splitlines() == [head,tree]
summary = json.loads(raw(root/"perf/measurement-first/measurement-summary.json"))
old = json.loads(raw(root.parent/"R3.4/perf/measurement-first/measurement-summary.json"))
assert summary["head"]==head and summary["headTree"]==tree and summary["base"]==base
assert summary["blockCount"]==16 and summary["dispatchesPerSidePerBlock"]==24
same_fixtures = all(
    all(n[key]==o[key] for key in ("fixtureSha256","hashA","hashB"))
    for n,o in zip(summary["paired"],old["paired"],strict=True)
)
assert same_fixtures
met=all(row["met"] for row in summary["paired"]+summary["isolated"])
env=(root/"perf-first-environment.txt").read_text(encoding="utf-8")
assert f"Paired and isolated exit: {int(not met)}" in env and "Instrumentation exit: 0" in env
assert "Listener count on ports 4173/4174: 0" in env and "Keep-awake enabled" in env and "Keep-awake released" in env
unit = (root/"focused-exact-head.txt").read_text(encoding="utf-8")
assert head in unit and tree in unit and "Exit: 0" in unit
ut=int(re.search(r"Tests\s+(\d+) passed", unit)[1])
proof = root / "scope-proof-raw.txt"
proof_raw = raw(proof)
scope = proof_raw.decode("utf-16") if proof_raw.startswith((b"\xff\xfe",b"\xfe\xff")) else proof_raw.decode("utf-8-sig")
save(proof,scope.replace("\r\n","\n"))
assert all(s in scope for s in (head, tree, "preserves all existing expectations", "121 protected persistence fixtures"))
assert "2 failed" in (root/"F1-F2-RED.txt").read_text(encoding="utf-8")
assert "1 failed" in (root/"F3-RED.txt").read_text(encoding="utf-8")
assert "3 passed" in (root/"F3-GREEN-first.txt").read_text(encoding="utf-8")
mutation_files = [
    "F4-mutation-unfunded-tavern-retry.txt",
    "F4-mutation-affection-first.txt",
    "F4-mutation-closing-count-first.txt",
    "F4-mutation-safe-money-first.txt",
    "F4-mutation-second-fatal-first.txt",
]
assert all("Verified 1 intended failure and restored" in (root/p).read_text(encoding="utf-8") for p in mutation_files)
table=[
    "| Difficulty | Metric | Base | Head | Pooled delta / limit | Block Q87.5 delta / limit | Result |",
    "|---|---|---:|---:|---|---|---|",
]
for row in summary["paired"]:
    for key,m in row["metrics"].items():
        fail = [s for s,b in (("pooled",m["pooledMet"]),("block",m["blockMet"])) if not b]
        outcome = "Missed "+", ".join(fail) if fail else "Passed"
        p=row["pooled"]
        table.append(f"| {row['difficulty'].title()} | {key} | {p['baseMs'][key]:.4f} | {p['headMs'][key]:.4f} | "
                     f"{m['pooledCandidate']:+.4f} / {m['pooledBound']:.4f} | {m['blockCandidate']:+.4f} / {m['controlBound']:.4f} | {outcome} |")
isolation = "\n".join(
    f"- {r['difficulty'].title()}: median {r['ms']['median']:.4f} ms, p95 {r['ms']['p95']:.4f} ms, "
    f"{r['ms']['n']:,} samples, limit {r['thresholdMedianMs']:.2f} ms, {'pass' if r['met'] else 'miss'}."
    for r in summary["isolated"]
)
verdict = ("**Paired and isolated performance passed at the correction head.** Exact-head gates and smoke follow."
           if met else "**HOLD.** Correction 16 requires owner adjudication of a new performance miss. Gates, full smoke and the push are pending.")
doc=f"""# Mansion R3 Astra round 1 fix

{verdict}

Owner T\u00e2n, verbatim, \u201cDuy\u1ec7t s\u1eeda c\u1ea3 4\u201d. This is review fix round 1 of 2. Binding plan SHA-256 {plan_sha}. Astra report SHA-256 {astra_sha}. [Binding Correction 16](../../binding-plan-967dc14.md) | [Astra F1\u2013F4](../../astra-review/astra-round1.md)

- Previous accepted head {parent}. Fix commit {head}, tree {tree}, branch feat/mansion-needs.
- Focused exact-head unit run passed {ut} tests. Three F3 browser cases and typecheck passed on the proposed implementation before commit. [Exact-head unit](focused-exact-head.txt) | [F3 browser GREEN](F3-GREEN-first.txt) | [Typecheck](focused-typecheck-first.txt)

| Finding | RED or mutation diagnostic | Fix at eda80e7 | GREEN |
|---|---|---|---|
| F1 \u00b7 lifelong acceptance in Suite | Original dispatch returned EXECUTION_ERROR after renewal, a second close and a portable round trip. [RED](F1-F2-RED.txt) | Permit a roleless lifelong incumbent during occupancy validation. Exercise both fresh-entry dispatches and the in-Suite staff-role refusal. | Atomic full-state comparison and exact portable round trip. [Unit](focused-exact-head.txt) |
| F2 \u00b7 one Wife death per acquisition week | Original codec returned success on the second imported death. [RED](F1-F2-RED.txt) | Count every died row before current-offer and earlier/imported proof branches. | Exact duplicate rejection on import and export. Single imported Wife and the sold/released ledger round-trip. [Unit](focused-exact-head.txt) |
| F3 \u00b7 post-grace Planning targets | At Stress 100 the Information dialog showed Security target 10 instead of 0. Stress 40 and the active-grace cases passed. [Browser RED](F3-RED.txt) | Information uses projected Order targets from the same weekly calculation for a nonzero stress penalty. TileManagement supplies a view copy of the city and keeps the command and storage session on the original city. | Exact repr of dispatch targets, three real browser cases, zero-penalty and city-only controls. [Unit](focused-exact-head.txt) | [Browser](F3-GREEN-first.txt) |
| F4 \u00b7 five dispatch boundaries | Every targeted mutation produced the intended assertion failure. [Mutation runner](probe-f4-mutations.py) | Adds fully staffed unfunded Tavern, funded Tavern plus 79/80 affection, closing-roster count, stress-driven safe Money threshold, and a second seeded fatal close. | [Unit](focused-exact-head.txt) |

F4 mutation evidence covers [funding](F4-mutation-unfunded-tavern-retry.txt), [79/80 affection](F4-mutation-affection-first.txt), [closing roster count](F4-mutation-closing-count-first.txt), [closing Security for safe Money](F4-mutation-safe-money-first.txt), and [the second fatal result](F4-mutation-second-fatal-first.txt). The first probe launcher selected no test because of CMD quoting. The retry called Vitest directly with the test name as an argv entry and verified the intended diff. Every probe restored its source bytes. The first focused unit run exposed an incorrect test fixture destination that had no beds. The rerun uses a seeded Bedroom and also checks admission from the Hall. [First focused log](focused-unit-first.txt) | [Corrected focused log](focused-unit-retry.txt)

There are zero changed existing expectations in Correction 16. F1\u2013F4 add cases and F4 adds two fixture-helper imports. All twelve Correction 11 substitutions, both Correction 13 blob hashes, 121 persistence pins and the Mansion catalog were checked. [Scope proof](scope-proof-raw.txt) | [Exact test additions and items above](correction-16-test-additions.diff) | [Earlier approved expectation record](../README.md)

## Exact-head performance

F2 adds a check to the roster proof called on the Wife-save path, so this round reran the rule even though the exact Normal and Easy benchmark output digests matched Correction 13. The same 100-NPC full-Mansion v15 fixtures, base {base}, 16 AB/BA blocks and 24 dispatches per side were used, with the original rule and runner hashes recorded before measurement. Times are milliseconds. [Environment and commands](perf-first-environment.txt) | [Original rule](perf/f3-rule.mjs) | [Full statistics](perf/measurement-first/measurement-summary.json) | [Raw paired samples](perf/measurement-first/raw-paired.ndjson) | [Raw sample verification](perf-raw-proof.txt)

{chr(10).join(table)}

{isolation}

[Normal isolated raw ns](perf/measurement-first/normal-isolated-raw-ns.json) | [Easy isolated raw ns](perf/measurement-first/easy-isolated-raw-ns.json) | [Instrumentation statistics](perf/instrumentation-first/outside-summary.json) | [SHA-256 index](SHA256SUMS.txt)
"""
doc=doc.replace("Exact repr of dispatch targets","Exact equality to dispatch targets")
doc=doc.replace("[Unit](focused-exact-head.txt) | [Browser](F3-GREEN-first.txt) |","[Unit](focused-exact-head.txt) and [browser](F3-GREEN-first.txt) |")
save(root/"README.md",doc)
manifest=root/"SHA256SUMS.txt"
paths=sorted((p for p in root.rglob("*") if p.is_file() and p!=manifest),key=lambda p:p.relative_to(root).as_posix())
save(manifest,"".join(f"{sha(p)}  {p.relative_to(root).as_posix()}\n" for p in paths))
for row,p in zip(manifest.read_text(encoding="utf-8").splitlines(),paths,strict=True):
    digest,rel=row.split("  ",1)
    assert root/rel==p and sha(p)==digest
assert "\ufffd" not in doc and "Duy\u1ec7t s\u1eeda c\u1ea3 4" in doc
for url in re.findall(r"\[[^\]\n]+\]\(([^)\n]+)\)",doc):
    assert (root/url).resolve().is_file(),url
print(f"Paired/isolated met = {met}. Evidence verified: {len(paths)} manifest entries, SHA-256 {sha(manifest)}.")
