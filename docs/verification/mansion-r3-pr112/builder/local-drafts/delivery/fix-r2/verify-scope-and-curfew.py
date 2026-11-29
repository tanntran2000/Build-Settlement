from datetime import datetime, timezone
from pathlib import Path
import hashlib
import json
import subprocess

here=Path(__file__).resolve().parent
delivery=here.parent
drafts=delivery.parent
parent="eda80e703862a8b38eb4936526c9ba82ef7c52bf"
parent_tree="1adada14a1fa96ba494246f04c7297db99fce6db"
head="238712456afa98c4cb9aff5925f264162e59ca58"
tree="2809ad0ecab5d01de194ce1ee618cc97c5558f07"
plan_sha="16132239ca2133a2a22c23c49ca7865be548ece2acb28633fb21fcb308bbc7d1"
review_sha="a903766d4040a68a92f400389449abbcdd2693e8293a7bb9318ba1911798724b"
sha=lambda data: hashlib.sha256(data).hexdigest()
def git(*args):
    return subprocess.check_output(["git",*args])
def blob(ref,path):
    return git("show",ref+":"+path)
def proof(path):
    data=(here/path).read_text(encoding="utf-8")
    assert "Exit: 0" in data
    return [json.loads(row) for row in data.splitlines() if row.startswith("{")]

assert sha((drafts/"binding-plan-90b9d6b.md").read_bytes()) == plan_sha
assert sha((drafts/"astra-review/astra-round2.md").read_bytes()) == review_sha
assert git("rev-parse","HEAD","HEAD^{tree}","HEAD^","origin/feat/mansion-needs").decode().splitlines()==[head,tree,parent,parent]
assert git("status","--porcelain","--untracked-files=all")==b""
product="packages/ui/src/society-view.ts"
test="packages/ui/src/__tests__/mansion-order-forecast.test.ts"
assert set(git("diff","--name-only",parent,head).decode().splitlines())=={product,test}
old_product=blob(parent,product)
guard=b"  if (penalty === 0) return city;\n"
assert old_product.count(guard)==1 and old_product.replace(guard,b"",1)==blob(head,product)
old_test=blob(parent,test)
new_test=blob(head,test)
expected_prefix=old_test.replace(
    b"import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT } from '@haven/core';",
    b"import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, mansionPlanningEffects } from '@haven/core';",
).replace(
    b"import { orderRows, planningOrderCity } from '../society-view.js';",
    b"import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';\n"
    b"import { stock, succeeded, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';\n"
    b"import { orderRows, planningOrderCity } from '../society-view.js';",
)
assert new_test.startswith(expected_prefix) and len(new_test)>len(expected_prefix)
assert git("diff","--check",parent,head)==b""
for path,expected in [
    ("packages/simulation/src/__tests__/fixtures/catalog-golden.json","2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1"),
    ("packages/ui/src/__tests__/mansion-view.test.ts","221ef6159d6479809a402cdd5eb2dd8efcdf40c9b30c2aa687f45ee0383f4ca9"),
]:
    assert sha(blob(head,path))==expected
assert blob(head,"packages/core/src/data/mansion.json")==blob(parent,"packages/core/src/data/mansion.json")
print(f"Scope and byte proof UTC {datetime.now(timezone.utc).isoformat()}\nParent {parent} tree {parent_tree}\nHead {head} tree {tree}")
print("Exactly two UI paths changed. Production is the removal of the zero-penalty return. Existing test assertions are preserved byte for byte, and four Curfew cases are appended.")
print("Simulation, catalog, golden and all approved expectation paths retain the accepted Git blobs. End Week work is unchanged.")
old=proof("curfew-probe-base.txt")
new=proof("curfew-probe-exact-head.txt")
def target_tuple(values):
    return tuple(values[key] for key in ("security","crime","authority"))
def rows_tuple(rows):
    return tuple(row["target"] for row in rows)
lines=[
    "| Opening Stress | Planning at eda80e7 | Planning at 2387124 | End Week targets |",
    "|---:|---|---|---|",
]
for before,after,stress,expected in zip(old,new,(40,45,46,100),((20,0,50),(20,0,50),(19,0,49),(10,0,40)),strict=True):
    assert before["stress"]==after["stress"]==stress
    assert before["endWeek"]==after["endWeek"]
    assert rows_tuple(after["planning"])==target_tuple(after["endWeek"])==expected
    assert before["cityOnly"]==after["cityOnly"]
    assert rows_tuple(after["cityOnly"])==(10,0,50)
    assert before["cityOnlyEndWeek"]==after["cityOnlyEndWeek"]
    assert target_tuple(after["cityOnlyEndWeek"])==(20,0,50)
    assert before["laws"]==after["laws"]==["curfew"]
    marks=[" / ".join(map(str,seq)) for seq in (rows_tuple(before["planning"]),rows_tuple(after["planning"]),expected)]
    lines.append(f"| {stress} | {' | '.join(marks)} |")
print("Verified all four Character Life rows, city-only Planning and city-only End Week across the two heads.")
red=(here/"F3-curfew-RED.txt").read_text(encoding="utf-8")
green=(here/"F3-curfew-GREEN-precommit.txt").read_text(encoding="utf-8")
assert parent in red and "2 failed | 5 passed (7)" in red and "Exit: 1" in red
assert "15 passed (15)" in green and "Exit: 0" in green
(here/"correction-18-test-additions.diff").write_bytes(git("diff","--no-ext-diff","--no-textconv",parent,head,"--",test))
doc=f"""# Mansion R3 Astra round 2 fix

Owner T\u00e2n, verbatim, \u201cS\u1eeda theo A\u201d. This is review fix round 2 of 2. Binding plan SHA-256 {plan_sha}. Astra report SHA-256 {review_sha}. [Correction 18](../../binding-plan-90b9d6b.md) | [Round 2 finding](../../astra-review/astra-round2.md)

- Parent {parent}, tree {parent_tree}. Fix commit {head}, tree {tree}.
- Scope is two UI paths. The Character Life Information view runs the existing weekly projection on its draft city at zero penalty as it does for positive penalties. The projection inherits the closing-week grace rules, funded law terms and target offsets. End Week dispatch keeps the existing simulation and report code. R-026 stays open under Correction 17. [Exact scope and byte proof](scope-and-curfew-proof.txt) | [Review round 1 R-026 evidence](../fix-r1/README.md)

| Finding | RED at eda80e7 | Fix | GREEN |
|---|---|---|---|
| F3 P2 | At opening Stress 40 and 45, Planning showed Security 10 versus End Week 20. The other five cases passed, including the no-law and grace controls. [Exact RED log](F3-curfew-RED.txt) | Remove the zero-penalty early return from Character Life Planning. | 15 focused tests passed on the proposed code. The exact-head probe matched all four Curfew target rows and preserved the input portable bytes. [Focused GREEN](F3-curfew-GREEN-precommit.txt) | [Exact-head probe](curfew-probe-exact-head.txt) |

## Curfew targets

All values are Security / Crime / Authority. The test builds and staffs Town Hall, enacts Curfew through the Free pay lobby, exports and imports the Character Life state, then checks Planning and dispatch on that same imported state. [Base probe](curfew-probe-base.txt) | [Exact-head probe](curfew-probe-exact-head.txt)

{chr(10).join(lines)}

Correction 18 items 1 and 2 add four exact assertions for a law save. The two zero-penalty rows now show Security 20. The original seed-42 no-law rows and city-only controls are preserved. Existing expectation changes in this commit: zero. The prior catalog, golden and approved expectation paths have identical Git blobs. [Test additions](correction-18-test-additions.diff)

## City-only finding

The city-only forecast also omits law terms. Its fallback calls orderFacts without funded law terms. On the imported Curfew city, the forecast shows 10 / 0 / 50, and city-only End Week with Curfew in force reports 20 / 0 / 50. Both values reproduced at both heads. Correction 18 item 3 keeps this path report-only. [Base comparison](curfew-probe-base.txt) | [After comparison](curfew-probe-exact-head.txt)
"""
doc=doc.replace("[Focused GREEN](F3-curfew-GREEN-precommit.txt) | [Exact-head probe](curfew-probe-exact-head.txt) |",
                "[Focused GREEN](F3-curfew-GREEN-precommit.txt) and [exact-head probe](curfew-probe-exact-head.txt) |")
(here/"README.md").write_text(doc,encoding="utf-8",newline="\n")

runner=(delivery/"fix-r1/run-exact-head-gates.ps1").read_text(encoding="utf-8")
runner=runner.replace(parent,head).replace(parent_tree,tree).replace("Correction 17","Correction 18")
runner=runner.replace("        Cpu-Sample 'before smoke'", """        Record "[$(Utc)] Allow post-build I/O to settle before smoke."
        Start-Sleep -Seconds 10
        Cpu-Sample 'before smoke'""")
(here/"run-exact-head-gates.ps1").write_text(runner,encoding="utf-8",newline="\n")
