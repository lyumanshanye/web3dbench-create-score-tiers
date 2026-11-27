# Parametric Folded Canopy Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 41730ba6-a06a-5e54-af2c-173289f4a2c8
类型: creation | 变体: specific | 能力: parametric_geometry

来源: https://github.com/yomotsu/threejs-examples/tree/99d5ef2d9948d2f36707124e544e6db51abd2942

## 题面

Build a self-contained Three.js browser workbench called “Parametric Folded Canopy.” Use the clean starter and procedural geometry only; do not load models, textures, fonts, remote data, or network services. World units are meters, Y is up, X is width, and Z is depth. The page must contain a full-window WebGL canvas, a control panel, and a text status area.

1. Scene baseline: use a PerspectiveCamera with fov 50, near 0.1, far 100, positioned at (6, 5, 8) and looking at (0, 1, 0). Add a 10 m × 10 m ground grid centered at the origin on the XZ plane, a HemisphereLight, and a DirectionalLight at (5, 10, 7). The background is 0x111820. Provide a “Reset view” button that restores the camera position and target exactly.

2. Canopy geometry: create one mesh with id “canopy” from parameters span S, depth D, fold count N, amplitude A, and base height H. The cross-section has N+1 stations at x_i = -S/2 + i·S/N for i = 0…N. Station height is y_i = H + A when i is even, and y_i = H − A when i is odd. Extrude the polyline along Z from −D/2 to +D/2. Build an indexed BufferGeometry with exactly 2(N+1) position entries and 2N triangles; compute vertex normals. Use MeshStandardMaterial color 0x88aacc, roughness 0.55, metalness 0.05, side DoubleSide. Initial values: S=6, D=4, N=6, A=0.6, H=1.2. Valid ranges: S 2–10, D 1–8, N integer 2–12, A 0–1.5, H 0–3. Clamp out-of-range values to the nearest bound and rebuild.

3. Controls: provide range inputs for S, D, A, H and an integer input/range for N. Every change rebuilds the canopy immediately and updates the status text to `S=<value> D=<value> N=<value> A=<value> H=<value> vertices=<count> triangles=<count>`. The status must report the actual BufferGeometry counts. Add a “Reset parameters” button that restores the initial values and rebuilds.

4. Picking: on pointerdown, raycast from the camera through the pointer against the canopy. If there is a hit, place a red sphere of radius 0.08 at the intersection point and set the status to `hit face <faceIndex>`; if there is no hit, remove the marker and set the status to `miss`. The marker must be a separate object named “hit-marker” and must not be part of the canopy geometry.

5. Deterministic fold sweep: add a “Sweep” button. When pressed, linearly animate a multiplier m from 1.0 to 0.0 and back to 1.0 over exactly 2.0 seconds using requestAnimationFrame and elapsed time, rebuilding the canopy with amplitude A·m each frame. The sweep must end at m=1.0 and restore the original amplitude. A “Stop” button cancels the sweep and restores m=1.0.

6. Expose `window.setCanopyParams({span, depth, folds, amplitude, baseHeight})` to set all five parameters, clamp them to the ranges above, rebuild the canopy, and return the same status string shown in the status area. Expose `window.getCanopyStats()` returning `{span, depth, folds, amplitude, baseHeight, vertexCount, triangleCount, boundingBox:{min:[x,y,z], max:[x,y,z]}}` for the current canopy. Both functions must be available on `window`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Initial values: S=6, D=4, N=6, A=0.6, H=1.2.",
    "action": "Load the page and inspect the canopy mesh geometry and world-space bounding box.",
    "expected": "The canopy has 14 position entries, 12 triangles, and bounding box min [-3, 0.6, -2], max [3, 1.8, 2].",
    "observation": "geometry",
    "tolerance": "Counts exact; bounds ±0.001 m.",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Every change rebuilds the canopy immediately and updates the status text",
    "action": "Set S=8, D=5, N=4, A=0.5, H=2 through the controls and inspect the canopy and status text.",
    "expected": "The canopy has 10 position entries, 8 triangles, bounding box min [-4, 1.5, -2.5], max [4, 2.5, 2.5], and the status contains S=8 D=5 N=4 A=0.5 H=2 vertices=10 triangles=8.",
    "observation": "geometry",
    "tolerance": "Counts exact; bounds ±0.001 m; numeric status values exact.",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "If there is a hit, place a red sphere of radius 0.08 at the intersection point and set the status to `hit face <faceIndex>`",
    "action": "Click a visible point on the canopy and inspect the hit-marker object and status text.",
    "expected": "A separate object named hit-marker exists at the ray intersection, is not a child of the canopy, and the status matches `hit face <integer>`.",
    "observation": "picking",
    "tolerance": "Face index integer; marker position ±0.01 m.",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Provide a “Reset view” button that restores the camera position and target exactly.",
    "action": "Change the camera view, then click Reset view and inspect the camera position and target.",
    "expected": "The camera position is (6, 5, 8) and the target is (0, 1, 0).",
    "observation": "camera",
    "tolerance": "±0.001 m.",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "linearly animate a multiplier m from 1.0 to 0.0 and back to 1.0 over exactly 2.0 seconds",
    "action": "Click Sweep, sample the canopy amplitude at 1.0 s and 2.1 s after the click, then click Stop.",
    "expected": "At 1.0 s the amplitude is approximately 0.0; at 2.1 s the amplitude is restored to 0.6 and m=1.0; Stop restores m=1.0.",
    "observation": "animation",
    "tolerance": "Amplitude ±0.05; timing ±0.1 s.",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Expose `window.setCanopyParams({span, depth, folds, amplitude, baseHeight})` to set all five parameters, clamp them to the ranges above, rebuild the canopy, and return the same status string shown in the status area.",
    "action": "Call window.setCanopyParams({span:20, depth:0, folds:1, amplitude:2, baseHeight:-1}) and then window.getCanopyStats().",
    "expected": "Parameters clamp to S=10, D=1, N=2, A=1.5, H=0; the returned status contains S=10 D=1 N=2 A=1.5 H=0 vertices=6 triangles=4; getCanopyStats reports 6 vertices, 4 triangles, bbox min [-5, -1.5, -0.5], max [5, 1.5, 0.5].",
    "observation": "serialization",
    "tolerance": "Counts exact; bounds ±0.001 m; numeric values exact.",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
