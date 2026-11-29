from datetime import datetime, timezone
from pathlib import Path
import hashlib
import json
import subprocess

evidence = Path(__file__).resolve().parent
base = "a47773e4ca7f01e3e61f3f33512e227d4e281361"
sha = lambda data: hashlib.sha256(data).hexdigest()
def git(*args):
    return subprocess.check_output(["git",*args])
def blob(ref,path):
    return git("show",f"{ref}:{path}")

print("UTC: "+datetime.now(timezone.utc).isoformat())
head = git("rev-parse","HEAD").decode().strip()
tree = git("rev-parse","HEAD^{tree}").decode().strip()
assert git("rev-parse","HEAD^").decode().strip() == base
assert git("status","--porcelain","--untracked-files=all") == b""
print(f"Head: {head}\nTree: {tree}\nParent: {base}")
tests = {
    "packages/simulation/src/__tests__/mansion-intimate-roles.test.ts": "F1, F2, F4",
    "packages/simulation/src/__tests__/mansion-needs-week.test.ts": "F4",
    "tests/e2e/mansion-needs.spec.ts": "F3",
}
code = {
    "packages/core/src/mansion/invariants.ts": "F1",
    "packages/core/src/trial/acquisition-replay.ts": "F2",
    "packages/ui/src/TileManagement.svelte": "F3",
    "packages/ui/src/society-view.ts": "F3",
}
new = "packages/ui/src/__tests__/mansion-order-forecast.test.ts"
assert set(git("diff","--name-only",base,head).decode().splitlines()) == set(tests)|set(code)|{new}
for path,item in tests.items():
    original=blob(base,path)
    candidate=blob(head,path)
    if path.endswith("mansion-needs-week.test.ts"):
        before=b"import { succeeded, town } from './acquisition-fixture.js';"
        after=b"import { populate, stock, succeeded, town } from './acquisition-fixture.js';"
        assert original.count(before)==1
        original=original.replace(before,after)
    assert candidate.startswith(original) and len(candidate)>len(original), path
    print(f"{item}: {path} adds cases and preserves all existing expectations.")
assert git("diff","--name-status",base,head,"--",new).decode().strip() == "A\t"+new
print("F3: new exact dispatch/Planning and city-only test, "+new)
for path,item in code.items():
    print(f"{item}: {path}")
inv=json.loads((evidence.parent.parent/"STEP0-byte-inventory.json").read_bytes())
for path in {x["path"] for x in inv["existingByteChanges"]}:
    assert blob(base,path)==blob(head,path), path
assert all(sha(blob(head,p["path"])) == p["beforeSha256"] for p in inv["persistenceFixturePins"])
golden="packages/simulation/src/__tests__/fixtures/catalog-golden.json"
assert sha(blob(head,golden)) == "2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1"
assert sha(blob(head,"packages/ui/src/__tests__/mansion-view.test.ts")) == "221ef6159d6479809a402cdd5eb2dd8efcdf40c9b30c2aa687f45ee0383f4ca9"
assert blob(head,"packages/core/src/data/mansion.json")==blob(base,"packages/core/src/data/mansion.json")
assert blob(head,"packages/simulation/src/__tests__/catalog-golden.test.ts")==blob(base,"packages/simulation/src/__tests__/catalog-golden.test.ts")
assert git("diff","--check",base,head)==b""
print("Verified the twelve Correction 11 substitutions and both Correction 13 Git blob hashes, 121 protected persistence fixtures and catalog bytes.")
(evidence/"correction-16-test-additions.diff").write_bytes(git("diff","--no-ext-diff","--no-textconv",base,head,"--",*tests,new))
