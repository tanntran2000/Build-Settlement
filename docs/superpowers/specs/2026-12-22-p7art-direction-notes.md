# P7-ART: direction notes for body pictures

**Status:** G0 notes, 2026-12-22. Not a spec and not approved work. P7-ART comes after marriage and mood on the roadmap. The rules under "Owner direction" bind the later spec; everything under "Proposal" still needs the owner.

## Owner direction (Tân, 2026-12-22, verbatim)

"nên nhớ là lúc tạo art nên chú trọng độ tương thích từ ô hiển thị bộ phận với người thật. Tránh tình trạng 1 NPC da nâu tóc vàng ngực lớn mông to đến lúc biểu thị status thì là da trắng tóc đen,.... Ngoài ra hình dáng các bộ phận khi thay đổi cũng nên chú trọng chỉnh sửa cho đúng. Chúng ta có thể vẽ 1 form sẵn và chỉ việc chỉnh đổi màu sắc sao cho phù hợp với NPC"

This means:

1. Every body picture matches the NPC it belongs to: skin tone, hair colour, bust and hips. A close-up never disagrees with the full figure.
2. When a part's condition changes, its shape changes correctly too, not only its colour.
3. Pictures come from prepared base forms that are recoloured per NPC, not one drawing per NPC.

## Owner direction (Tân, 2026-12-26, verbatim)

"tôi muốn sau này tạo art theo loại pixel như vậy và lấy nó làm art chính. Sẽ có cập nhật và chỉnh sửa để art đẹp thêm / Tôi nhờ chatGPT và bạn làm điều phối để vẽ trên asptite"

This means:

1. The pixel art of the owner's own character library, kept outside this repository, is the main art style of the game. It will be improved over time.
2. ChatGPT (Codex) draws in Aseprite. Claude coordinates: what is needed, sizes, layers, palettes, names and checks. The limits at the end of this page stay.
3. The first approved form is one adult woman at 256×384 in six poses, with separate layers for skin, hair, face, outline, underwear and boots. One outfit is finished for all six poses; the owner confirmed that the design is their own ("O01 là của tôi").

Reference pictures from the web are never used in the game or put into this repository.

**Order (2026-12-26, verbatim):** "Cho art chạy song song, lên khung art ngay đi", then, about the finished outfit, "đã có vẽ sẵn rồi mà?" and "Dùng ảnh có sẵn trước". So the art work runs beside the rules work, and the pictures that exist are tried first, before anything new is drawn.

**First trial (2026-12-26).** A local page on the owner's PC recolours the existing outfit in all six poses with the 7 skin tones and 8 hair colours of the catalog. It works without new drawing. What it taught, for the order of the next pictures:

- The finished pictures are flattened, and skin, hair and cloth share some colours, so a few pixels of a braid stay brown on white or grey hair. New work needs separate layers for skin, hair, line and cloth, and no colour used in two of them.
- Sheer cloth needs its own mask, so that the skin under it can change.
- The body frame of the game is 240 px wide and the form is 256 px, so the frame has to grow a little.

Open, for the owner: whether the skin and hair colours look right.

## Frame for the pictures (2026-12-26)

**Decided by the owner (Tân, verbatim):** "Một dáng đứng". The question was: one standing pose for every NPC, or all six poses. So every NPC uses one standing pose (P00 of the form). The other five poses are kept for special pictures, such as a wedding.

**Decided by the owner (Tân, verbatim):** "Giữ ảnh riêng". The question was: keep the character pictures private on the owner's computer, or public in this repository. So the pictures never enter this repository, its mailbox or its evidence. The game loads them from a local folder that git ignores, and shows the empty frame when a picture is missing. Tests use small made-up shapes, never the real pictures. The owner keeps a backup, for example in a private repository.

**Decided by the owner (Tân, verbatim):** "Dùng bộ O02". The owner's own work clothes design is redrawn for the standing pose and becomes the first outfit, for the Labour Set. A pilot of four pieces comes before the larger series: the braid split into a back and a front layer, a short and a long loose hairstyle, and this outfit.

**Measured** on 8,000 generated guild NPCs (`main` `f017c90a`): a third each has a slim, medium and full body (two builds of the catalog in each group). The form that exists, with a medium bust and hips and a long braid, matches 0.8 % exactly; the medium body with any bust and hips is 32.9 %. The game has no wedding outfit, so the finished outfit has no NPC to stand on yet.

**Proposed by Claude, shown to the owner, not yet approved as a spec:**

- Layers from back to front: back hair, body, face, outfit, front hair, marks (lip prints, bruises). The game colours skin and hair.
- The body has two halves that meet at the waist: the upper half by build and bust, the lower half by build and hips. That is 9 + 9 pieces instead of 27 bodies; outfits follow the same cut.
- Seven hair shapes: cropped, short, shoulder-length, long loose, tied back, braid, bun. Curly and coily hair come later.
- About eight outfits: casual, the five work styles, noble, lewd. Plain, Fine and Masterwork differ in the colour of the trim only.
- A close-up is a cut from the full figure, so the two cannot disagree. A part without a fitting picture keeps the empty frame.
- Order: (1) medium body with every bust and hip size, seven hair shapes, the casual outfit, about 19 pieces; (2) slim and full bodies; (3) the other outfits. About 170 pieces in all.
- The finished red outfit waits for marriage.

## Proposal

- **One source.** The full figure and every close-up read the same look record of the NPC. No picture stores its own colour.
- **Base form.** Each form is drawn once in neutral grey, with separate layers: skin, hair, line and shadow. The game colours the skin and hair layers from two palettes: 7 skin tones and 8 hair colours, matching the character catalog.
- **Shape is a form, not a colour.** Recolouring cannot turn a small bust into a large one. Bust and hips need their own forms, for example small, medium and large.
- **Condition.** Each of the 4 levels gets its own form or shape layer. Marks (bruise, hickey) are a separate layer on top, so they work on every skin tone.
- **Count.** A part with 3 sizes and 4 levels needs 12 forms. Drawing every skin tone as well would need 84.
- **Checks.** A test sheet shows every skin tone and size next to the matching full figure. A missing form falls back to the empty frame, never to another NPC's look.

## Gap found in today's data

Measured on 1,200 generated guild NPCs with the D1b draft:

- `build`, height and weight are rolled independently, so any build can come with any weight: "heavy set" at 174 cm and 55 kg, "very slim" at 162 cm and 70 kg.
- Bust, waist and hips have only two sets of numbers (88/67/96 and 92/72/99), and one third of NPCs have none.

So the game cannot yet say reliably which NPC has a large bust or wide hips. The generator should roll build first and take height, weight, bust, waist and hips from ranges that fit it. The size for a picture then comes from those numbers. The save format already holds all of them, so no new key is needed. NPCs already owned keep their looks; one without measurements uses the form for her build. This is not in the approved D1b scope and is not added to it.

## Limits that stay

All NPCs are adult women (18+). Frames ship empty and must read well empty. Claude builds the palettes, layers, placement and checks, and does not draw nude or sexual images or write prompts for them (P7-DESC spec, "Not in this feature").
