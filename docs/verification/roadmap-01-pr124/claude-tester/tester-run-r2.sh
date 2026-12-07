#!/usr/bin/env bash
# ROADMAP-01 PR #124 round 2 (docs only) Claude Tester at 33b7fb3 (owner: "Duyệt sửa cả 4").
# 0) detach the shared worktree at the PR head, npm ci, 1) gates 1-7 (run-gates-1to7-utc.sh).
# Local smoke N/A under AGENTS.md §6 (owner "B: ghi N/A theo §6"): cited from the PR CI run at this head.
# Rollback: git switch --detach <previous HEAD>; npm ci. Exit 7 = setup failed.
set -u
D=C:/Users/Admin/.t3/local-drafts/roadmap-01-pr124/claude-tester
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
HEAD_SHA=33b7fb3cf022a25b7ebb0a60a6c2b294682eed90; H=33b7fb3
cd "$WT" || exit 9
S=$D/setup-$H.txt
{
  echo "UTC start: $(date -u +%FT%TZ)"; echo "previous HEAD: $(git rev-parse HEAD) branch: $(git branch --show-current)"
  test -z "$(git status --porcelain)" || { echo "dirty tree, stop"; git status --short; exit 7; }
  git fetch origin && git switch --detach $HEAD_SHA && echo "HEAD now $(git rev-parse HEAD) tree $(git rev-parse HEAD^{tree})" || exit 7
  echo "===== npm ci ====="; npm ci; rc=$?; echo "===== exit=$rc ====="; [ $rc = 0 ] || exit 7
  echo "UTC end: $(date -u +%FT%TZ)"
} > $S 2>&1 || { tail -5 $S; exit 7; }
tail -3 $S
bash $D/run-gates-1to7-utc.sh > $D/gates-$H.txt 2>&1
grep -E '^===== UTC end|Tests  |passed \(|failed' $D/gates-$H.txt | tail -12
