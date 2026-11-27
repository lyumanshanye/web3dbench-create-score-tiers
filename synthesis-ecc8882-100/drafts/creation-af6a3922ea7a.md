# Relief Morph Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: af6a3922-ea7a-51ca-9733-00ceeb0e4372
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/morandd/aframe-heatmap3d/tree/f8739de89241b395a6187f1545b82b5329646162

## 题面

Build a standalone Three.js browser app called 'Relief Morph Bench' from the clean starter; do not copy or modify the provenance repository. Use local code and procedural geometry only; do not fetch images, models, or remote services. Work in meters with Y up.

1. Scene and mesh. Add a perspective camera at (8, 7, 10) looking at (0, 0.8, 0), orbit controls, an ambient light, and a directional light. Create one indexed BufferGeometry named `relief` from a 9-column by 7-row grid spanning x = -4..4 and z = -3..3. The grid has 63 vertices and 96 triangles. Map each scalar value h in [0,1] to y = 2*h. Keep the mesh centered at the origin in XZ.

2. Data and morph. Use these two 7x9 row-major grids (rows run from z=-3 to z=3, columns from x=-4 to x=4):
A = [[0,0,0,0,0,0,0,0,0],[0,0.1,0.2,0.3,0.2,0.1,0,0,0],[0,0.2,0.5,0.8,0.5,0.2,0.1,0,0],[0,0.3,0.7,1.0,0.7,0.3,0.1,0,0],[0,0.2,0.5,0.8,0.5,0.2,0.1,0,0],[0,0.1,0.2,0.3,0.2,0.1,0,0,0],[0,0,0,0,0,0,0,0,0]]
B = [[0,0,0,0,0,0,0,0,0],[0,0,0,0.1,0.2,0.3,0.2,0.1,0],[0,0,0.1,0.2,0.5,0.8,0.5,0.2,0],[0,0,0.1,0.3,0.7,1.0,0.7,0.3,0],[0,0,0.1,0.2,0.5,0.8,0.5,0.2,0],[0,0,0,0.1,0.2,0.3,0.2,0.1,0],[0,0,0,0,0,0,0,0,0]]
A morph parameter t in [0,1] linearly interpolates each vertex height: h = (1-t)*A[i] + t*B[i]. At t=0 the mesh must match A; at t=1 the mesh must match B.

3. Palette and opacity. Color each vertex by quantizing its current h into five equal bands: band = min(4, floor(h*5)). Use palette ['#2b1d5c','#3b6fb6','#41b6c4','#f2c14e','#e4572e'] for bands 0..4. Use a ShaderMaterial with a per-vertex `aOpacity` attribute set to 0.25 + 0.75*h, so low areas are more transparent than peaks. The material must render vertex colors and per-vertex alpha.

4. Controls and deterministic animation. Provide a range input for t (0..1, step 0.01) and a Play button. `window.setMorph(t)` clamps t to [0,1], updates all vertex positions, colors, and opacities, and returns the applied t. `window.playMorph()` animates t from its current value to 1 over exactly 2.0 seconds using requestAnimationFrame and performance.now(), then leaves t=1. `window.resetMorph()` sets t=0 and restores the initial camera position. `window.logState()` returns a JSON object with `t`, `vertexCount`, `triangleCount`, `minY`, `maxY`, and `bandCounts` (counts of vertices in each of the five bands).

5. UI state. Show the current t with two decimals and the current min/max height. The app must remain responsive and deterministic; no random values.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "The grid has 63 vertices and 96 triangles.",
    "action": "Load the app, locate the mesh named `relief`, and read its BufferGeometry position and index attributes.",
    "expected": "63 position entries, 288 index entries (96 triangles), x extents -4..4, and z extents -3..3.",
    "observation": "geometry",
    "tolerance": "exact for counts; ±0.01 for extents",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "At t=0 the mesh must match A; at t=1 the mesh must match B.",
    "action": "Call `window.setMorph(0)` and read every vertex y position; then call `window.setMorph(1)` and read them again.",
    "expected": "At t=0 all 63 y values equal 2*A[i]; at t=1 all 63 y values equal 2*B[i].",
    "observation": "transforms",
    "tolerance": "±0.001",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "band = min(4, floor(h*5)). Use palette ['#2b1d5c','#3b6fb6','#41b6c4','#f2c14e','#e4572e'] for bands 0..4.",
    "action": "Call `window.setMorph(1)` and `window.logState()`; inspect `bandCounts` and the center vertex color.",
    "expected": "bandCounts is [42, 12, 4, 2, 3]; the center vertex (h=1.0) has color #e4572e.",
    "observation": "geometry",
    "tolerance": "exact for counts and hex color",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Use a ShaderMaterial with a per-vertex `aOpacity` attribute set to 0.25 + 0.75*h",
    "action": "Call `window.setMorph(0.5)`, find a vertex with h=0 and one with h=1, and read their `aOpacity` values.",
    "expected": "0.25 for h=0 and 1.0 for h=1.",
    "observation": "geometry",
    "tolerance": "±0.001",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "`window.playMorph()` animates t from its current value to 1 over exactly 2.0 seconds",
    "action": "Call `window.setMorph(0)`, start `window.playMorph()`, sample `window.logState().t` at about 1.0 s and again after 2.2 s.",
    "expected": "t is approximately 0.5 at 1.0 s and exactly 1 after 2.2 s.",
    "observation": "animation",
    "tolerance": "±0.1 at midpoint; exact at end",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "`window.logState()` returns a JSON object with `t`, `vertexCount`, `triangleCount`, `minY`, `maxY`, and `bandCounts`",
    "action": "Call `window.setMorph(0.5)` and `window.logState()`; inspect keys and values.",
    "expected": "Object contains all six keys; vertexCount=63, triangleCount=96, t≈0.5, minY=0, maxY=2.0.",
    "observation": "serialization",
    "tolerance": "exact for counts; ±0.01 for t and heights",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "`window.resetMorph()` sets t=0 and restores the initial camera position.",
    "action": "Call `window.setMorph(1)`, move the camera, then call `window.resetMorph()`; read t and camera position.",
    "expected": "t=0 and camera position is (8, 7, 10).",
    "observation": "camera",
    "tolerance": "±0.01",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
