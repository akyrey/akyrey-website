---
title: plateau
summary: Turn any picture into a brick relief for your wall, with a parts list and building steps.
category: other
stack: [TypeScript, three.js, transformers.js]
year: '2026'
repo: https://github.com/akyrey/plateau
order: 14
---

Plateau turns a photo into a **brick mosaic in relief**: parts of the picture stand out in
layers of plates. You get a buildable plan, step-by-step instructions, a 3D preview and a parts
list ready for BrickLink. Everything runs in the browser, so your picture never leaves your
device.

## the fun parts

- Colour matching (CIEDE2000) against about 40 real brick colours, with optional dithering
- Depth from brightness, from an **in-browser AI model** (Depth Anything V2), or painted by hand
- A build planner that packs each layer into plates that actually exist in that colour, alternating direction so seams overlap
- Hanging hardware, weight and rough cost estimates
- Exports to a BrickLink wanted list, CSV and an LDraw model with steps

Plateau is an independent project, not affiliated with the LEGO Group.
