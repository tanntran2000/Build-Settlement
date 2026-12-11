# P7-C C3.3 Astra fix 1 — RED recorded, implementation in progress

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. PR #127. Starting HEAD 749ee1b2bc3a0b96199dd9fefc755bdc30234462; tree 1b40c12c54f461b688e6eb6b60b809ceddb79020. No C3.3 commit or push yet.

Owner: “Builder sửa P1 + 4 P2 (Recommended)”; scope HOLD release: “Thêm file thứ 20, chỉ thêm 1 block (Recommended)”. Budget rule: “nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt”. Scope HOLD record is preserved as ASTRA-FIX1-SCOPE-HOLD.md. The review was read in full; SHA-256 13cd1dc4534b5c92947c64a0a5401273ab0114d539186da1e7eb5530bfbb3e49 matched. Runner hash e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9 and updated 20-path config hash cc75d37452a22af069a97311aaaeb620d0e0ad9c0c44f422aeda3dfcf6bd1771 matched before phases. Neither was edited by the Builder.

## RED provenance

Exactly one it block was appended to npc-interaction-consent.test.ts. The first 42872 bytes retain SHA-256 27d0dfb6d9cafd9a7a99f277575207aed8a14ca01c52a035ff687f09425a32f4, matching the entire original file. No existing line, BOM or line ending changed. The new test SHA-256 is ccc4cceb9ccd5f483fb4d240901da4991062bfc1ef3834b876744a4ad4ff7d4a. It uses real-codec fixtures, the public dispatcher, full-result comparisons, explicit soft no-throw assertions and unchanged input bytes. All seven scenarios execute within the one block.

| RED check | Expected boundary | Observed | Result |
|---|---|---|---|
| action target | Only first checked NPC receives effect | Second NPC received Talk | Matched |
| Gift item | Checked storage instance is consumed | Instance 101 consumed instead of 100 | Matched |
| Intimacy part | Checked part used | Mouth instead of Hand | Matched |
| notice target | Only first selected NPC answered | Second NPC answered | Matched |
| notice target disappears after guard | No exception escapes | Explicit no-throw assertion failed; second full-result assertion received undefined | Matched |
| notice choice | Checked Accept applied | Decline applied instead | Matched |
| notice part | Checked part used | Mouth instead of Hand | Matched |
| E04, 1280 / 1600 | Enabled Date exposes Tavern | Exact Tavern locator missing | Matched |
| E08, 1280 / 1600 | Focusable aria-disabled Part | Native disabled select lacks aria-disabled | Matched |
| E07, 1280 / 1600 | Fixed 2/2/3 mounted cards and unique ids | Passed | Strengthened control: product already mounts expected counts |
| E12, 1280 / 1600 | Existing audits on every focused picker control | Passed | Strengthened control: no newly measured geometry/contrast defect |

The regression file returned 45 controls passed / 1 new block failed, with eight explicit assertion failures (two in the disappearing-notice scenario). Input preservation assertions passed. Browser RED returned 20 passed / 4 failed, solely E04 and E08 at both widths. No compile/import or setup failure occurred, and no test was changed to force a control to fail. RED raw artifacts and audits are preserved under delivery/astra1-red-e2e with SHA256SUMS.txt. Product code was unchanged through both RED runs.

## Baseline size and phases

Fresh 749ee1b baseline measurement: 199995 B gzip, 5 B headroom. Exact annotation: 199995 B gzip: assets/index-D5RZr5EX.css, assets/index-zz_SpeeK.js. This replaces the earlier non-head 199993 B measurement as this fix's comparison baseline. The unchanged 200000 B threshold remains binding.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| red:astra1-red-consent | 1 | 0 | Expected RED, 45 passed / 1 failed |
| run:astra1-base-build | 0 | 0 | Baseline build passed |
| run:astra1-base-size | 0 | 0 | Budget case passed, JSON annotation 199995 B |
| red:astra1-red-e2e | 1 | 0 | Expected RED, 20 passed / 4 failed |

Full phase output, command and UTC times are in delivery/runner/<label>.txt. Implementation and further verification follow; no GREEN, full unit, smoke, commit or push result is claimed yet.
