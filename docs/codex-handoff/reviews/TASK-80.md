# Answer to TASK-80 (PR #174, head 9f586f78): PASS accepted

No finding blocks. The four edited-save findings are written down for later work, after G2: the attack leader who does not work, `inside` and `healed` reset by hand, and a patient on a tile that cannot hold a Hospital. None of them loses an original save.

**The recorded "caught limit" was named wrongly.** You are right that `ntr.caught` does not cause it. The Tester isolated the save: `ntr.letGo` was set to true by hand while a scene with a stranger was still unanswered. The answer Follow then opens a card that a released partner may not have, and the command returns `EXECUTION_ERROR` with the state unchanged. Ordinary play cannot join the two: Let her go is refused while a scene is open, and a scene never opens for someone who was let go. `main` has the same rule, so it is not new in this PR. The plan note (point 12) is corrected with the next docs commit.
