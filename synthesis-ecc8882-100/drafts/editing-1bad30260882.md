# Add orthographic camera pointer picking to the CRT terminal scene

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 1bad3026-0882-51bd-b20e-f2621ef9b589
类型: editing | 变体: technical | 能力: cameras_picking

来源: https://github.com/remojansen/remojansen.github.io/tree/0b4960204c593f3bfae362e12da63295b3c0ae6d

## 题面

This project renders a retro CRT terminal with Three.js using an orthographic camera. Extend the existing scene in `src/index.ts` with a pointer-driven picking system. Do not modify the terminal renderer package or remove existing behavior.

1. **Screen-to-world picking.** On `pointerdown` on the renderer canvas, convert the pointer position to normalized device coordinates using the canvas's `getBoundingClientRect()` (so CSS scaling is handled), then unproject through the existing `THREE.OrthographicCamera` to obtain the world-space point on the `z = 0` plane. Because the camera frustum is `left=-1, right=1, top=1, bottom=-1` at `position.z = 1`, the resulting world coordinates equal the NDC values: a click at the canvas center yields `(0, 0)`, and a click at 75% width / 25% height yields `(0.5, 0.5)`.

2. **Marker.** Add a single marker mesh to the scene (a ring or small sphere with outer radius ≤ 0.05) positioned at the picked world point with `z = 0.05`, so it sits between the terminal text (`z = 0`) and the frame (`z = 0.1`). Each new pick moves the same marker; do not accumulate markers.

3. **Logging.** Expose `window.log_pick()` that returns the most recent pick as `{ x, y }` (world coordinates), or `null` before the first pick.

4. **Preserve the camera and loop.** Keep the orthographic camera parameters unchanged and keep the existing animation loop (`terminalText.updateTime`, `renderStaticPass`, `renderer.render`) running so the marker is drawn every frame.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a click at the canvas center yields `(0, 0)`",
    "action": "Dispatch a pointerdown at the center of the canvas bounding rect and read the marker mesh world position.",
    "expected": "Marker world position is approximately (0, 0, 0.05).",
    "observation": "picking",
    "tolerance": "±0.01 in x and y",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "a click at 75% width / 25% height yields `(0.5, 0.5)`",
    "action": "Dispatch a pointerdown at 75% of the canvas rect width and 25% of its height, then read the marker world position.",
    "expected": "Marker world position is approximately (0.5, 0.5, 0.05).",
    "observation": "transforms",
    "tolerance": "±0.02 in x and y",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "positioned at the picked world point with `z = 0.05`",
    "action": "Inspect the scene graph for a single marker mesh and check its geometry and z position.",
    "expected": "Exactly one marker mesh exists (ring or sphere, outer radius ≤ 0.05) at z = 0.05; repeated picks move it rather than adding meshes.",
    "observation": "geometry",
    "tolerance": "outer radius ≤ 0.05; z within ±0.005",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Expose `window.log_pick()` that returns the most recent pick as `{ x, y }`",
    "action": "Call window.log_pick() before any pick and after a pick, comparing to the marker position.",
    "expected": "Returns null before the first pick; after a pick returns { x, y } matching the marker world x/y.",
    "observation": "runtime",
    "tolerance": "±0.01 in x and y",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Keep the orthographic camera parameters unchanged",
    "action": "Read the camera's left, right, top, bottom, and position.z after the change.",
    "expected": "Camera remains left=-1, right=1, top=1, bottom=-1 with position.z = 1.",
    "observation": "camera",
    "tolerance": "exact equality",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "keep the existing animation loop (`terminalText.updateTime`, `renderStaticPass`, `renderer.render`) running",
    "action": "Observe successive animation frames and confirm the loop still updates time and renders the scene including the marker.",
    "expected": "terminalText.updateTime is invoked each frame and renderer.render draws the scene with the marker visible.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
