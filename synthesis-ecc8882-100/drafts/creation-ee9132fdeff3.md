# Frustum Picking Range

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: ee9132fd-eff3-5982-8dcc-b19f5a634250
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/remojansen/remojansen.github.io/tree/0b4960204c593f3bfae362e12da63295b3c0ae6d

## 题面

Build a single-page Three.js application called “Frustum Picking Range” from the clean starter. Use meters, Y-up, and a ground plane at y=0 covering x,z ∈ [-6,6]. Do not load remote assets or use a physics library.

1. Create nine upright cylindrical pylons with IDs P1–P9, radius 0.35 m, height 1.2 m, base at y=0, centered at the 3×3 grid x,z ∈ {-4,0,4} in row-major order: P1(-4,-4), P2(0,-4), P3(4,-4), P4(-4,0), P5(0,0), P6(4,0), P7(-4,4), P8(0,4), P9(4,4). Give each pylon a distinct material color and a visible ID label made from procedural geometry or a canvas texture generated locally.

2. Provide two cameras. CAM-P is a perspective camera at (8,7,10) looking at (0,0.6,0), fov 50°, near 0.1, far 100. CAM-O is an orthographic camera at (0,12,0) looking at (0,0,0) with up (0,0,-1), left/right/top/bottom = ±7, near 0.1, far 50. CAM-P is active on load. Pressing “1” activates CAM-P and pressing “2” activates CAM-O. Draw a wireframe frustum for the inactive camera using its projection and world-inverse matrices.

3. Clicking a pylon with the active camera must select it via THREE.Raycaster from the pointer’s normalized device coordinates. Raycast only against the nine pylon meshes; the ground is not pickable. On a hit, highlight the pylon, show its ID in a DOM status line, and draw a pick ray from the ray origin to the hit point. For CAM-P the ray origin is the camera position; for CAM-O it is the unprojected near-plane point. Clicking empty space clears the selection and removes the pick ray.

4. Expose window.setActiveCamera(name) where name is "perspective" or "orthographic"; it switches the active camera and returns the active camera name. Expose window.getPickReport() returning a JSON object with activeCamera, selectedId (or null), hitPoint (or null, rounded to 3 decimals), and ndc: an array of nine [x,y] pairs, one per pylon center in P1–P9 order, projected by the active camera and rounded to 3 decimals. For each pylon center, project it with the active camera and include the normalized device coordinates in that array.

5. Pressing “R” resets the active camera to CAM-P, clears the selection, and removes the pick ray. The status line must read “No selection” after reset or after an empty-space click.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create nine upright cylindrical pylons with IDs P1–P9, radius 0.35 m, height 1.2 m, base at y=0, centered at the 3×3 grid x,z ∈ {-4,0,4} in row-major order",
    "action": "Inspect the live scene graph and measure each pylon mesh's world position, radius, and height.",
    "expected": "Nine pylon meshes exist with IDs P1–P9 at the specified x,z centers; each has height 1.2 m and radius 0.35 m; the ground plane spans x,z ∈ [-6,6] at y=0.",
    "observation": "geometry",
    "tolerance": "±0.01 m for positions and dimensions",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "CAM-P is a perspective camera at (8,7,10) looking at (0,0.6,0), fov 50°, near 0.1, far 100.",
    "action": "Read the active camera on load and inspect its position, look direction, fov, near, and far values.",
    "expected": "The active camera is perspective at (8,7,10), fov 50, near 0.1, far 100, and its view direction points at (0,0.6,0).",
    "observation": "camera",
    "tolerance": "±0.01 for position; ±0.1° for fov",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "CAM-O is an orthographic camera at (0,12,0) looking at (0,0,0) with up (0,0,-1), left/right/top/bottom = ±7, near 0.1, far 50.",
    "action": "Press “2” or call window.setActiveCamera('orthographic'), then inspect the active camera parameters and the inactive-camera frustum.",
    "expected": "CAM-O becomes active with position (0,12,0), left/right/top/bottom ±7, near 0.1, far 50, up (0,0,-1), and a wireframe frustum for CAM-P is present.",
    "observation": "camera",
    "tolerance": "±0.01 for position and bounds",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking a pylon with the active camera must select it via THREE.Raycaster from the pointer’s normalized device coordinates.",
    "action": "Call window.setActiveCamera('perspective'), project P5's center (0,0.6,0) to screen coordinates, dispatch a click there, then read window.getPickReport().",
    "expected": "selectedId is 'P5'; hitPoint is within 0.4 m of (0,0.6,0) and has y in [0,1.2]; the status line contains 'P5'.",
    "observation": "picking",
    "tolerance": "±0.4 m for hitPoint; exact ID",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Clicking empty space clears the selection and removes the pick ray.",
    "action": "Select P5, then click a screen point that projects to empty ground away from all pylons, and read window.getPickReport().",
    "expected": "selectedId is null, hitPoint is null, the pick-ray line is removed, and the status line reads “No selection”.",
    "observation": "picking",
    "tolerance": "exact nulls and exact status text",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "For each pylon center, project it with the active camera and include the normalized device coordinates in that array.",
    "action": "Call window.setActiveCamera('perspective') and read ndc[4] for P5; repeat with window.setActiveCamera('orthographic').",
    "expected": "ndc has length 9; for P5, ndc[4] is [0,0] within 0.01 under both CAM-P and CAM-O because P5's center lies on each camera's view axis.",
    "observation": "camera",
    "tolerance": "±0.01 NDC",
    "critical": true
  },
  {
    "id": "T07",
    "requirement_quote": "Pressing “R” resets the active camera to CAM-P, clears the selection, and removes the pick ray.",
    "action": "Select P5, switch to CAM-O, press “R”, then read window.getPickReport().",
    "expected": "activeCamera is 'perspective', selectedId is null, hitPoint is null, and the status line reads “No selection”.",
    "observation": "ui_state",
    "tolerance": "exact camera name and nulls",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
