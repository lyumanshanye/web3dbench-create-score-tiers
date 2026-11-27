# Framing & Picking Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 2c87a5cc-2053-56a4-928d-b19d0012c9b9
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/tonyb486/stlviewer/tree/1abc568f3f0b211c57188a0f2aa66161543ce5ad

## 题面

Build a single-page Three.js application called “Framing & Picking Bench” from the clean starter. It must run locally with no network requests, no external models, textures, fonts, or data files. Use meters, Y-up, and a full-window WebGL canvas. All geometry is procedural.

1. Scene and parts. Create one group `assembly` at the origin containing exactly three named meshes: `plate` = BoxGeometry(3.0, 0.2, 2.0) at (0, 0.1, 0); `tower` = BoxGeometry(0.6, 1.4, 0.6) at (-0.9, 0.9, 0); `boss` = CylinderGeometry(0.35, 0.35, 0.8, 24) at (0.9, 0.6, 0). Use MeshStandardMaterial with distinct colors (plate 0x8899aa, tower 0xcc5533, boss 0x33aa77). Add a HemisphereLight and a DirectionalLight. Do not add other pickable meshes.

2. Camera and framing. Use PerspectiveCamera(50, aspect, 0.1, 100). Compute the assembly's world-space AABB. Let `c` be its center and `e = max(extentX, extentY, extentZ)`. The framing distance is `d = 1.4 * e / (2 * tan(fovRad / 2))`, where `fovRad = 50 * PI / 180`. Place the camera at `c + normalize(0.6, 0.5, 0.8) * d` and call `camera.lookAt(c)`. Apply this framing on load and whenever the user clicks a “Frame” button with id `frame`. Use OrbitControls with `target` set to `c`, `enableDamping = true`, `dampingFactor = 0.1`, `enableZoom = false`, and `enablePan = false`. Auto-rotate must be off.

3. Picking. On pointer release, if the pointer moved no more than 5 CSS pixels since pointerdown, raycast from the camera through the pointer into `assembly`. Convert the pointer to NDC with `x = ((clientX - rect.left) / rect.width) * 2 - 1` and `y = -((clientY - rect.top) / rect.height) * 2 + 1`, where `rect` is the canvas bounding rectangle. If a part is hit, set `selectedId` to its name, set that mesh's material `emissive` to 0x333300, reset all other parts' emissive to 0x000000, and show `Selected: <id>` in a status element with id `status`. If no part is hit, clear `selectedId`, reset all emissive values, and show `No selection`.

4. Projection readout. When a part is picked, project the exact raycast intersection point to CSS pixels using the camera's projection: `ndc = point.clone().project(camera)`, `x = (ndc.x * 0.5 + 0.5) * canvas.clientWidth`, `y = (-ndc.y * 0.5 + 0.5) * canvas.clientHeight`. Show `Screen: <x>,<y>` rounded to the nearest integer in the status element.

5. Required functions and resize. Expose `window.frame_assembly()` to run the framing rule from requirement 2, and `window.log_state()` returning `{ camera: { position: [x,y,z], target: [x,y,z], fov, aspect }, selectedId, parts: [{ id, center: [x,y,z], size: [x,y,z] }], lastPick: { id, point: [x,y,z], screen: [x,y] } | null }`. On window resize, update renderer size, `camera.aspect`, and `camera.updateProjectionMatrix()`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create one group `assembly` at the origin containing exactly three named meshes",
    "action": "Load the page, call `window.log_state()`, and inspect the scene graph for meshes named `plate`, `tower`, and `boss`.",
    "expected": "Exactly three pickable meshes exist with centers (0,0.1,0), (-0.9,0.9,0), (0.9,0.6,0) and sizes (3,0.2,2), (0.6,1.4,0.6), (0.7,0.8,0.7).",
    "observation": "geometry",
    "tolerance": "±0.01 m per center and size component",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "If a part is hit, set `selectedId` to its name, set that mesh's material `emissive` to 0x333300, reset all other parts' emissive to 0x000000, and show `Selected: <id>` in a status element with id `status`.",
    "action": "Project the center of `tower` to CSS pixels, dispatch pointerdown and pointerup at that point, then read `window.log_state()` and the `#status` text.",
    "expected": "`selectedId` is `tower`, `lastPick.id` is `tower`, `#status` contains `Selected: tower`, and only the tower material has emissive 0x333300.",
    "observation": "picking",
    "tolerance": "±2 CSS pixels for the click point; exact string match for status",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "The framing distance is `d = 1.4 * e / (2 * tan(fovRad / 2))`, where `fovRad = 50 * PI / 180`.",
    "action": "Click `#frame`, then read `window.log_state().camera`.",
    "expected": "Camera target is (0,0.8,0); distance from target is 4.5035 m; position direction is normalize(0.6,0.5,0.8) = (0.5367,0.4472,0.7155).",
    "observation": "camera",
    "tolerance": "±0.02 m distance; ±0.01 per direction component",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "On window resize, update renderer size, `camera.aspect`, and `camera.updateProjectionMatrix()`.",
    "action": "Resize the viewport to 800×600 CSS pixels and read `window.log_state().camera.aspect`.",
    "expected": "`camera.aspect` is 800/600 = 1.3333 and the projection matrix reflects the new aspect.",
    "observation": "camera",
    "tolerance": "±0.001 aspect",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "If no part is hit, clear `selectedId`, reset all emissive values, and show `No selection`.",
    "action": "Click a canvas corner that does not intersect any part, then read `window.log_state()` and `#status`.",
    "expected": "`selectedId` is null, `lastPick` is null, all emissive values are 0x000000, and `#status` is `No selection`.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Expose `window.frame_assembly()` to run the framing rule from requirement 2",
    "action": "Move the camera with an orbit drag, call `window.frame_assembly()`, and read `window.log_state().camera`.",
    "expected": "Camera returns to the same framed position and target as T03.",
    "observation": "camera",
    "tolerance": "±0.02 m distance; ±0.01 per direction component",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
