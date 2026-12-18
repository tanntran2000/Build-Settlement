---
name: home-pc-specs
description: "Tân's home laptop (ASUS TUF F15, RTX 3050 Ti 4 GB, 32 GB RAM) vs this work PC (MX150 2 GB) — limits for local AI image generation"
metadata:
  node_type: memory
  type: user
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-05T01:31:48.007Z
---

Home laptop (Tân pasted, 2026-11-05; not measured by Claude): ASUS TUF Gaming F15 FX506HE, i7-11800H, **RTX 3050 Ti Laptop 4 GB VRAM**, 32 GB RAM, 512 GB SSD (>100 GB free; second M.2 slot free), idles around 60 °C. This work PC: GeForce MX150 2 GB + Intel UHD 620, ~12 GB RAM (measured).

**How to apply:** for local AI image generation (e.g. Locally Uncensored, for Haven pixel-art drafts) the home laptop can run SD 1.5-class models and SDXL only with low-VRAM offload; large models (Flux/Lumina class) and video need cloud. The work PC cannot run image models locally. Watch thermals on long runs.
