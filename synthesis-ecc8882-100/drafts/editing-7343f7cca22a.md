# Normalize and frame loaded IGES models with live stats

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 7343f7cc-a22a-5ec1-b4d1-af1e706c6c2d
类型: editing | 变体: technical | 能力: scene_transforms

来源: https://github.com/Konsept-Design/three-iges-loader/tree/8b08837134f5167d3459d733f790a0da84a89418

## 题面

Modify the frozen `three-iges-loader` demo so every successful IGES load is normalized, framed, and inspectable. The existing page loads `../test/models/point.iges` and `../test/models/line.iges` through `IGESLoader`, adds the returned `THREE.Group` to a scene, and renders it with `OrbitControls`. Preserve the existing file dropdown, `GridHelper`, resize handler, and `THREE.Object3D.DefaultUp = new THREE.Vector3(0, 0, -1)`.

1. In the `loader.load` success callback, keep a reference to the returned Group and compute its world-space bounding box with `new THREE.Box3().setFromObject(group)`. Record the original min/max before any modification. Then recenter the Group so the center of that bounding box is at world origin `(0,0,0)`, and uniformly scale it so the largest bounding-box dimension becomes exactly `100` world units. If the largest dimension is `0` (degenerate geometry such as a single point), use scale `1` and only recenter. Do not mutate the original geometry buffers; apply the transform to the Group's `position` and `scale`.

2. Add a `Fit view` button to the existing `lil-gui` panel. When pressed, place the camera at `distance = 2.5 * 100 = 250` units from the origin along the normalized direction `(0, 1, 1)`, i.e. `camera.position.set(0, 250 / Math.sqrt(2), 250 / Math.sqrt(2))`, and set `controls.target` to `(0,0,0)`. Call the same fit routine automatically after every successful load. Keep `OrbitControls` enabled and preserve the existing file dropdown.

3. Expose `window.getModelStats()` returning a plain object with exactly these keys: `fileName` (the URL string passed to `load`), `entityCount` (number of direct children of the loaded Group), `originalBounds` (`{ min: [x,y,z], max: [x,y,z] }` in world space before normalization), `normalizedBounds` (`{ min: [x,y,z], max: [x,y,z] }` after normalization), and `scale` (the uniform scale factor applied). All numbers must be finite and rounded to 6 decimal places.

4. Switching the IGES file through the dropdown must discard the previous Group, reset `getModelStats()` to the new file, and re-run normalization and fit. The initial page load must also produce valid stats for `point.iges`.

5. Do not change the IGES parser's entity output or the existing `-Math.PI / 2` X rotation applied to loaded objects; the normalization must operate on the world-space result of that rotation.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "compute its world-space bounding box with `new THREE.Box3().setFromObject(group)`",
    "action": "Load `line.iges`, wait for the load callback, then call `window.getModelStats()` and read `originalBounds`.",
    "expected": "`originalBounds.min` ≈ [-30.133802, 0, -42.651436] and `originalBounds.max` ≈ [31.404655, 0, -13.591600] (world space after the loader's -π/2 X rotation).",
    "observation": "geometry",
    "tolerance": "±0.01 on each coordinate",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "uniformly scale it so the largest bounding-box dimension becomes exactly `100` world units",
    "action": "With `line.iges` loaded, call `window.getModelStats()` and inspect `normalizedBounds` and `scale`.",
    "expected": "`normalizedBounds.max[0] - normalizedBounds.min[0]` = 100 ± 0.5; bounding-box center = (0,0,0) ± 0.01; `scale` ≈ 1.625 ± 0.01.",
    "observation": "transforms",
    "tolerance": "±0.5 on span, ±0.01 on center and scale",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "If the largest dimension is `0` (degenerate geometry such as a single point), use scale `1` and only recenter.",
    "action": "Load `point.iges`, call `window.getModelStats()`, and inspect `scale` and `normalizedBounds`.",
    "expected": "`scale` = 1; `normalizedBounds.min` and `normalizedBounds.max` both equal [0,0,0] ± 0.001; `entityCount` = 1.",
    "observation": "transforms",
    "tolerance": "±0.001 on coordinates",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "place the camera at `distance = 2.5 * 100 = 250` units from the origin along the normalized direction `(0, 1, 1)`",
    "action": "After any successful load, read `camera.position` and `controls.target` from the live scene.",
    "expected": "`camera.position.length()` = 250 ± 1; normalized direction ≈ (0, 0.707107, 0.707107) ± 0.01; `controls.target` = (0,0,0) ± 0.01.",
    "observation": "camera",
    "tolerance": "±1 on distance, ±0.01 on direction and target",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Switching the IGES file through the dropdown must discard the previous Group, reset `getModelStats()` to the new file, and re-run normalization and fit.",
    "action": "Load `point.iges`, switch the dropdown to `line.iges`, then call `window.getModelStats()` and count loaded Groups in the scene.",
    "expected": "`fileName` ends with `line.iges`; `entityCount` = 1; `normalizedBounds` x-span = 100 ± 0.5; exactly one loaded IGES Group remains in the scene.",
    "observation": "ui_state",
    "tolerance": "±0.5 on span; exact count",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
