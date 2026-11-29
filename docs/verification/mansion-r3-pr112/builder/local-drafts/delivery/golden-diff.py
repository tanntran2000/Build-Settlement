import hashlib
import json
from pathlib import Path
import subprocess

BASE = "ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb"
HERE = Path(__file__).resolve().parent
GOLDEN = "packages/simulation/src/__tests__/fixtures/catalog-golden.json"

def sha(data):
    return hashlib.sha256(data).hexdigest()

def git_blob(revision, path):
    return subprocess.check_output(["git", "show", f"{revision}:{path}"])

def unseal_records(name):
    records = json.loads((HERE / name).read_bytes())
    for record in records:
        record["session"] = json.loads(record["session"])
    return records

def semantic_diff(before, after, path=""):
    if type(before) is not type(after):
        return [{"path": path, "before": before, "after": after}]
    if isinstance(before, dict):
        leaves = []
        for key in sorted(set(before) | set(after)):
            item = path + "/" + key.replace("~", "~0").replace("/", "~1")
            if key not in before:
                leaves.append({"path": item, "operation": "add", "after": after[key]})
            elif key not in after:
                leaves.append({"path": item, "operation": "remove", "before": before[key]})
            else:
                leaves.extend(semantic_diff(before[key], after[key], item))
        return leaves
    if isinstance(before, list) and len(before) == len(after):
        return [leaf for i, (old, new) in enumerate(zip(before, after))
                for leaf in semantic_diff(old, new, f"{path}/{i}")]
    return [] if before == after else [{"path": path, "before": before, "after": after}]

if __name__ == "__main__":
    before_name = "catalog-golden.before.json"
    candidate = "catalog-golden.after.json"
    base_bytes = git_blob(BASE, GOLDEN)
    assert (HERE / before_name).read_bytes() == base_bytes
    assert (HERE / "catalog-golden.base-replay.json").read_bytes() == base_bytes
    assert (HERE / "catalog-golden.needs-off.json").read_bytes() == base_bytes
    assert (HERE / "catalog-golden.replica.json").read_bytes() == (HERE / candidate).read_bytes()
    assert Path(GOLDEN).read_bytes().replace(b"\r\n", b"\n") == base_bytes
    original = unseal_records(before_name)
    stress_only = unseal_records("catalog-golden.penalty-off.json")
    changed = unseal_records(candidate)
    output = {"baseCommit": BASE, "candidateCommit": subprocess.check_output(["git","rev-parse","HEAD"],text=True).strip(),
              "beforeSha256": sha(base_bytes), "afterSha256": sha((HERE / candidate).read_bytes()),
              "needsOffMatchesBefore": True, "candidateRepeatMatches": True, "scenarios": []}
    for old, no_penalty, new in zip(original, stress_only, changed, strict=True):
        assert old["seed"] == no_penalty["seed"] == new["seed"]
        needs_delta = semantic_diff(old, no_penalty)
        assert [leaf["path"] for leaf in needs_delta] == [
            "/session/state/player/character/emotions/stress", "/session/state/player/needs/arousal"
        ], needs_delta
        output["scenarios"].append({
            "seed": old["seed"], "needsAlone": needs_delta,
            "penaltyEffect": semantic_diff(no_penalty, new),
            "beforeToAfter": semantic_diff(old, new),
        })
    (HERE / "catalog-golden.semantic-diff.json").write_text(json.dumps(output, ensure_ascii=False, indent=2)+"\n", encoding="utf-8", newline="\n")
    for scenario in output["scenarios"]:
        print(scenario["seed"], len(scenario["needsAlone"]), len(scenario["penaltyEffect"]), len(scenario["beforeToAfter"]))
    print("Committed golden bytes reproduced by base replay and by candidate with Needs disabled.")

