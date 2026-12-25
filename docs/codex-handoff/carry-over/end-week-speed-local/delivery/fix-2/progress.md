# End Week speed fix-2 ledger

Plan: c5c417e6fb7dd4efec77a77a514973d12ac90254, Correction 2; TASK-50: 23840f20.
Authority under AGENTS §4: Tân, “Sửa tận gốc PR 164”.
Correction 2 point 4 specifically authorizes the S_F02 update as well as the first-release clone assertion; no other existing test changes.
Only the two entry files return to exact main text. Optional product files will remain unchanged unless a real need is found. No fast copier selection or new command entry is introduced.
Delivery only in this fix-2 directory; other checkouts and previous deliveries remain untouched.
red: exit 1, full output in red.txt.
RED committed: cbcc1b4530946afbb6e30b51c740bdeb8e1f4273, tree 5f0451074aa5aaa9f074b42e0d11e147c75c065f.
Restored both entry files from main Git objects with normal checkout; git diff main -- both files is empty, exit 0.
focused: exit 0, full output in focused.txt.
core-simulation: exit 0, full output in core-simulation.txt.
Gate 1: exit 0.
Gate 2: exit 0.
Gate 3: exit 0.
Gate 4: exit 0.
Gate 5: exit 0.
Gate 6: exit 0.
Gate 7: exit 0.
Pushed immediately after gates: 5d60c358b847333ffe2fbc00851ba5b1e6974f41, tree bd36d552a4ab4ccf2e0977bda6fe51d5f605638c, remote verified.
Pushed-head copyData audit PASS: four direct production sites, two recursive sites, all test sites listed, plus three UI projection snapshot origins. Both restored entry files have an empty diff from main.
Timing 1: exit 0, medians 25.064, 26.137, 33.640 ms; hashes equal main baseline.
Timing 2: exit 0, medians 24.842, 25.740, 33.081 ms; hashes equal main baseline.
Fix-2 Builder delivery complete at 5d60c358b847333ffe2fbc00851ba5b1e6974f41; caller audit PASS; all result hashes equal; 20% local criterion met: false.
