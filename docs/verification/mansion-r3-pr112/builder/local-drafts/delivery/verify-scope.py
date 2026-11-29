import hashlib
import json
from pathlib import Path
import subprocess

BASE = "ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb"
HERE = Path(__file__).resolve().parent
allowed_product = {
    "packages/core/src/data/mansion.json", "packages/core/src/index.ts",
    "packages/core/src/mansion/catalog.ts", "packages/core/src/mansion/effects.ts", "packages/core/src/mansion/invariants.ts",
    "packages/core/src/mansion/needs.ts", "packages/core/src/mansion/rules.ts",
    "packages/core/src/trial/acquisition-replay.ts", "packages/core/src/trial/types.ts",
    "packages/simulation/src/character-life-command.ts", "packages/simulation/src/crime-week.ts",
    "packages/simulation/src/mansion-command.ts", "packages/simulation/src/mansion-week.ts",
    "packages/simulation/src/npc-acquisition.ts", "packages/simulation/src/order-week.ts", "packages/simulation/src/tile-trial-week.ts",
    "packages/ui/src/CharacterLifeCharacters.svelte", "packages/ui/src/CharacterLifeCity.svelte",
    "packages/ui/src/RolePicker.svelte", "packages/ui/src/TileManagement.svelte", "packages/ui/src/NeedsPanel.svelte",
    "packages/ui/src/items-view.ts", "packages/ui/src/mansion-view.ts", "packages/ui/src/report-letters.ts",
    "packages/ui/src/society-view.ts", "scripts/mansion-calibration.ts",
}
def git(*args):
    return subprocess.check_output(["git", *args])
def sha(data):
    return hashlib.sha256(data).hexdigest()

inv = json.loads((HERE.parent / "STEP0-byte-inventory.json").read_bytes())
changes = {}
for entry in inv["existingByteChanges"]:
    changes.setdefault(entry["path"], []).append(entry)
for path, entries in changes.items():
    base = git("show", BASE + ":" + path)
    candidate = base
    for entry in entries:
        expect, replace = [entry[key].encode("utf-8") for key in ("before", "after")]
        assert candidate.count(expect) == 1, path
        if "offset" in entry:
            assert sha(base) == entry["beforeSha256"] and candidate.index(expect) == entry["offset"]
        candidate = candidate.replace(expect, replace, 1)
        if "afterSha256" in entry:
            assert sha(candidate) == entry["afterSha256"]
    assert candidate == git("show", "HEAD:" + path), path
    print(f"Exact {len(entries)} approved substitution(s): {path}")
for row in git("diff", "--name-status", BASE, "HEAD").decode().splitlines():
    status, path = row.split("\t", 1)
    if path in changes or path in allowed_product:
        assert status in ("A","M"), row
    else:
        assert status == "A" and (path.endswith(".test.ts") or path == "tests/e2e/mansion-needs.spec.ts"), row
for path in inv["persistenceFixturePins"] + inv["deferredExistingByteChanges"]:
    assert sha(git("show", "HEAD:" + path["path"])) == path["beforeSha256"], path
assert git("status", "--porcelain", "--untracked-files=all") == b""
(HERE / "existing-expectations.diff").write_bytes(git("diff", "--no-ext-diff", "--no-textconv", BASE, "HEAD", "--", *sorted(changes)))
print("All twelve approved substitutions reproduce the exact committed bytes. The deferred golden and 121 protected fixtures remain unchanged.")

