# Pillar Focus Gallery

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 3c8f8feb-206e-5030-b725-6c7f07ec090a
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/simondevyoutube/ThreeJS_Tutorial_PostProcessing/tree/0c9f62e14636b8cfa29dfbca0f40a814b6000130

## 题面

Build me a little Three.js gallery I can explore with the mouse. Put six colored pillars on a flat ground plane, spread out so they don't overlap, and let me orbit around the whole scene. When I hover a pillar it should light up or get an outline, and the highlight should clear when I move the pointer away. When I click it the camera should glide over to frame that pillar nicely, looking at its center. Clicking empty space should take me back to the wide overview. Please use real raycasting against the pillar meshes, not invisible HTML buttons. Keep everything local—no textures, models, or network calls. I'd also like a small `window.getCameraState()` helper that returns the camera position, the point it's looking at, and the id of the selected pillar (or null). Make the camera move smooth enough that it feels like a fly-to, not a jump.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Put six colored pillars on a flat ground plane, spread out so they don't overlap",
    "action": "Inspect the live scene graph and count pillar meshes; compare their XZ positions and ground contact.",
    "expected": "Exactly six pillar meshes are present, each with a distinct XZ position, no overlapping footprints, and bases resting on the ground plane.",
    "observation": "geometry",
    "tolerance": "exact count; distinct XZ positions; no overlap (qualitative)",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "When I hover a pillar it should light up or get an outline, and the highlight should clear when I move the pointer away.",
    "action": "Project a pillar's center to screen space, move the pointer over it, inspect the pillar's material or outline state, then move the pointer away.",
    "expected": "The hovered pillar becomes visually distinct (emissive/color change or outline) while other pillars do not, and the highlight clears when the pointer leaves.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "When I click it the camera should glide over to frame that pillar nicely, looking at its center.",
    "action": "Click a pillar, sample camera position and target over several frames, and compare the settled target to the pillar center.",
    "expected": "The camera moves continuously rather than jumping, its target converges to the clicked pillar's center, and the selected pillar id is reported by getCameraState.",
    "observation": "camera",
    "tolerance": "target equals pillar center within floating-point tolerance; motion spans multiple frames (qualitative)",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking empty space should take me back to the wide overview.",
    "action": "After focusing a pillar, click an empty area of the canvas, wait for the camera to settle, and compare camera state to the pre-selection overview.",
    "expected": "The selection clears to null and the camera returns to the same overview position and target it had before any pillar was selected.",
    "observation": "camera",
    "tolerance": "position and target match the pre-selection overview within floating-point tolerance",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "I'd also like a small `window.getCameraState()` helper that returns the camera position, the point it's looking at, and the id of the selected pillar (or null).",
    "action": "Call window.getCameraState() before and after selecting a pillar and inspect the returned object.",
    "expected": "The function returns an object containing the camera position, the look-at target, and selectedId; selectedId is null in overview and matches the clicked pillar after selection.",
    "observation": "serialization",
    "tolerance": "exact key presence; numeric values finite; selectedId exact match",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
