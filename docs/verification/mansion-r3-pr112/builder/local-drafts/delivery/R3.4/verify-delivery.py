import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")
delivery = Path(r"C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery")
r34 = delivery / "R3.4"
head = "a47773e4ca7f01e3e61f3f33512e227d4e281361"
tree = "dffc95743124881560bb4133089cd6cb5143d4f0"
branch = "feat/mansion-needs"
ref = f"refs/heads/{branch}"
gates = [
    ("Gate 1", "git diff --check origin/main...HEAD"),
    ("Gate 2", "npm run lint"),
    ("Gate 3", "npm run typecheck"),
    ("Gate 4", "npm run check:architecture"),
    ("Gate 5", "npm run test:architecture"),
    ("Gate 6", "npm test"),
    ("Gate 7", "npm run build"),
    ("Smoke", "npm run test:smoke"),
]
action, attempt = sys.argv[1:3]
assert attempt in ("first","retry")
log = r34 / f"exact-head-gates-{attempt}.txt"
gate_log = log.read_text(encoding="utf-8")
assert all(s in gate_log for s in (
    f"HEAD: {head}",f"Tree: {tree}",f"Branch: {branch}", "Listener count on ports 4173/4174: 0",
    "Listener count before smoke on ports 4173/4174: 0", "Windows keep-awake enabled", "Windows keep-awake released.",
    "Host CPU at gate start:", "Top processes at gate start:", "Host CPU before smoke:", "Top processes before smoke:",
))
starts = list(re.finditer(r"^\[(.*?)Z\] (Gate [1-7]|Smoke) \| (.+)$",gate_log,re.M))
ends = list(re.finditer(r"^\[(.*?)Z\] (Gate [1-7]|Smoke) exit (\d+)$",gate_log,re.M))
assert [(m[2],m[3]) for m in starts] == gates
assert [(m[2],m[3]) for m in ends] == [(name,"0") for name,_ in gates]
assert all(starts[i].start() < ends[i].start() < starts[i+1].start() for i in range(7))
assert ends[6].end() < gate_log.index("CI=1 set in gate shell.") < starts[7].start() < ends[7].start()
def get(pattern,text):
    match=re.search(pattern,text,re.M)
    assert match, pattern
    return match
architecture = gate_log[starts[4].end():ends[4].start()]
arch_total = int(get(r"^[^\n]*\btests (\d+)\s*$",architecture)[1])
assert int(get(r"^[^\n]*\bpass (\d+)\s*$",architecture)[1]) == arch_total
assert int(get(r"^[^\n]*\bfail (\d+)\s*$",architecture)[1]) == 0
unit = gate_log[starts[5].end():ends[5].start()]
unit_total, unit_denom = map(lambda s: int(s.replace(',', '')),get(r"^\s*Tests\s+([\d,]+) passed \(([\d,]+)\)\s*$",unit).groups())
unit_files = int(get(r"^\s*Test Files\s+(\d+) passed \(\d+\)\s*$",unit)[1])
assert unit_total == unit_denom
smoke = gate_log[starts[7].end():ends[7].start()]
smoke_total, workers = map(int,get(r"^Running (\d+) tests? using (\d+) workers?",smoke).groups())
match = get(r"^\s*(\d+) passed \((.+)\)\s*$", smoke)
assert int(match[1]) == smoke_total and workers == 1
assert re.search(r"^\s*\d+ (failed|skipped|flaky)\b",smoke,re.M) is None
totals = {"head":head,"tree":tree,"architecture":arch_total,"unit":unit_total,"unitFiles":unit_files,
          "smoke":smoke_total,"smokeDuration":match[2],"smokeWorkers":workers, "gateLog":log.name,
          "commands":[{"name":m[2],"command":m[3],"startUtc":m[1]+"Z","exit":int(n[3]),"endUtc":n[1]+"Z"}
              for m,n in zip(starts,ends,strict=True)]}
def git(*args):
    return subprocess.check_output(["git",*args])
assert git("rev-parse","HEAD","HEAD^{tree}").decode().splitlines() == [head,tree]
assert git("branch","--show-current").decode().strip() == branch
assert git("status","--porcelain","--untracked-files=all") == b""
blobs = {
    "packages/simulation/src/__tests__/fixtures/catalog-golden.json":"2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1",
    "packages/ui/src/__tests__/mansion-view.test.ts":"221ef6159d6479809a402cdd5eb2dd8efcdf40c9b30c2aa687f45ee0383f4ca9",
}
for path,expected in blobs.items():
    assert hashlib.sha256(git("show","HEAD:"+path)).hexdigest() == expected
print(json.dumps(totals,ensure_ascii=False))
if action == "verify":
    (r34/"exact-head-gate-summary.json").write_text(json.dumps(totals,indent=2)+"\n",encoding="utf-8",newline="\n")
    sys.exit(0)
assert action == "seal"
push = r34 / f"regular-push-{sys.argv[3]}.txt"
push_log = push.read_text(encoding="utf-8")
assert f"{head}\t{ref}" in push_log
assert "Push exit: 0" in push_log and "Remote ref lookup exit: 0" in push_log
with (r34/"exact-head-gate-summary.json").open(encoding="utf-8") as f:
    assert json.load(f)==totals

def append_status(path, marker, text):
    previous=path.read_text(encoding="utf-8")
    if marker in previous:
        assert text in previous
        return
    heading, _, history = previous.partition("\n\n")
    path.write_text(heading+"\n\n"+text+history,encoding="utf-8",newline="\n")
top = f"""## Exact-head delivery complete

Branch feat/mansion-needs was pushed to origin and its remote ref resolves to {head}. Tree {tree}. [Push and remote ref proof](R3.4/{push.name})

| Verification | Exact-head result |
|---|---|
| Gates 1\u20137 | 7 passed |
| Architecture | {arch_total:,} passed |
| Unit | {unit_total:,} passed in {unit_files:,} files |
| Full smoke | {smoke_total:,} passed in {totals['smokeDuration']}, CI=1, 1 worker |

The gate log records UTC start and end times, exit codes, full command output, host CPU, top processes, free ports 4173/4174 and Windows keep-awake through the smoke run. [Full gate and smoke log](R3.4/{log.name}) | [Test summary](R3.4/exact-head-gate-summary.json) | [Runner](R3.4/run-exact-head-gates.ps1)

R-026 remains open under Correction 15. The earlier paired miss is recorded with the owner's acceptance for this head. The existing expectation changes and approving corrections follow the task history below.

"""
append_status(delivery/"README.md","## Exact-head delivery complete",top)
highlight=f"""**Current status \u2014 Correction 15 delivery complete.** Owner T\u00e2n, verbatim, \u201cCh\u1ea5p nh\u1eadn, \u0111i ti\u1ebfp\u201d. Head {head}, tree {tree}, remote feat/mansion-needs verified. Seven gates passed, including {arch_total:,} architecture tests and {unit_total:,} unit tests. The CI=1 full smoke passed with {smoke_total:,} tests. [Gate and smoke log]({log.name}) | [Push proof]({push.name}) | [R-026 open evidence](../README.md#r-026--open)

"""
path=r34/"README.md"
previous=path.read_text(encoding="utf-8")
previous=previous.replace("**Current status \u2014 Correction 14 HOLD, perf fix round 1 of 2.**","**Status at Correction 14 \u2014 attribution HOLD.**",1)
path.write_text(previous,encoding="utf-8",newline="\n")
append_status(path,"**Current status \u2014 Correction 15 delivery complete.**",highlight)
def sha(path):
    with path.open("rb") as file:
        return hashlib.file_digest(file,"sha256").hexdigest()
for folder in (r34,delivery):
    manifest=folder/"SHA256SUMS.txt"
    paths=sorted((p for p in folder.rglob("*") if p.is_file() and p!=manifest),key=lambda p:p.relative_to(folder).as_posix())
    manifest.write_text("".join(f"{sha(p)}  {p.relative_to(folder).as_posix()}\n" for p in paths),encoding="utf-8",newline="\n")
    for row,p in zip(manifest.read_text(encoding="utf-8").splitlines(),paths,strict=True):
        digest, relative=row.split("  ",1)
        assert p==folder/relative and sha(p)==digest
    print(f"{manifest}: {len(paths)} files verified, SHA-256 {sha(manifest)}.")
for p in (delivery/"README.md",r34/"README.md"):
    text=p.read_text(encoding="utf-8")
    assert "Ch\u1ea5p nh\u1eadn, \u0111i ti\u1ebfp" in text and "\ufffd" not in text
    for url in re.findall(r"\[[^\]\n]+\]\(([^)\n]+)\)",text):
        if not url.startswith("http"):
            assert (p.parent/url.partition("#")[0]).resolve().is_file(), (p,url)
