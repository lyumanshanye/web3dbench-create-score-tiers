# Aim Lab: Pointer Ray Observatory

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 4c306914-da81-5eff-a3b4-366e379706a1
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/gjmolter/web-3dmodel-threejs/tree/6132de3128a041f3c4ac3aa49f03cb9f137ab61a

## 题面

Build a single-page Three.js app called “Aim Lab: Pointer Ray Observatory” from the clean starter. Use meters, Y-up, and a full-window WebGL canvas. Do not load models, textures, remote data, or network services; create all geometry procedurally.

1. Scene and targets. Add a 20 m × 20 m ground plane at y = 0 (not pickable). Add exactly three pickable meshes with these IDs, dimensions, and world positions: “beacon” = sphere radius 0.8 at (0, 1.2, 0); “screen” = box 2.0 × 2.0 × 0.2 at (0, 1.2, 4.0); “panel” = box 1.6 × 1.2 × 0.2 at (2.5, 1.0, -1.0). Store each ID in mesh.userData.id. Use distinct solid colors and a directional light plus ambient light so the meshes are visible.

2. Camera and presets. Use one PerspectiveCamera with fov 50, near 0.1, far 100. Start in the “overview” preset: position (6, 5, 8), target (0, 1, 0). Add OrbitControls with damping disabled and target (0, 1, 0). Provide three instant camera presets bound to keys 1, 2, 3 and matching buttons: “overview” = position (6, 5, 8), target (0, 1, 0); “front” = position (0, 1.2, 8), target (0, 1.2, 0); “side” = position (8, 2.5, 0), target (0, 1.2, 0). Each preset must set camera.position, controls.target, and camera.updateProjectionMatrix().

3. Pointer picking. On pointermove, convert the pointer to normalized device coordinates using the canvas bounding rect, raycast from the camera, and intersect only the three pickable meshes. Set hover to the nearest hit’s userData.id, or “none” when there is no hit. On click, set selected to the same nearest-hit rule. Show “Hover: <id>” and “Selected: <id>” in a small HUD. Highlight the hovered mesh with emissive color and the selected mesh with a visible outline or emissive color; do not use HTML overlays as pick proxies.

4. Deterministic state. Expose window.getPickState() returning { hover, selected, cameraPreset } with string values. Expose window.setCameraPreset(name) accepting “overview”, “front”, or “side”; it must apply the preset and return true, or return false for any other name without changing the camera. Expose window.getSceneSummary() returning an array of { id, type, position, size } for the three pickable meshes, where position and size are [x, y, z] arrays in meters and a sphere’s size is its diameter. The front preset must make the screen occlude the beacon when the pointer is at the canvas center, so a center click selects “screen”, not “beacon”.

5. Resize and reset. On window resize, update camera.aspect, call camera.updateProjectionMatrix(), and resize the renderer. Pressing R resets to the overview preset and clears hover and selected to “none”.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Add exactly three pickable meshes with these IDs, dimensions, and world positions",
    "action": "Call window.getSceneSummary() and compare entries by id.",
    "expected": "beacon: type sphere, position [0,1.2,0], size [1.6,1.6,1.6]; screen: type box, position [0,1.2,4], size [2,2,0.2]; panel: type box, position [2.5,1,-1], size [1.6,1.2,0.2].",
    "observation": "geometry",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Start in the “overview” preset: position (6, 5, 8), target (0, 1, 0).",
    "action": "Read camera position and controls target after load; call window.setCameraPreset('front') and read again.",
    "expected": "overview position (6,5,8), target (0,1,0); front position (0,1.2,8), target (0,1.2,0); fov 50.",
    "observation": "camera",
    "tolerance": "±0.01",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "On pointermove, convert the pointer to normalized device coordinates using the canvas bounding rect, raycast from the camera, and intersect only the three pickable meshes.",
    "action": "Set the front preset, project the beacon center to screen coordinates, dispatch pointermove at that point, and read window.getPickState().hover.",
    "expected": "hover is 'screen' because the screen occludes the beacon; moving to an empty canvas corner gives 'none'.",
    "observation": "picking",
    "tolerance": "exact string",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "On click, set selected to the same nearest-hit rule.",
    "action": "With the front preset active, click the canvas center and read window.getPickState().selected.",
    "expected": "selected is 'screen', not 'beacon'.",
    "observation": "picking",
    "tolerance": "exact string",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "return false for any other name without changing the camera",
    "action": "Call window.setCameraPreset('bogus') after applying the front preset; check the return value and camera state.",
    "expected": "returns false; camera position and controls target remain at the front preset values.",
    "observation": "camera",
    "tolerance": "exact boolean; ±0.01",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Pressing R resets to the overview preset and clears hover and selected to “none”.",
    "action": "Select the screen, press R, then read window.getPickState() and camera position.",
    "expected": "cameraPreset is 'overview', hover is 'none', selected is 'none', and camera position is (6,5,8).",
    "observation": "ui_state",
    "tolerance": "exact strings; ±0.01",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
