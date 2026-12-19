"""Haven mailbox push handler. Only new, explicitly routed reviews qualify."""
import os
import re
import subprocess
import sys
from pathlib import Path

box = Path("docs/codex-handoff")
branch = "docs/codex-handoff"


def git(*args):
    return subprocess.check_output(["git", *map(str, args)], text=True).strip()


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def select(before, event):
    git("merge-base", "--is-ancestor", before, event)
    git("merge-base", "--is-ancestor", event, "HEAD")
    tasks = box / "tasks"
    added = git("diff", "--name-only", "--diff-filter=A", before, event, "--", tasks).splitlines()
    newest = max((p for p in tasks.glob("TASK-*.md") if re.fullmatch(r"TASK-\d{2,}\.md", p.name)),
                 key=lambda p: int(p.stem[5:]), default=None)
    if not newest or str(newest) not in added or (box / "reports" / newest.name).exists():
        return
    if git("rev-parse", f"{event}:{newest}") != git("rev-parse", f"HEAD:{newest}"):
        return
    text = newest.read_text(encoding="utf8")
    if "- Launch: github-actions" not in text.splitlines():
        return
    require(re.findall(r"^- Launch: (.*)$", text, re.M) == ["github-actions"], "Ambiguous launch")
    require(re.findall(r"^- Kind: (\S+)", text, re.M) == ["review"], "Review only")
    require(text.startswith("# " + newest.stem + " "), "ID mismatch")
    heads = re.findall(r"^- (?:Head|Commit to inspect): `([a-f0-9]{40})`.*?tree `([a-f0-9]{40})`", text, re.M)
    require(len(heads) == 1, "Need one full SHA and tree")
    target, tree = heads[0]
    require(git("rev-parse", target + "^{tree}") == tree, "Tree mismatch")
    return newest.stem, target, tree


def main():
    event = os.environ["GITHUB_SHA"]
    item = select(os.environ["BEFORE"], event)
    if not item:
        print("Skipped stale, duplicate or unrouted task")
        return
    task, target, tree = item
    if sys.argv[1] == "select":
        git("checkout", "--detach", target)
        require(not Path("mailbox").exists(), "Reserved mailbox path")
        for name in ("README.md", f"tasks/{task}.md"):
            path = Path("mailbox") / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(git("show", f"{event}:{box}/{name}") + "\n", encoding="utf8")
        with open(os.environ["GITHUB_OUTPUT"], "a") as out:
            print(f"task={task}\ntarget={target}", file=out)
        return
    require(sys.argv[1] == "publish" and os.environ["TASK"] == task, "Unexpected task")
    report = os.environ["REPORT"].strip()
    require(len(report.encode()) < 90000 and "## Limits" in report, "Invalid report")
    require(all(value in report[:1500] for value in (task, target, tree, event)), "Header mismatch")
    require(re.fullmatch("VERDICT: (PASS|FAIL|HOLD)", report.splitlines()[-1]), "Invalid verdict")
    path = box / "reports" / (task + ".md")
    with path.open("x", encoding="utf8") as out:
        out.write(report + "\n")
    git("add", "--", path)
    git("-c", "user.name=github-actions[bot]", "-c",
        "user.email=41898282+github-actions[bot]@users.noreply.github.com",
        "commit", "-m", "Haven independent review " + task, "--", path)
    git("push", "origin", "HEAD:refs/heads/" + branch)
    git("fetch", "origin", branch)
    require(git("rev-parse", f"FETCH_HEAD:{path}") == git("rev-parse", f"HEAD:{path}"), "Verify remote")


if __name__ == "__main__":
    main()
