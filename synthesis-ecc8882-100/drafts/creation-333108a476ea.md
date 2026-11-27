# Projection Pick Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 333108a4-76ea-5304-b1b1-895e15c0aabe
类型: creation | 变体: specific | 能力: cameras_picking

来源: https://github.com/halvves/three-quickvr/tree/16154f91eeafcb92779b8a98f1dc1d4624645054

## 题面

Build a standalone Three.js browser app called “Projection Pick Bench” for testing camera projection and click picking. Use the clean starter; all geometry is procedural and no network assets are needed. Use meters, Y-up, and a right-handed coordinate system. The page must fill the window with a WebGL canvas and a small HTML status panel.

1. Scene: Add a 20 m × 20 m ground plane centered at the origin at y=0, color #20242c. Add three vertical target panels as PlaneGeometry(4,3) with MeshBasicMaterial colors #d94f4f, #4fd97a, #4f7ad9. Panels face +Z (normal +Z) and are centered at P1=(-6,1.5,-4), P2=(0,1.5,-6), P3=(6,1.5,-4). Add a 0.1 m radius sphere at each panel center, color #ffffff, so panel centers are visible. No shadows or textures.

2. Cameras: Create four PerspectiveCamera objects with near=0.1, far=200, and aspect=window.innerWidth/window.innerHeight. C1 is at (0,2,8) looking at (0,1.5,0) with fov 50. C2 is at (-10,3,6) looking at (-6,1.5,-4) with fov 45. C3 is at (10,3,6) looking at (6,1.5,-4) with fov 45. C4 is at (0,12,0.01) looking at (0,0,0) with fov 60. The active camera starts at index 0. Provide four HTML buttons labeled C1–C4 and keyboard keys 1–4 to switch the active camera. Switching must not change any camera position, target, or fov. On window resize, update every camera’s aspect and projection matrix.

3. Picking: On pointerdown on the canvas, compute NDC as x=(clientX/innerWidth)*2-1 and y=-(clientY/innerHeight)*2+1. Raycast from the active camera through that NDC against the three panels. If a panel is hit, set it as the selected panel, set its material color to #ffffff, restore the previous selected panel’s original color, and set the status text to `P<id> u=<u.toFixed(3)> v=<v.toFixed(3)>`, where u and v are the hit UV coordinates (u=0 at the panel’s left edge, v=0 at its bottom edge). If no panel is hit, clear the selection, restore all panel colors, and set the status text to `none`. Only one panel may be selected at a time.

4. Required API: Expose `window.pickAt(ndcX, ndcY)` that performs the same raycast and selection/status update as a pointer click and returns `{panelId, u, v}` for a hit or `null` for a miss. Expose `window.setCamera(index)` that sets the active camera to the given 0–3 index and returns that index. Expose `window.getState()` that returns `{cameraIndex, selectedPanelId, u, v, statusText, selectedColor}`; use `null` for `selectedPanelId`, `u`, `v`, and `selectedColor` when nothing is selected. `selectedColor` is the current material color of the selected panel as a lowercase hex string such as `#ffffff`.

5. Rendering: Render the active camera every frame with a render loop. The status panel must show the active camera label and the current status text. The app must work with no network requests, no external models, and no VR hardware.

6. Determinism: Do not animate the panels or cameras. The initial state is camera index 0, no selection, status text `none`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Add a 20 m × 20 m ground plane centered at the origin at y=0, color #20242c.",
    "action": "Inspect the live scene geometry for the ground plane and the three target panels.",
    "expected": "Ground plane is 20 by 20 m at y=0; panels are 4 by 3 m with +Z normals centered at P1=(-6,1.5,-4), P2=(0,1.5,-6), and P3=(6,1.5,-4).",
    "observation": "geometry",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "C1 is at (0,2,8) looking at (0,1.5,0) with fov 50.",
    "action": "Inspect the four camera objects and their transforms.",
    "expected": "C1–C4 match the specified positions, look-at targets, and fov values; near=0.1 and far=200.",
    "observation": "camera",
    "tolerance": "±0.01 m and ±0.1°",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Expose `window.setCamera(index)` that sets the active camera to the given 0–3 index and returns that index.",
    "action": "Call window.setCamera(2), then read window.getState().",
    "expected": "getState().cameraIndex is 2, and C3 remains at (10,3,6) looking at (6,1.5,-4).",
    "observation": "camera",
    "tolerance": "exact integer; ±0.01 m for position",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Raycast from the active camera through that NDC against the three panels.",
    "action": "With camera 0 active, call window.pickAt(0,0).",
    "expected": "Returns panelId 2 with u≈0.500 and v≈0.375, because the C1 forward ray hits P2 at world (0,1.125,-6).",
    "observation": "picking",
    "tolerance": "±0.01 for u and v",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "If no panel is hit, clear the selection, restore all panel colors, and set the status text to `none`.",
    "action": "Call window.pickAt(0.9,0.9) from camera 0, then read window.getState().",
    "expected": "Returns null; selectedPanelId is null; statusText is exactly \"none\".",
    "observation": "picking",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "set its material color to #ffffff",
    "action": "Call window.pickAt(0,0), then read window.getState().",
    "expected": "selectedPanelId is 2, selectedColor is \"#ffffff\", and statusText is \"P2 u=0.500 v=0.375\".",
    "observation": "picking",
    "tolerance": "exact string; ±0.001 for u and v",
    "critical": true
  },
  {
    "id": "T07",
    "requirement_quote": "C3 is at (10,3,6) looking at (6,1.5,-4) with fov 45.",
    "action": "Call window.setCamera(2), then call window.pickAt(0,0).",
    "expected": "Returns panelId 3 with u≈0.500 and v≈0.500, because the C3 forward ray hits P3 at its center.",
    "observation": "picking",
    "tolerance": "±0.01 for u and v",
    "critical": true
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
