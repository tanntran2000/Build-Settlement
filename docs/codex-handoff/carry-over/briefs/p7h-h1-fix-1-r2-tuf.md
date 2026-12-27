# P7-H PR H1, fix-1 round 2: the HOLD is lifted, same Builder thread "P7-H H1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Authority.** The HOLD of packet `ebdebc8d` was right. The owner (Tân) lifted it on 2026-12-27, verbatim: "Cho sửa test, làm tiếp". This covers a second correction of the starting state of the two-card test and the rest of fix-1.

**Your diagnosis is confirmed.** After End Week the Purse holds `robbery: { id: "home-robbery-w2", week: 2, excessMilli: 8750 }`. `canSpendMoney` keeps that part back, so the second Pay is refused. The game is right; only the starting state of the test is not.

## The correction, tried in the cloud, green on the start head

In "opens two per-woman cards after one Talk each at 98 and answers each independently":
- before End Week the Purse is `0`, not `30000`, so no robbery can happen;
- after `NEXT_WEEK` one more line, `expect(s.player.purse.robbery).toBeNull();`, then the Purse gets `30000` as you have it;
- every other line stays.

## Then

1. Go on from your uncommitted edits in `p6c-c1` with `p7h-h1-fix-1-tuf.md` (`5662ccbb`), from the RED commit to the push and the runs after it. All its rules stay.
2. The rest of your RED edits is accepted. With a trial of point 19 in the session guard alone, all your tests passed in the cloud except the 22 limits that also ask the detached rows, the three v21 references and `bonusCap`. So the detached rows need the call as well.
3. AGENTS §4 stays: if this test case fails again, HOLD.

Delivery as before in `carry-over/p7h-h1-local/fix-1/`; keep the HOLD files, add to them.
