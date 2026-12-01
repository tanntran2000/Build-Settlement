# R4 calibration at d258eb88db2ac589423169f1ec18bf3f8b22cb66

Primary: Good/Average/Bad x Normal/Easy x seeds2026-2028 x40weeks. Net/gross are per100 residents, mean weeks20-40, in Gold/week. No retune.

| Seed | Difficulty | Style | Net Gold | Gross Gold | First unpaid | Misses |
|---|---|---|---:|---:|---:|---|
| 2026 | normal | good | 4.413476190476 | 26.311571428571 | None | [] |
| 2026 | normal | average | -0.855285714286 | 23.097095238095 | None | [] |
| 2026 | normal | bad | -0.158666666667 | 21.293714285714 | 9 | [] |
| 2026 | easy | good | 9.864809523810 | 28.101571428571 | None | [] |
| 2026 | easy | average | 2.968761904762 | 23.241142857143 | None | [] |
| 2026 | easy | bad | -0.048000000000 | 21.293714285714 | 18 | [] |
| 2027 | normal | good | 4.413476190476 | 26.311571428571 | None | [] |
| 2027 | normal | average | -0.855285714286 | 23.097095238095 | None | [] |
| 2027 | normal | bad | -0.158666666667 | 21.293714285714 | 9 | [] |
| 2027 | easy | good | 9.864809523810 | 28.101571428571 | None | [] |
| 2027 | easy | average | 2.968761904762 | 23.241142857143 | None | [] |
| 2027 | easy | bad | -0.009142857143 | 21.293714285714 | 18 | [] |
| 2028 | normal | good | 4.413476190476 | 26.311571428571 | None | [] |
| 2028 | normal | average | 0.144714285714 | 23.097095238095 | None | [] |
| 2028 | normal | bad | -0.158666666667 | 21.293714285714 | 9 | [] |
| 2028 | easy | good | 9.864809523810 | 28.101571428571 | None | [] |
| 2028 | easy | average | 3.968761904762 | 23.241142857143 | None | [] |
| 2028 | easy | bad | -0.048000000000 | 21.293714285714 | 18 | [] |

All18 cells PASS,720raw weeks. Good Normal floor2, Easy floor6. Average Normal[-1,1], Easy[2,4]. Bad first unpaid Normal[8,12], Easy[18,22]. Existing role/needs/Comfort/gross/room deadlines retain their rules.

Money pace: all6 cells PASS;15Money first reached W12 Normal and W6 Easy. Full bytes match accepted R3 money-pace-retune-2.json.

## Report-only affordability

Good Normal5percent levy,40weeks,3seeds,2routes. Observation at Planning after unchanged Mansion plan, before purchase. No pass/fail threshold.

| Seed | Route | First2Money | First10Money | Pieces W40 | Spent milli Money | Failure |
|---|---|---:|---:|---:|---:|---|
| 2026 | no-spend | 3 | 9 | 0 | 0 | None |
| 2026 | purchase | 3 | 26 | 17 | 46000 | None |
| 2027 | no-spend | 3 | 9 | 0 | 0 | None |
| 2027 | purchase | 3 | 26 | 17 | 46000 | None |
| 2028 | no-spend | 3 | 9 | 0 | 0 | None |
| 2028 | purchase | 3 | 26 | 17 | 46000 | None |

Purchase policy: saved room order, catalog piece order, first legal affordable unique piece, at most1/week. Shared held-Money guard and placement rules. Single Beds that add no usable capacity are skipped; all skips/reasons, purchases, room/slot ids, prices and closing placements are in raw JSON. No room upgrades added. No conditional outside-allowlist file edited.

## Artifacts and hashes

- calibration-r4.json: 3968316 bytes; SHA256 81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739
- affordability-r4.json: 1993062 bytes; SHA256 be2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4
- money-pace-r4.json: 314244 bytes; SHA256 5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e
- calibration-r3-r4-byte-diff.json: 936 bytes; SHA256 033d6f7152ed665220531e1a2eeefab14ef837f19233df4a9e8847e17c9cdb2e
- money-pace-byte-check.json: 462 bytes; SHA256 4606c7bb0fb74e0b7fc682bc0805b0cf352c398fe7732ab44e3c44c6e5ee7b8f
