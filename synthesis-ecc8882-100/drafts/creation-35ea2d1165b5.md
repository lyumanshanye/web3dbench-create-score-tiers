# Dollhouse Picker

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 35ea2d11-65b5-5ec4-bea9-ad5004716d8c
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/kwb020312/ChobbyRoom/tree/0d1b2ed36135ffe461e92b55c3a5df13f48c8df9

## 题面

Build a self-contained Three.js browser app called “Dollhouse Picker” from the clean starter. Use Y-up world coordinates, meters, and a full-window WebGL canvas. Do not load remote assets, models, textures, or network resources; create all geometry procedurally.

1. Scene: add a 12 m × 12 m floor plane centered at the origin at y = 0. Add exactly five furniture boxes with these IDs, sizes (width, height, depth), and centers: desk (2.0, 0.8, 1.0) at (2.0, 0.4, -1.0); chair (0.8, 1.0, 0.8) at (2.0, 0.5, 0.2); shelf (1.2, 2.4, 0.5) at (-2.5, 1.2, -2.0); bed (2.0, 0.6, 3.0) at (-2.0, 0.3, 1.5); lamp (0.4, 1.6, 0.4) at (0.0, 0.8, 2.5). Each box must sit on the floor and use its ID as the mesh name. All furniture meshes start with emissive 0x000000.

2. Cameras: create an orthographic camera at (8, 8, 8) looking at (0, 1, 0) with frustum height 10 and aspect from the canvas, and a perspective camera at (8, 6, 8) looking at (0, 1, 0) with fov 45. The orthographic camera is active initially. A “Camera” button and the C key toggle the active camera; only the active camera may render and raycast. Expose window.set_camera_mode(mode), where mode is "ortho" or "persp"; it switches the active camera and returns the active mode. An invalid mode must leave the state unchanged and return the current mode.

3. Picking: on a primary pointer click, raycast from the active camera through the pointer’s normalized device coordinates against the five furniture meshes only. On a hit, set the selected mesh material emissive to 0x2266ff with emissiveIntensity 0.6, restore the previous selection to emissive 0x000000, and set the status text to “Selected: <id>”. On empty space, clear the selection and set the status text to “Selected: none”. The status text starts as “Selected: none”. Expose window.log_pick() returning a JSON string with the last pick as {"id": string|null, "point": [x,y,z]|null, "camera": "ortho"|"persp"}; empty picks use null id and null point.

4. Navigation: left-drag orbits the active camera around target (0, 1, 0); wheel zoom changes orthographic frustum height within [4, 20] or perspective distance from the target within [4, 20]. Clamp values at the bounds.

5. Reset: a “Reset” button restores the orthographic camera to its initial position, target, and frustum height, clears the selection and status, and leaves the five furniture boxes unchanged.

Use tolerances of ±0.01 m for authored dimensions, positions, and camera values, and ±0.05 m for reported pick points.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Add exactly five furniture boxes with these IDs, sizes (width, height, depth), and centers",
    "action": "Inspect the live scene graph and each furniture mesh's geometry and world position.",
    "expected": "Exactly five meshes named desk, chair, shelf, bed, and lamp exist with BoxGeometry dimensions and world centers matching the fixture within ±0.01 m; every box bottom is at y = 0.",
    "observation": "geometry",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "create an orthographic camera at (8, 8, 8) looking at (0, 1, 0) with frustum height 10",
    "action": "Read the active camera immediately after load.",
    "expected": "The active camera is an OrthographicCamera at (8, 8, 8) looking at (0, 1, 0), with top minus bottom equal to 10 and aspect equal to canvas width divided by canvas height.",
    "observation": "camera",
    "tolerance": "±0.01 m; aspect ±0.001",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "raycast from the active camera through the pointer’s normalized device coordinates against the five furniture meshes only",
    "action": "In orthographic mode, click the screen point at the projected center of the desk mesh, then call window.log_pick().",
    "expected": "The returned JSON has id \"desk\", camera \"ortho\", and a non-null point inside the desk AABB expanded by 0.05 m.",
    "observation": "picking",
    "tolerance": "±0.05 m",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "set the selected mesh material emissive to 0x2266ff with emissiveIntensity 0.6",
    "action": "Click the desk, then inspect the desk material and the status element.",
    "expected": "Desk material emissive hex is 0x2266ff and emissiveIntensity is 0.6; status text is “Selected: desk”; any previously selected mesh has emissive 0x000000.",
    "observation": "ui_state",
    "tolerance": "exact hex; intensity ±0.001",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "only the active camera may render and raycast",
    "action": "Call window.set_camera_mode(\"persp\"), click the projected center of the desk, call window.log_pick(), then call window.set_camera_mode(\"side\").",
    "expected": "The active camera is perspective; log_pick reports camera \"persp\" and id \"desk\"; the invalid mode returns \"persp\" and leaves the active camera unchanged.",
    "observation": "camera",
    "tolerance": "exact string",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "restores the orthographic camera to its initial position, target, and frustum height",
    "action": "Switch to perspective, select the bed, then click Reset.",
    "expected": "The active camera is orthographic at (8, 8, 8) with target (0, 1, 0) and frustum height 10; status is “Selected: none”; no furniture mesh has emissive 0x2266ff; the five boxes remain at authored positions.",
    "observation": "camera",
    "tolerance": "±0.01 m",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
