# Spiral Cue Wall

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 9421eef4-4a94-54ae-99a5-d34064714446
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/pchen66/pchen66.github.io/tree/ea0d4d06d64f9d2cf7c43e64b28ea29ae2bbc5be

## 题面

Build “Spiral Cue Wall”, a self-contained Three.js single-page app (ES modules, no build step, no network requests, no external assets). Use meters, Y-up, right-handed coordinates. Implement these requirements:

1. **Spiral tile wall.** The scene contains a cylindrical gallery of 24 procedural poster tiles arranged on a spiral wall around the Y axis. Tile i (0..23) is a 1.6 m x 2.4 m plane, centered at radius R=12 m, angle θ_i = i * 15° (π/12 rad), and height y_i = 1.0 + 0.22*i m. Its position is (R sin θ_i, y_i, R cos θ_i); its plane normal must point inward toward the Y axis, so set rotation.y = θ_i + π. Group all tiles under one `wallGroup`; do not use random values.

2. **Deterministic cue timeline.** Add a deterministic cue timeline of 120 ticks at 30 ticks per second. Each tile has a pulse cue starting at tick s_i = 4*i and lasting 12 ticks: scale = 1.0 for t < s_i or t > s_i+12; for s_i <= t <= s_i+12, scale = 1.0 + 0.25 * sin(π * (t - s_i)/12). The wall group also rotates about Y by yaw(t) = 0.02 * t radians.

3. **Camera and playback UI.** The camera starts at (0, 4, 18) looking at (0, 4, 0), with a 50° vertical FOV. Provide play/pause and a scrubber for ticks 0..120; the scrubber must clamp to integer ticks.

4. **Picking and HUD.** Clicking a tile with the pointer must raycast-select it, outline it (e.g., emissive color), and show its index and current tick in a HUD.

5. **Inspection API.** Expose `window.setTick(tick)` to set the timeline to a clamped integer tick and update all transforms immediately, and `window.getState()` returning `{ tick, selectedTile, camera: [x,y,z], scales: [24 numbers in tile-index order] }`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Tile i (0..23) is a 1.6 m x 2.4 m plane, centered at radius R=12 m, angle θ_i = i * 15° (π/12 rad), and height y_i = 1.0 + 0.22*i m.",
    "action": "Inspect the live scene graph after load; count meshes whose geometry is a 1.6 x 2.4 plane and read tile 0 and tile 23 world positions.",
    "expected": "Exactly 24 tiles; tile 0 center is (0, 1.00, 12.00) m and tile 23 center is approximately (-3.106, 6.06, 11.591) m.",
    "observation": "geometry",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "its plane normal must point inward toward the Y axis, so set rotation.y = θ_i + π.",
    "action": "Read tile 0 and tile 6 rotation.y and transform their local +Z normal into world space; compare with the inward radial direction at each tile.",
    "expected": "Tile 0 rotation.y = π and normal ≈ (0,0,-1); tile 6 rotation.y = 3π/2 and normal ≈ (-1,0,0), both pointing toward the Y axis.",
    "observation": "transforms",
    "tolerance": "±0.01 rad and ±0.01 unit",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "for s_i <= t <= s_i+12, scale = 1.0 + 0.25 * sin(π * (t - s_i)/12).",
    "action": "Call window.setTick(6), window.setTick(54), and window.setTick(0); read scales[0], scales[12], and all 24 entries from window.getState().",
    "expected": "At tick 6 tile 0 scale = 1.25; at tick 54 tile 12 scale = 1.25; at tick 0 all 24 scales = 1.0.",
    "observation": "animation",
    "tolerance": "±0.001",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "The wall group also rotates about Y by yaw(t) = 0.02 * t radians.",
    "action": "Call window.setTick(50) and read wallGroup.rotation.y.",
    "expected": "wallGroup.rotation.y = 1.0 rad.",
    "observation": "transforms",
    "tolerance": "±0.001 rad",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Clicking a tile with the pointer must raycast-select it, outline it (e.g., emissive color), and show its index and current tick in a HUD.",
    "action": "At tick 0, project tile 0 center to screen coordinates, dispatch a pointer click there, then read selectedTile, the selected tile's material/outline state, and HUD text.",
    "expected": "selectedTile = 0; the selected tile's material or outline state changes; HUD contains the selected index 0 and current tick 0.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "Expose `window.setTick(tick)` to set the timeline to a clamped integer tick and update all transforms immediately, and `window.getState()` returning `{ tick, selectedTile, camera: [x,y,z], scales: [24 numbers in tile-index order] }`.",
    "action": "Call window.setTick(200), window.setTick(-5), and window.getState(); inspect returned tick, camera, and scales array.",
    "expected": "setTick(200) clamps to 120; setTick(-5) clamps to 0; getState returns tick 0, camera [0,4,18], and exactly 24 numeric scales.",
    "observation": "runtime",
    "tolerance": "exact for tick and array length; ±0.001 for camera",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
