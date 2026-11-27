# Panorama Hotspot Tour

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 8d5a1c90-21e4-56b4-a41d-ebfb9bea95da
类型: creation | 变体: specific | 能力: cameras_picking

来源: https://github.com/DomonJi/panoVR/tree/63f32a9cf8445f88e15335b7fad9f0a2417af881

## 题面

Build a self-contained Three.js page called "Panorama Hotspot Tour" from the clean starter. Use meters, Y-up, and no external assets, textures, models, or network requests. The scene is a cylindrical gallery wall of radius 8 m and height 6 m, centered on the Y axis with its base at y=0. Render the wall as an open-ended cylinder (radius 8, height 6, 64 radial segments) with `side: THREE.BackSide` and a neutral gray material. Add a floor disc at y=0 with radius 8 and a dark material. Place the camera at (0, 1.6, 0). The camera direction is defined by yaw θ in degrees and pitch φ in degrees: direction = (sin θ · cos φ, sin φ, −cos θ · cos φ). Yaw 0° looks toward −Z, 90° toward +X, 180° toward +Z, 270° toward −X. Pitch is positive upward. Clamp pitch to [−30, 30] and vertical FOV to [45, 90]. Initial view is yaw 0°, pitch 0°, FOV 75°.

1. Add exactly four circular hotspot discs, each a `CircleGeometry` of radius 0.45 m, mounted 0.05 m inside the wall (radial distance 7.95 m) and facing the center. Their data are:
H1: yaw 0°, y=1.6, color 0xff5533, target "Atrium"
H2: yaw 90°, y=2.2, color 0x33aaff, target "Workshop"
H3: yaw 180°, y=1.2, color 0x55cc66, target "Garden"
H4: yaw 270°, y=2.8, color 0xffcc33, target "Archive"
For a hotspot at yaw θ, its center is (7.95·sin θ, y, −7.95·cos θ). Its normal must point inward toward the cylinder axis.

2. Pointer interaction: on pointer move, raycast from the camera through the pointer’s normalized device coordinates. If the ray hits a hotspot disc, set that hotspot as hovered, set the cursor to `pointer`, and scale the hovered disc to 1.15; otherwise clear hover and use `default` cursor. On click while a hotspot is hovered, make it active, set the camera yaw to that hotspot’s yaw, pitch to 0°, and FOV to 60°, and update a visible status line with id `status` to `Active: <id> — <target>`. Only one hotspot may be active; active disc scale is 1.25. Non-hovered, non-active discs use scale 1.0.

3. Wheel zoom: each wheel event changes FOV by −sign(deltaY) × 5°, clamped to [45, 90]. Do not change yaw or pitch on wheel.

4. Expose these top-level functions:
- `window.setView(yaw, pitch, fov)` clamps pitch and FOV, wraps yaw into [0, 360), applies the view, and returns the applied `{yaw, pitch, fov}`.
- `window.getView()` returns the current `{yaw, pitch, fov}`.
- `window.pickAt(ndcX, ndcY)` raycasts at the given NDC coordinates and returns the hovered hotspot id or `null`.
- `window.getHotspotState()` returns `{activeId, hoveredId, hotspots}` where `hotspots` is an array of `{id, yaw, y, target}` in H1–H4 order.

5. Use a perspective camera with aspect ratio from the window and near/far 0.1/100. Add a `Reset View` button that calls `setView(0, 0, 75)`.

6. The page must render continuously with `requestAnimationFrame`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "The scene is a cylindrical gallery wall of radius 8 m and height 6 m, centered on the Y axis with its base at y=0.",
    "action": "Inspect the scene graph for the gallery wall and floor meshes.",
    "expected": "Cylinder geometry has radius 8, height 6, radialSegments 64, openEnded true, and BackSide material; floor disc has radius 8 at y=0.",
    "observation": "geometry",
    "tolerance": "±0.01 m; radialSegments exactly 64",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "H1: yaw 0°, y=1.6, color 0xff5533, target \"Atrium\"",
    "action": "Inspect the four hotspot disc meshes and their world positions, radii, and material colors.",
    "expected": "H1 at (0,1.6,-7.95), H2 at (7.95,2.2,0), H3 at (0,1.2,7.95), H4 at (-7.95,2.8,0); each disc radius 0.45; colors match fixture.",
    "observation": "geometry",
    "tolerance": "±0.01 m; colors exact",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Initial view is yaw 0°, pitch 0°, FOV 75°.",
    "action": "Call window.getView() immediately after load.",
    "expected": "getView() returns {yaw:0,pitch:0,fov:75}.",
    "observation": "camera",
    "tolerance": "±0.1°",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "`window.pickAt(ndcX, ndcY)` raycasts at the given NDC coordinates and returns the hovered hotspot id or `null`.",
    "action": "Call setView(0,0,75) then pickAt(0,0); call setView(180,0,75) then pickAt(0,0); call pickAt(0.9,0.9).",
    "expected": "pickAt returns \"H1\", then \"H3\", then null.",
    "observation": "picking",
    "tolerance": "exact id strings",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "On click while a hotspot is hovered, make it active, set the camera yaw to that hotspot’s yaw, pitch to 0°, and FOV to 60°, and update a visible status line with id `status` to `Active: <id> — <target>`.",
    "action": "Call setView(0,0,75), pickAt(0,0), dispatch a click at canvas center, then read getView(), getHotspotState(), and #status.textContent.",
    "expected": "getView() is {yaw:0,pitch:0,fov:60}; activeId is \"H1\"; status text is \"Active: H1 — Atrium\".",
    "observation": "picking",
    "tolerance": "exact text; ±0.1°",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "Wheel zoom: each wheel event changes FOV by −sign(deltaY) × 5°, clamped to [45, 90].",
    "action": "Call setView(0,0,75); dispatch wheel with deltaY=-100; dispatch wheel with deltaY=100; call setView(0,0,48); dispatch wheel with deltaY=-100; call setView(0,0,88); dispatch wheel with deltaY=-100.",
    "expected": "FOV sequence is 80, 75, 45, 90.",
    "observation": "camera",
    "tolerance": "±0.1°",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "`window.setView(yaw, pitch, fov)` clamps pitch and FOV, wraps yaw into [0, 360), applies the view, and returns the applied `{yaw, pitch, fov}`.",
    "action": "Call setView(370,45,30) and setView(-10,-45,100).",
    "expected": "First returns {yaw:10,pitch:30,fov:45}; second returns {yaw:350,pitch:-30,fov:90}.",
    "observation": "camera",
    "tolerance": "±0.1°",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: no_record
