---
name: haven-ui-style-direction
description: "User chose \"Lord's ledger\" UI style for Haven - wood frames, textured parchment, letter-style reports/events"
metadata:
  node_type: memory
  type: project
  originSessionId: 3f6e1d82-e20f-4b0a-8569-06e47bc6857a
  modified: 2026-11-10T23:07:08.721Z
---

2026-10-30: for the Character Life shell redesign the user chose direction A "Lord's ledger" over pixel-frame and dark-polish options. Wood frames with visible grain on wooden panels; parchment with skin grain, curved/torn edges, folds and creases; reports and events presented as letters (parchment or white paper). Report becomes its own tab (replacing the Report dialog of the 2026-10-26/27 navigation specs). 2026-11-03 sidebar: dark walnut plank background, brass nails (never wood-coloured), nav buttons = pale oak plaques (~7:1 text contrast), End Week = red wax seal with gold rim. Rule: clickable things are always lighter than the wood under them. Spec UI-LEDGER-01 (local branch `docs/ui-ledger-redesign`, not pushed). **2026-11-04 v0.2 (commit 16e61b2):** Report = letter cards modelled on a simplified Free Cities end-week report — urgent event letter on top, then Steward / Quartermaster / Census clerk / Captain of the watch / Word from the streets, each with headline, Bad/Watch/News seal, 2–4 rows, Details; headline rules in `report-letters.ts`; optional desk-prop WebP ≤150 KB. Owner's concept image saved at `docs/design/reference/report-letters.webp` ("ok tôi đồng ý"). **2026-11-04 v0.3:** Tân, verbatim "sửa lại UI/UX trong game cũng là pixel" — the whole in-game UI is pixel art (pixel everywhere, not painted UI + pixel game art). Same ledger materials drawn as pixel sprites on one `--px` grid (default 2, whole-number scaling, `image-rendering: pixelated`, 9-slice `border-image` frames); font Pixelify Sans (OFL); UI sprites ≤200 KB, desk sprites ≤100 KB; flat-colour fallback when art is missing. Reference `docs/design/reference/report-letters-pixel.webp`. v0.2/v0.3 text awaits owner review.

**Why:** User feels the current UI looks like a web admin dashboard, not a game.

**Art fidelity (Tân, 2026-11-11, verbatim: "mọi art trong game hướng tới art pixel nhưng độ pixel cao - art chất lượng cao để vẫn thấy rõ art chứ ko chọn loại art chất lượng thấp"):** all game art is pixel art at high native resolution and high detail (e.g. title art 960×540 native, ×2 at 1080p), never low-res chunky pixel art. Integer scaling + `image-rendering: pixelated` still apply.

**How to apply:** Keep new UI mockups/specs in this style; must still coexist with the CITY-MAP-01 pixel map. Related: [[haven-ui-text-english]].

**v0.4 (2026-11-06, "Start UI-LEDGER-01"):** spec re-based on main 7ff1451 and pushed (branch docs/ui-ledger-redesign, commit acf5dad). Owner decisions: Crime rows go into the Captain of the watch letter and laws get a sixth "Clerk of the Council" letter ("Crime vào Captain; Laws thư riêng (Recommended)"); UI first with the flat-colour fallback, pixel sprites in a later art PR from the TUF pipeline ("UI trước, art sau (Recommended)"); end screens become a sealed letter ("Có, thành thư niêm sáp (Recommended)"); the Builder may download Pixelify Sans from google/fonts ("Cho phép tải (Recommended)"). Delivery: PR A ledger shell, PR B Report view + letters + end screens, then an art PR. Awaiting G1 on the v0.2–v0.4 text.
