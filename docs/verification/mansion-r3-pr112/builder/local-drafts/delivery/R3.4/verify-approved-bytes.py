import hashlib
import json
from pathlib import Path
import subprocess
import tarfile

BASE = "ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb"
PARENT = "5c517bd42dd8403cbaefd4480d4aeb601aa8c85e"
HEAD = "a47773e4ca7f01e3e61f3f33512e227d4e281361"
HERE = Path(__file__).resolve().parent
DELIVERY = HERE.parent
GOLDEN = "packages/simulation/src/__tests__/fixtures/catalog-golden.json"
SUITE = "packages/ui/src/__tests__/mansion-view.test.ts"

def git(*args):
    return subprocess.check_output(["git", *args])

def sha(data):
    return hashlib.sha256(data).hexdigest()

def blob(ref, path):
    return git("show", f"{ref}:{path}")

assert git("rev-parse", "HEAD").decode().strip() == HEAD
assert git("rev-parse", "HEAD^").decode().strip() == PARENT
assert git("status", "--porcelain", "--untracked-files=all") == b""
assert set(git("diff", "--name-only", PARENT, HEAD).decode().splitlines()) == {GOLDEN, SUITE}
print(f"Base: {BASE}; parent: {PARENT}; HEAD: {HEAD}; tree: {git('rev-parse', 'HEAD^{tree}').decode().strip()}")

inv = json.loads((DELIVERY.parent / "STEP0-byte-inventory.json").read_bytes())
changes = {}
for entry in inv["existingByteChanges"]:
    changes.setdefault(entry["path"], []).append(entry)
assert sum(map(len, changes.values())) == 12
for path, entries in changes.items():
    base = blob(BASE, path)
    candidate = base
    for entry in entries:
        before, after = [entry[key].encode("utf-8") for key in ("before", "after")]
        assert candidate.count(before) == 1, path
        if "offset" in entry:
            assert sha(base) == entry["beforeSha256"] and candidate.index(before) == entry["offset"]
        candidate = candidate.replace(before, after, 1)
        if "afterSha256" in entry:
            assert sha(candidate) == entry["afterSha256"]
    assert candidate == blob(HEAD, path), path
    print(f"Correction 11, exact {len(entries)} substitution(s): {path}")
pins = inv["persistenceFixturePins"]
for entry in pins:
    assert sha(blob(HEAD, entry["path"])) == entry["beforeSha256"], entry
print(f"All {len(pins)} protected persistence fixture pins match the baseline.")

hold = DELIVERY / "correction-12"
approved = (hold / "catalog-golden.after.json").read_bytes()
base_golden = blob(BASE, GOLDEN)
assert sha(base_golden) == "249db351cb41ed547f7512837678f21f3c6c2ffd4fda41b898ce304b39f4c677"
assert blob(PARENT, GOLDEN) == base_golden
assert sha(approved) == "2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1"
assert blob(HEAD, GOLDEN) == approved == Path(GOLDEN).read_bytes()
print(f"Correction 13 item 1: the golden changed from {sha(base_golden)} to {sha(approved)}.")
suite_delta = (hold / "suite-refusal-proposed-delta.json").read_bytes()
assert sha(suite_delta) == "c0a993c7ae039647b49f4066b030e9806833ed0e552be60470c0ae4930d66b01"
old_suite = blob(BASE, SUITE)
new_suite = blob(HEAD, SUITE)
assert old_suite == blob(PARENT, SUITE)
old_lines = old_suite.splitlines(keepends=True)
old_line = b"    ['room-1', 'This room is closed to moves.'],"
new_line = b"    ['room-1', 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.'],"
assert old_lines[29].rstrip(b"\r\n") == old_line
old_lines[29] = old_lines[29].replace(old_line, new_line)
assert new_suite == b"".join(old_lines)
assert sha(new_suite) == "221ef6159d6479809a402cdd5eb2dd8efcdf40c9b30c2aa687f45ee0383f4ca9"
print(f"Correction 13 item 2: only line 30 changed; test SHA-256 {sha(old_suite)} to {sha(new_suite)}.")
for path in ["packages/simulation/src/__tests__/catalog-golden.test.ts",
             "packages/simulation/src/__tests__/fixtures/make-catalog-golden.ts"]:
    assert blob(HEAD, path) == blob(BASE, path), path
    print(f"Unchanged from R2: {path}")
assert git("diff", "--name-only", PARENT, HEAD, "--", "packages/core/src/data/mansion.json") == b""
assert git("diff", "--no-ext-diff", "--no-textconv", BASE, HEAD, "--", *sorted(changes)) == (DELIVERY / "existing-expectations.diff").read_bytes()
(HERE / "correction-13-expectations.diff").write_bytes(git("diff", "--no-ext-diff", "--no-textconv", PARENT, HEAD, "--", GOLDEN, SUITE))

source = Path((DELIVERY / "R3-base-source-path.txt").read_text(encoding="utf-8-sig").strip())
archive = source.parent / "ac47c9c.tar"
archive_sha = "f55ed0d7dbd60ee8b1ac568f5ecd2befa7501a5173236f2f6e514103c3fefda6"
assert sha(archive.read_bytes()) == archive_sha
with tarfile.open(archive) as snapshot:
    assert snapshot.pax_headers["comment"] == BASE
    files = {member.name for member in snapshot if member.isfile()}
    assert files == {file.relative_to(source).as_posix() for file in source.rglob("*") if file.is_file()}
    for name in sorted(files):
        assert snapshot.extractfile(name).read() == (source / name).read_bytes(), name
print(f"Baseline archive verified against the exact {BASE} Git archive across {len(files)} extracted files; SHA-256 {archive_sha}.")
