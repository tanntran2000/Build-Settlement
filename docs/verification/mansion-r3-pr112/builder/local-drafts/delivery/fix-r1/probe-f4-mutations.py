import hashlib
from datetime import datetime, timezone
from pathlib import Path
import re
import subprocess
import sys

out = Path(__file__).resolve().parent
needs = "packages/simulation/src/__tests__/mansion-needs-week.test.ts"
roles = "packages/simulation/src/__tests__/mansion-intimate-roles.test.ts"

cases = [
    ("unfunded-tavern", needs, "F4 denies Tavern relief",
        "packages/simulation/src/tile-trial-week.ts",
        "mansion.tavernOperated = facilities.tavernLevels.length > 0;",
        "mansion.tavernOperated = facilities.tavernLevels.length > 0 || "
        "s.tiles.some(({ building }) => building?.typeId === 'tavern' && building.enabled && building.workers === 2);",
        ('-     "after": 20', '+     "after": 19')),
    ("affection", needs, "F4 combines funded Tavern relief",
        "packages/simulation/src/mansion-week.ts",
        "relationship.affection >= MANSION_CATALOG.calibration.lightReliefAffectionMin",
        "relationship.affection >= MANSION_CATALOG.calibration.lightReliefAffectionMin - 1",
        ('-     "after": 11', '+     "after": 10')),
    ("closing-count", needs, "F4 derives all qualifying intimate roles",
        "packages/simulation/src/mansion-week.ts",
        "lightRoles++;", "lightRoles = 1;",
        ('-     "after": 37', '+     "after": 39')),
    ("safe-money", needs, "F4 uses stressed closing Security",
        "packages/simulation/src/character-life-command.ts",
        "runHomeRobberyCheck(next, report.week,",
        "runHomeRobberyCheck({ ...next, city: { ...next.city, society: { ...next.city.society!, "
        "order: { ...next.city.society!.order, security: session.city.society!.order.security } } } }, report.week,",
        ('-   "robbery": {', '-     "excessMilli": 1250,', '-     "outcome": "pending",')),
    ("second-fatal", roles, "F4 a second fatal close falls normally",
        "packages/simulation/src/crime-week.ts",
        "if(wife){event.outcome='saved';report.wifeSaved=wife;}",
        "if(wife||s.world.week===3){event.outcome='saved';report.wifeSaved=wife;}",
        ('-     "outcome": "killed"', '+     "outcome": "saved"')),
]

def now():
    return datetime.now(timezone.utc).isoformat()

which = sys.argv[1] if len(sys.argv) > 1 else "all"
attempt = sys.argv[2] if len(sys.argv) > 2 else "first"
assert which in {"all", *(x[0] for x in cases)}
assert attempt in {"first", "retry"}
head = subprocess.check_output(["git","rev-parse","HEAD"],text=True).strip()
assert head == "a47773e4ca7f01e3e61f3f33512e227d4e281361"
for key, test, name, path, before, after, markers in cases:
    if which not in ("all",key):
        continue
    dest = out / f"F4-mutation-{key}-{attempt}.txt"
    original = Path(path).read_bytes()
    old, new = [s.encode("utf-8") for s in (before, after)]
    assert original.count(old) == 1, path
    assert not dest.exists(), dest
    command = ["node","node_modules/vitest/vitest.mjs","run",test,"-t",name]
    args = subprocess.list2cmdline(command)
    try:
        Path(path).write_bytes(original.replace(old,new,1))
        with dest.open("wb") as log:
            log.write((f"UTC start: {now()}\nHEAD: {head} (temporary standalone mutation on proposed fix)\n"
                       f"Mutation: {path}\nBefore: {before}\nAfter: {after}\nCommand: {args}\n").encode("utf-8"))
            log.flush()
            result = subprocess.run(command,stdout=log,stderr=subprocess.STDOUT)
            log.write(f"\nExit: {result.returncode}\nUTC end: {now()}\n".encode("utf-8"))
    finally:
        Path(path).write_bytes(original)
    text = re.sub(r"\x1b\[[0-?]*[ -/]*[@-~]","",dest.read_text(encoding="utf-8"))
    assert Path(path).read_bytes() == original
    assert result.returncode == 1, (key, result.returncode)
    assert "Tests  1 failed" in text and f" > {name}" in text, key
    for marker in markers:
        assert marker in text, (key, marker)
    with dest.open("a", encoding="utf-8",newline="\n") as log:
        log.write(f"Verified 1 intended failure and restored {path}, SHA-256 {hashlib.sha256(original).hexdigest()}.\n")
    print(f"{key}: killed, exact assertion diff verified, source restored",flush=True)
