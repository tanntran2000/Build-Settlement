# Correction 12 calibration

Commit `5c517bd42dd8403cbaefd4480d4aeb601aa8c85e` · tested tree `f837426217a47e311ace84833bffe62dbf2c1536`.

Gold values are averages over W20–40, scaled per 100 residents, at zero levy. The approved Bad score uses first unpaid upkeep and shows literal zero Gold separately.

| Run | Concubine Arousal relief | Easy Average seed 2028 net Gold | Misses |
|---|---:|---:|---|
| Current catalog | 65 | 4.051048 | 2028/easy/average: net-gold |
| Retune 1 | 33 | 4.014476 | 2028/easy/average: net-gold |
| Retune 2 | 29 | 3.968762 | 0 |

The target offset removes the collapse caused by subtracting after drift. The current catalog recovered Average Authority before the scoring window. Retune 2 gives a fitted Concubine 43 Arousal relief at zero Lust, extending recovery through more of that window and bringing net Gold within the approved range. Direct stress relief stays at 5.

| Seed | Difficulty | Style | Closes | Net Gold | Gross Gold | First unpaid | First zero | First Fucktoy | First Concubine | First stress ≥40 | Max stress W9–40 | Comfort misses |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2026 | normal | good | 40 | 4.413476 | 26.311571 | — | — | 8 | 20 | — | 3 | 0 |
| 2026 | normal | average | 40 | -0.855286 | 23.097095 | — | — | — | 16 | 12 | 79 | 0 |
| 2026 | normal | bad | 40 | -0.158667 | 21.293714 | 9 | — | — | — | 12 | 100 | 0 |
| 2026 | easy | good | 40 | 9.864810 | 28.101571 | — | — | 8 | 20 | — | 3 | 0 |
| 2026 | easy | average | 40 | 2.968762 | 23.241143 | — | — | — | 16 | 12 | 79 | 0 |
| 2026 | easy | bad | 40 | -0.048000 | 21.293714 | 18 | — | — | — | 12 | 100 | 0 |
| 2027 | normal | good | 40 | 4.413476 | 26.311571 | — | — | 8 | 20 | — | 3 | 0 |
| 2027 | normal | average | 40 | -0.855286 | 23.097095 | — | — | — | 16 | 12 | 79 | 0 |
| 2027 | normal | bad | 40 | -0.158667 | 21.293714 | 9 | — | — | — | 12 | 100 | 0 |
| 2027 | easy | good | 40 | 9.864810 | 28.101571 | — | — | 8 | 20 | — | 3 | 0 |
| 2027 | easy | average | 40 | 2.968762 | 23.241143 | — | — | — | 16 | 12 | 79 | 0 |
| 2027 | easy | bad | 40 | -0.009143 | 21.293714 | 18 | — | — | — | 12 | 100 | 0 |
| 2028 | normal | good | 40 | 4.413476 | 26.311571 | — | — | 8 | 20 | — | 3 | 0 |
| 2028 | normal | average | 40 | 0.144714 | 23.097095 | — | — | — | 16 | 12 | 79 | 0 |
| 2028 | normal | bad | 40 | -0.158667 | 21.293714 | 9 | — | — | — | 12 | 100 | 0 |
| 2028 | easy | good | 40 | 9.864810 | 28.101571 | — | — | 8 | 20 | — | 3 | 0 |
| 2028 | easy | average | 40 | 3.968762 | 23.241143 | — | — | — | 16 | 12 | 79 | 0 |
| 2028 | easy | bad | 40 | -0.048000 | 21.293714 | 18 | — | — | — | 12 | 100 | 0 |

| Seed | Difficulty | First 15 Money | Allowed window | Closes | Result |
|---|---|---:|---:|---:|---|
| 2026 | normal | 12 | 10–15 | 40 | Met |
| 2026 | easy | 6 | 5–8 | 40 | Met |
| 2027 | normal | 12 | 10–15 | 40 | Met |
| 2027 | easy | 6 | 5–8 | 40 | Met |
| 2028 | normal | 12 | 10–15 | 40 | Met |
| 2028 | easy | 6 | 5–8 | 40 | Met |

Good closes have a maximum stress of 3 in W9–40. All Good role milestones remain W8 and W20. Bad reaches stress 40 in W12. First unpaid occurs W9 on Normal and W18 on Easy. No Bad cell reaches literal zero Gold in 40 weeks.

Raw rows and commands in [current catalog](calibration-current.json), [retune 1](calibration-retune-1.json) and [retune 2](calibration-retune-2.json). [Final six levy cases](money-pace-retune-2.json)
