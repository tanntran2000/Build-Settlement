# Các test hiện hữu đã đỏ trong trial

Không có test bị bỏ, nới expected hoặc đổi timeout/ngưỡng. Bảng old/new ở changed-assertions.md; các lỗi sau đã được giải quyết trước final head.

- [g11-suite-1-failures.md](failures/g11-suite-1-failures.md)
- [g11-suite-2-failures.md](failures/g11-suite-2-failures.md)
- [r3-g14-unit-1-failures.md](failures/r3-g14-unit-1-failures.md)
- [r3-g14-unit-2-failures.md](failures/r3-g14-unit-2-failures.md)

G1.1 suite1 còn có import cycle statRange (camp → Mansion → generator); đã đưa isRaiders về leaf guard. G1.4 11 lỗi fixture mới do LF thêm ngoài ý muốn, sau đó 6 lỗi precedence store; đã giữ nguyên old assertions và khôi phục first-fault behavior.

## g15-unit-1.txt

```text
 FAIL  packages/simulation/src/__tests__/camp-guard-bot.test.ts > the prepared camp bot completes twenty weeks with the extended invariants
 FAIL  packages/simulation/src/__tests__/guard-bot-self.test.ts > real executor seed 1 normal survives four weeks and replays exactly
```

## browser-1.txt

```text
  4 failed
    [chromium] › tests/e2e/character-life-boundary.spec.ts:289:1 › same-session UI projection through assignment and full week 
    [chromium] › tests/e2e/storage.spec.ts:105:1 › fix2 F1: recovered legacy A cannot replace B saved while migration was blocked 
    [chromium] › tests/e2e/tile-save.spec.ts:8:1 › exports a real file, restores a multiweek plan and resumes the same economics 
    [chromium] › tests/e2e/world-session.spec.ts:22:1 › U7: fresh seeds differ but summary and rendered metadata reveal no hidden world data 
  92 passed (2.8m)
```

## browser-compat-1.txt

```text
  15 failed
    [chromium] › tests/e2e/mansion-rooms.spec.ts:65:1 › imports a real v14 file at the title and opens the existing Report from the Throne Room 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:79:1 › keeps both checkpoint copies when a v14 upgrade fails or a v16 file is damaged 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:121:1 › continues a v14 IndexedDB slot with NPCs, workshop rows and an existing migration marker 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:186:1 › successfully imports a v14 checkpoint in game without writing the local slot 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:316:3 › R3-01 preserves intact v14 inserted between IndexedDB reads 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:316:3 › R3-01 preserves v14 missing city inserted between IndexedDB reads 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:316:3 › R3-01 preserves v15 missing city inserted between IndexedDB reads 
    [chromium] › tests/e2e/mansion-rooms.spec.ts:316:3 › R3-01 preserves v16 missing city inserted between IndexedDB reads 
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at / ────────────────────────
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at /?mode=weekly ────────────
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at /?mode=tiles ─────────────
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at /?mode=population ────────
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at /?mode=world ─────────────
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at /?mode=world-npc ─────────
    [chromium] › tests/e2e/society.spec.ts:15:2 › one society New Game at /?mode=world-life ────────
  40 passed (2.5m)
```

G1.5 unit round1: new 20-week bot test hit the unchanged 5000ms default during the parallel suite; reran the suite serially. Existing guard-bot-self coverage expected 68 + MALFORMED; kept that assertion and gated added camp keys to camp mode. No timeout/config/threshold changed.
