# Contour Valley Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: f9a5c512-42f4-5b54-96e1-071168675d8c
类型: creation | 变体: technical | 能力: parametric_geometry

来源: https://github.com/brunosimon/experiment-holographic-terrain/tree/5463a8d14a9eab92c6442e9c16689f35ccac9c0a

## 题面

Build a single-page Three.js app called “Contour Valley Bench” from the clean starter. Use only local code and procedural geometry; make no network requests and load no models, textures, or fonts. The scene is Y-up, with a 20-by-20-unit ground centered at the origin.

1. Terrain mesh: create a mesh named `terrain` from `new THREE.PlaneGeometry(20, 20, 128, 128)`, rotated `-Math.PI / 2` about X. Displace each vertex in the vertex shader with `h(x,z,t) = 2.0 * (0.4*V + 0.2*G + 0.2*D)`, where `V = 0.5 + 0.5*cos(z*1.5 + Math.PI)`, `G = sin(0.2*x + 0.1*t) * cos(0.2*z)`, and `D = sin(2.012*x + 0.7*t) * cos(2.012*z - 0.3*t)`. At `t = 0`, the vertex nearest `(0,0)` must have world Y `0.00`. The mesh must contain 16,641 vertices.

2. Contour material: use a `ShaderMaterial` with uniforms `uTime` (default 0), `uContourFrequency` (default 10.0), and `uContourOffset` (default 0.585). In the fragment shader, compute `b = fract(h * uContourFrequency + uContourOffset)`; render white when `b < 0.08` or `b > 0.92`, otherwise render a rainbow color whose hue is `0.55 + 0.1*sin(h*2.0 + uTime*0.05)` and lightness is `0.75`. Keep alpha at 1.0.

3. Animation and presets: in a `requestAnimationFrame` loop, advance `uTime` by elapsed seconds. Provide three camera presets: 0 at `(0,8,18)`, 1 at `(12,6,12)`, and 2 at `(-12,6,12)`, all looking at `(0,0,0)`. Keys `1`, `2`, and `3` select presets 0, 1, and 2 respectively, with a 0.6-second eased transition. Preset 0 is active on load.

4. Picking and reset: raycast from the pointer onto `terrain`; on a hit, place a small marker sphere at the hit point and show a text readout with `x`, `z`, and `height` rounded to two decimals. A “Reset” button restores `uTime` to 0, preset 0, default uniforms, and removes the marker. If no terrain is hit, do nothing.

5. State log: expose a top-level `window.logTerrainState()` that returns `{ ready, time, preset, vertexCount, centerHeight }`, where `centerHeight` is the current world Y of the vertex nearest `(0,0)`. Return `{ ready: false }` before the scene is ready.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "create a mesh named `terrain` from `new THREE.PlaneGeometry(20, 20, 128, 128)`, rotated `-Math.PI / 2` about X.",
    "action": "Inspect the scene graph for a mesh named `terrain`; read its geometry parameters and rotation.",
    "expected": "Mesh exists; geometry width=20, height=20, widthSegments=128, heightSegments=128; rotation.x ≈ -1.5708 rad.",
    "observation": "geometry",
    "tolerance": "width/height ±0.001; segment counts exact; rotation ±0.001 rad.",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "At `t = 0`, the vertex nearest `(0,0)` must have world Y `0.00`.",
    "action": "After load, call `window.logTerrainState()` and read `centerHeight` and `vertexCount`.",
    "expected": "`centerHeight` is 0.00 ±0.01; `vertexCount` is 16641.",
    "observation": "runtime",
    "tolerance": "centerHeight ±0.01; vertexCount exact.",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "advance `uTime` by elapsed seconds.",
    "action": "Record `centerHeight` at t=0, wait 1.0 s, record again.",
    "expected": "`centerHeight` changes by at least 0.01 between samples.",
    "observation": "animation",
    "tolerance": "absolute difference ≥0.01.",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Keys `1`, `2`, and `3` select presets 0, 1, and 2 respectively, with a 0.6-second eased transition.",
    "action": "Press key `2`, wait 0.7 s, read camera position and target.",
    "expected": "Camera position within 0.1 of (12,6,12); camera looks at origin within 0.1.",
    "observation": "camera",
    "tolerance": "0.1 units.",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "on a hit, place a small marker sphere at the hit point and show a text readout with `x`, `z`, and `height` rounded to two decimals.",
    "action": "Click the canvas at a point over the terrain; inspect scene for marker sphere and readout text.",
    "expected": "Marker sphere exists at raycast hit within 0.05; readout matches /x:\\s*-?\\d+\\.\\d{2}/ etc.",
    "observation": "picking",
    "tolerance": "marker position ±0.05; text regex.",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "A “Reset” button restores `uTime` to 0, preset 0, default uniforms, and removes the marker.",
    "action": "Change preset and time, click Reset, call `window.logTerrainState()` and inspect marker.",
    "expected": "time 0 ±0.01, preset 0, marker absent, uniforms at defaults.",
    "observation": "ui_state",
    "tolerance": "time ±0.01; preset exact; marker absent.",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
