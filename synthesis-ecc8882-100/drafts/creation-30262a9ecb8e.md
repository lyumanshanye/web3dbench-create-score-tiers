# Blockfront Zoning Studio

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 30262a9e-cb8e-5d98-af1e-1e0051886901
类型: creation | 变体: technical | 能力: parametric_geometry

来源: https://github.com/Rototu/procedural-sckyscraper-city-generator-and-shader/tree/c1ac28c2819f80005e194e6adbbcdaed65dada50

## 题面

Build “Blockfront Zoning Studio”, a self-contained Three.js single-page app that generates a deterministic 12×12 city block from an integer seed and lets you inspect and rezone individual lots. Use meters, Y-up, and the XZ ground plane; no external models, textures, fonts, or network requests. Start from the clean starter and create all geometry procedurally.

1. Grid and geometry. The base plate is 376 m square centered at the origin at y=0. It contains 12×12 lots with 24 m lot squares separated by 8 m streets, so lot (row r, col c) is centered at x = -176 + 32c and z = -176 + 32r. Each lot has one box building with a 20 m × 20 m footprint centered on the lot, its base at y=0, and height determined by its zone: residential 12–24 m, commercial 24–60 m, industrial 8–16 m. Add a visible street grid and a ground plane.

2. Deterministic generation. Default seed is 1337. Use a seeded PRNG (not Math.random) so the same seed always produces the same zone assignment and the same height for every lot. Assign zones deterministically from the seed and lot index; derive a per-lot random value r in [0,1) and set height = min + (max-min)*r for the lot’s zone. Expose window.log_city_state() returning { seed, selectedLot, buildings: [{ lot, zone, height }] } for all 144 lots, with heights rounded to 3 decimals. selectedLot is null when nothing is selected.

3. Camera and picking. Use a perspective camera with OrbitControls, initially at (420, 320, 420) looking at the origin. Raycast from the pointer against building meshes. Clicking a building selects it, highlights it with a distinct material or outline, and shows its lot index, zone, and height (one decimal) in a HUD. Clicking empty space clears the selection.

4. Zoning edit. With a building selected, pressing Z or clicking “Cycle Zone” cycles residential → commercial → industrial → residential. Recompute only that building’s height from its stored r and the new zone; all other buildings must remain unchanged. The HUD updates immediately.

5. Regeneration and reset. Provide a numeric seed input and a “Regenerate” button. Regenerating with the same seed must reproduce identical zone assignments and heights. A “Reset” button restores seed 1337 and clears any zone overrides. Keep the scene responsive and avoid runtime network access.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Each lot has one box building with a 20 m × 20 m footprint centered on the lot",
    "action": "Load the app with the default seed and inspect the scene graph for building meshes.",
    "expected": "Exactly 144 building meshes exist; each has a 20 m × 20 m footprint (±0.01 m), base at y=0, and height within its zone range (residential 12–24, commercial 24–60, industrial 8–16).",
    "observation": "geometry",
    "tolerance": "count exact; dimensions ±0.01 m; ranges inclusive",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "lot (row r, col c) is centered at x = -176 + 32c and z = -176 + 32r",
    "action": "Inspect lot centers and building centers for (0,0), (0,11), (11,0), and (11,11).",
    "expected": "Lot centers are (-176,-176), (176,-176), (-176,176), and (176,176) for (0,0), (0,11), (11,0), (11,11); each building's x/z center matches its lot center.",
    "observation": "transforms",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Expose window.log_city_state() returning { seed, selectedLot, buildings: [{ lot, zone, height }] } for all 144 lots",
    "action": "Call window.log_city_state() immediately after load.",
    "expected": "Returns an object with seed 1337, selectedLot null, and 144 building entries; each entry has lot 0–143, a valid zone, and a height within that zone's range rounded to 3 decimals.",
    "observation": "serialization",
    "tolerance": "count exact; height ±0.001",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking a building selects it, highlights it with a distinct material or outline",
    "action": "Project the center of the building at lot (0,0) to screen coordinates, click it, then inspect selection state and materials.",
    "expected": "selectedLot is 0; HUD shows lot 0, its zone, and height to one decimal; selected building has a visibly different material or outline from unselected buildings.",
    "observation": "picking",
    "tolerance": "selection exact; HUD height ±0.1 m",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Recompute only that building’s height from its stored r and the new zone; all other buildings must remain unchanged.",
    "action": "Select lot 0, record all 144 heights, press Z, then compare all heights and the selected lot's zone.",
    "expected": "Lot 0's zone advances to the next zone in the cycle and its height falls in the new zone's range; the other 143 heights are unchanged.",
    "observation": "transforms",
    "tolerance": "other heights exact; new height within range",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "Regenerating with the same seed must reproduce identical zone assignments and heights.",
    "action": "Log state, click Regenerate with the same seed, and log state again.",
    "expected": "The two logged states are identical: same seed, same zone for every lot, and same height for every lot after rounding.",
    "observation": "serialization",
    "tolerance": "exact equality after 3-decimal rounding",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "initially at (420, 320, 420) looking at the origin",
    "action": "Inspect the perspective camera and OrbitControls target after load.",
    "expected": "Camera position is (420, 320, 420) and its orbit target is the origin.",
    "observation": "camera",
    "tolerance": "±0.5 m",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: pending / 未修订成功
