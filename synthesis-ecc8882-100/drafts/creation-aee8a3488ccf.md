# Terrain LOD Flight Recorder

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: aee8a348-8ccf-5d86-9ab2-7f99f33ac6d2
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/mattrei/aframe-tangram-terrain-component/tree/b9abeccca5db4b371718a9bda4060ab43ad4cc4c

## 题面

Build a standalone Three.js browser app called "Terrain LOD Flight Recorder." Use the clean starter and local code only; do not fetch models, textures, map tiles, or other network assets. The app must render a live 3D scene with a perspective camera, lighting, and a procedural terrain. All geometry must be procedural and all state must be deterministic.

1. Create a single terrain mesh named `terrain` spanning x,z in [-20, 20] m with 64x64 segments (65x65 vertices). Set each vertex y to h(x,z) = 2.5*sin(0.18x)*cos(0.15z) + 1.2*sin(0.07(x+z)) + 0.8*cos(0.11x - 0.09z). Build two index ranges in one BufferGeometry: LOD 1 is the full 64x64 grid; LOD 2 is a 16x16 grid sampled from the same height function. Store the high-detail range first and the low-detail range second. Switch LOD only with `geometry.setDrawRange(start, count)`.

2. Animate a deterministic 12-second camera flight that loops. Use linear interpolation between these keyframes: t=0 s position (0, 18, 28); t=4 s (18, 12, 18); t=8 s (0, 10, -28); t=12 s returns to t=0. The camera always looks at (0, 0, 0). Use elapsed seconds modulo 12, not frame count.

3. Choose LOD 1 when the camera's distance to the origin is less than 30 m; otherwise choose LOD 2. Update the active draw range whenever the LOD changes.

4. Place a fixed beacon sphere named `beacon` of radius 0.6 m at map coordinate u=0.25, v=0.75, where x = -20 + 40u and z = -20 + 40v. Its center y must be h(x,z) + 0.6. The beacon must not move during the flight.

5. Add a HUD element with id `hud` that shows the current time to one decimal place, the active LOD number, and the camera distance to the origin to one decimal place. Provide a play/pause button with id `play`, a 0-12 s scrub slider with id `scrub`, and a reset button with id `reset`.

6. Expose `window.setFrame(t)` and `window.getState()`. `setFrame(t)` clamps t to [0,12], pauses playback, updates camera, LOD, beacon, and HUD, and returns the same object as `getState()`. `getState()` returns `{time, lod, camera:[x,y,z], distance, beacon:[x,y,z]}` with numbers rounded to three decimals, where distance is the camera distance to the origin. Reset must call `setFrame(0)`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create a single terrain mesh named `terrain` spanning x,z in [-20, 20] m with 64x64 segments (65x65 vertices).",
    "action": "Inspect the scene graph and terrain geometry; read the vertex count and the y coordinate of the vertex nearest (0,0).",
    "expected": "One mesh named `terrain`; 4225 vertices; y at (0,0) is 0.800 +/- 0.01 m.",
    "observation": "geometry",
    "tolerance": "+/-0.01 m; vertex count exact",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Choose LOD 1 when the camera's distance to the origin is less than 30 m; otherwise choose LOD 2.",
    "action": "Call window.setFrame(0), setFrame(4), setFrame(8), and setFrame(12); read state.lod and the geometry drawRange.",
    "expected": "state.lod is 2 at t=0 and t=12; state.lod is 1 at t=4 and t=8; geometry.drawRange start/count match the selected LOD range.",
    "observation": "animation",
    "tolerance": "exact LOD; drawRange exact",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Place a fixed beacon sphere named `beacon` of radius 0.6 m at map coordinate u=0.25, v=0.75, where x = -20 + 40u and z = -20 + 40v.",
    "action": "Inspect the beacon mesh position at t=0, t=4, and t=8.",
    "expected": "Beacon center is (-10, 0.095, 10) +/- 0.02 m at all sampled times; radius is 0.6 m.",
    "observation": "transforms",
    "tolerance": "+/-0.02 m",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Use linear interpolation between these keyframes: t=0 s position (0, 18, 28); t=4 s (18, 12, 18); t=8 s (0, 10, -28); t=12 s returns to t=0.",
    "action": "Call window.setFrame(2) and read state.camera.",
    "expected": "state.camera is [9, 15, 23] +/- 0.05 m.",
    "observation": "camera",
    "tolerance": "+/-0.05 m",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Add a HUD element with id `hud` that shows the current time to one decimal place, the active LOD number, and the camera distance to the origin to one decimal place.",
    "action": "Call window.setFrame(4) and inspect the HUD text.",
    "expected": "HUD contains time '4.0', LOD '1', and distance '28.1' to one decimal place.",
    "observation": "ui_state",
    "tolerance": "exact substrings; distance +/-0.1",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Expose `window.setFrame(t)` and `window.getState()`.",
    "action": "Call window.setFrame(5) and window.getState(); verify return shape and clamping with setFrame(99).",
    "expected": "setFrame(5) returns object with time 5, lod 1, camera [13.5, 11.5, 6.5], distance 18.9; setFrame(99) clamps to time 12, lod 2, camera [0, 18, 28].",
    "observation": "runtime",
    "tolerance": "exact keys; numeric +/-0.01",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "Reset must call `setFrame(0)`.",
    "action": "Call window.setFrame(7), then click the reset button and read state.",
    "expected": "After reset, state.time is 0, state.lod is 2, state.camera is [0,18,28], state.distance is 33.3, and beacon position is unchanged.",
    "observation": "animation",
    "tolerance": "exact time/lod; positions +/-0.05",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
