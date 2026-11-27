# Parametric Arch Rib Workbench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: d1799722-ff34-5bb2-b512-892912e31be3
类型: creation | 变体: specific | 能力: parametric_geometry

来源: https://github.com/vinhhien112/Three.js-Object-Sculptor-Codex-Plugin/tree/659718b9d27e5aabfa870b4111a87b56d7faa36a

## 题面

Build a standalone Three.js browser workbench called "Arch Rib Bench" for configuring a procedural arch bridge. Use the supplied clean starter; do not copy or modify the provenance repository. All geometry, styles, and data must be local, with no network requests, model files, image assets, or external services. Work in meters with +Y up and the XZ ground plane at y = 0.

1. Scene and parameters. Create a lit WebGL scene with a perspective camera, OrbitControls, a ground grid, and a control panel. The panel must expose five numeric controls with these ranges and defaults: span 4-12 m (default 8), rise 1-5 m (default 3), ribCount 3-9 integer (default 5), ribSpacing 0.3-1.2 m (default 0.6), and deckWidth 1-4 m (default 2.4). Rebuild the arch whenever any control changes.

2. Arch centerline. For t in [0, 1], the centerline is x = (t - 0.5) * span, y = rise * 4 * t * (1 - t), z = 0. Build each rib as a chain of 24 box segments, using one Mesh per segment. Use 25 samples t = k / 24 for k = 0 ... 24. For segment k, place its center at the midpoint of samples k and k+1, set its length to the chord length between those samples, set height ribThickness = 0.18 m and depth 0.22 m, and orient its local X axis along the chord. Place rib i at z = (i - (ribCount - 1) / 2) * ribSpacing for i = 0 ... ribCount - 1.

3. Deck and piers. Add a flat deck box of size (span + 1.0) x 0.15 x deckWidth, centered at (0, rise + 0.075, 0). Add two pier boxes of size 0.6 x rise x deckWidth at x = +/- span / 2 and y = rise / 2. Use distinct solid-color materials for ribs, deck, and piers.

4. Camera and picking. Set the camera to (span * 0.9, rise * 1.2, span * 1.1) looking at (0, rise * 0.45, 0). Clicking a rib segment must raycast against the rib meshes, highlight the selected rib by changing its material color to 0xffb347, and show "Rib <index>" in a status element. Clicking empty space clears the highlight.

5. Deterministic probe. Add a small sphere of radius 0.12 m that travels along the arch centerline. Provide a probe-time slider from 0.0 to 4.0 s (default 0.0) and an animation toggle. When playing, advance probe time at 1x real time and wrap at 4.0 s. At probe time t seconds, use u = (t mod 4) / 4 and the same centerline formula. The probe must be visible and must not affect picking.

6. State logging. Expose window.getSceneState() returning a JSON object with span, rise, ribCount, ribSpacing, deckWidth, selectedRib (null when none), and probePosition {x,y,z} in world coordinates. The function must be callable at any time and must not mutate the scene.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Build each rib as a chain of 24 box segments, using one Mesh per segment.",
    "action": "Load the default state and count meshes whose geometry is BoxGeometry with height 0.18 m and depth 0.22 m in the rib groups.",
    "expected": "Exactly 120 rib segment meshes at default (5 ribs x 24 segments); each segment's BoxGeometry height is 0.18 m and depth is 0.22 m.",
    "observation": "geometry",
    "tolerance": "Count exact; dimensions +/-0.001 m.",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Place rib i at z = (i - (ribCount - 1) / 2) * ribSpacing for i = 0 ... ribCount - 1.",
    "action": "Inspect the world Z positions of the five rib groups at default.",
    "expected": "Five rib groups at world z = -1.2, -0.6, 0.0, 0.6, and 1.2 m.",
    "observation": "transforms",
    "tolerance": "+/-0.001 m.",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Set the camera to (span * 0.9, rise * 1.2, span * 1.1) looking at (0, rise * 0.45, 0).",
    "action": "Read camera.position and the OrbitControls target at default.",
    "expected": "Camera position (7.2, 3.6, 8.8) m and look-at target (0, 1.35, 0) m at default.",
    "observation": "camera",
    "tolerance": "+/-0.01 m.",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking a rib segment must raycast against the rib meshes, highlight the selected rib by changing its material color to 0xffb347, and show \"Rib <index>\" in a status element.",
    "action": "Project the center of rib 2's middle segment to screen coordinates, dispatch a pointerdown/click at that point, then read selectedRib, status text, and material color.",
    "expected": "After clicking the middle segment of rib 2, selectedRib is 2, status text is \"Rib 2\", and all rib-2 segment materials use color 0xffb347 while other ribs do not.",
    "observation": "picking",
    "tolerance": "Index and color exact; status text exact.",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "At probe time t seconds, use u = (t mod 4) / 4 and the same centerline formula.",
    "action": "Set the probe-time slider to 1.0 s, pause animation, and read probePosition from window.getSceneState().",
    "expected": "With probe time set to 1.0 s at default span 8 and rise 3, probePosition is (-2.0, 2.25, 0.0) m.",
    "observation": "animation",
    "tolerance": "+/-0.01 m.",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Expose window.getSceneState() returning a JSON object with span, rise, ribCount, ribSpacing, deckWidth, selectedRib (null when none), and probePosition {x,y,z} in world coordinates.",
    "action": "Change the controls, set probe time, call window.getSceneState(), and compare the returned JSON.",
    "expected": "After setting span=10, rise=4, ribCount=7, ribSpacing=0.5, deckWidth=3.0, and probe time=2.0 s, getSceneState() returns those values, selectedRib=null, and probePosition=(0.0, 4.0, 0.0) m.",
    "observation": "serialization",
    "tolerance": "Integers exact; floats +/-0.001 m.",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
