# Raycast Planet Picking and Camera Focus

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 05a5d467-5bf2-5dff-9efc-96abfee3e07c
类型: editing | 变体: technical | 能力: cameras_picking

来源: https://github.com/ANONYMOUS-U7P4L/BEST/tree/6bc3bf40fc89464d9cd5527a9ceb5e3dfd124cdc

## 题面

Edit the existing canvas-sketch solar-system demo in `sketch.js`. Preserve the current scene, textures, OrbitControls, and per-frame animation. Add deterministic pointer picking and camera focus.

1. **Body registry.** Assign `userData.bodyId` to each rendered body mesh using these exact IDs: `sun`, `mercury`, `venus`, `earth`, `moon`, `mars`, `jupiter`, and maintain a lookup from bodyId to mesh. The Moon is nested under Earth; use its world position for focus. Do not include Saturn in the pickable set because `saturnGroup` is not added to the scene in the baseline.

2. **Click picking.** On `pointerdown` on the canvas (`context.canvas`), record the client position. On `pointerup`, if the pointer moved no more than 4 CSS pixels, convert the release position to normalized device coordinates using the canvas bounding rect and raycast with `THREE.Raycaster` against the pickable meshes (recursive `true`). If the first intersection's object has a `bodyId`, set `selectedBodyId` to that ID; otherwise set it to `null`. Do not pick on drags larger than 4 pixels.

3. **Camera focus.** When a body is selected, disable OrbitControls (`controls.enabled = false`) and linearly animate the camera over 0.6 seconds to `bodyWorld + normalize(camera.position - bodyWorld) * 8`, using the camera position and body world position captured at selection time. During the transition, call `camera.lookAt(bodyWorld)`. After the transition, set `controls.target.copy(bodyWorld)` and re-enable OrbitControls (`controls.enabled = true`). If the camera is exactly at `bodyWorld`, use direction `(0, 0, 1)`.

4. **Reset.** Pressing `Escape` clears `selectedBodyId` and linearly animates the camera back to `(21, 2, -100)` with target `(0, 0, 0)` over 0.6 seconds, then re-enables OrbitControls.

5. **State logging.** Expose `window.getPickState()` returning `{ selectedBodyId, camera: [x,y,z], target: [x,y,z], bodyWorld: [x,y,z] | null, pickableBodyIds: string[], bodies: { [id]: [x,y,z] } }`, where `bodyWorld` is the focus target captured at selection time, or `null` when no body is selected. Also expose `window.getBodyScreenPosition(bodyId)` returning `[x, y]` in CSS pixels relative to the canvas, or `null` if the ID is not pickable. These functions must read live scene state.

6. **Preserve animation.** Do not remove or pause the existing per-body rotation updates in `render({ time })`; picking and camera transitions must not stop the render loop.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Assign `userData.bodyId` to each rendered body mesh using these exact IDs: `sun`, `mercury`, `venus`, `earth`, `moon`, `mars`, `jupiter`, and maintain a lookup from bodyId to mesh.",
    "action": "Read `window.getPickState().pickableBodyIds`; also verify via `window.getBodyScreenPosition` that each ID returns a non-null position.",
    "expected": "pickableBodyIds equals the seven IDs in any order; each ID returns non-null from getBodyScreenPosition; Saturn returns null.",
    "observation": "geometry",
    "tolerance": "exact set equality",
    "critical": false
  },
  {
    "id": "T02",
    "requirement_quote": "If the first intersection's object has a `bodyId`, set `selectedBodyId` to that ID; otherwise set it to `null`.",
    "action": "Call `window.getBodyScreenPosition('earth')`, dispatch pointerdown and pointerup at that CSS pixel, then read `window.getPickState().selectedBodyId`.",
    "expected": "selectedBodyId === 'earth'.",
    "observation": "picking",
    "tolerance": "exact string",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Do not pick on drags larger than 4 pixels.",
    "action": "Dispatch pointerdown at (100,100), pointermove to (120,100), pointerup at (120,100), then read selectedBodyId.",
    "expected": "selectedBodyId remains unchanged (no new pick).",
    "observation": "picking",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "linearly animate the camera over 0.6 seconds to `bodyWorld + normalize(camera.position - bodyWorld) * 8`, using the camera position and body world position captured at selection time",
    "action": "Select Earth, wait 0.7 s, read `getPickState()`; compute distance from camera to bodyWorld and compare target to bodyWorld.",
    "expected": "distance = 8 ± 0.2; target equals bodyWorld within 0.01 per component.",
    "observation": "camera",
    "tolerance": "±0.2 distance, ±0.01 components",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Pressing `Escape` clears `selectedBodyId` and linearly animates the camera back to `(21, 2, -100)` with target `(0, 0, 0)` over 0.6 seconds",
    "action": "After selecting Earth, dispatch Escape, wait 0.7 s, read `getPickState()`.",
    "expected": "selectedBodyId null; bodyWorld null; camera ≈ (21,2,-100) ±0.1; target ≈ (0,0,0) ±0.01.",
    "observation": "camera",
    "tolerance": "±0.1 camera, ±0.01 target",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "where `bodyWorld` is the focus target captured at selection time, or `null` when no body is selected",
    "action": "Select Moon via `getBodyScreenPosition('moon')`, then immediately read `getPickState().bodyWorld` and `bodies.moon`.",
    "expected": "bodyWorld is within 0.1 of bodies.moon and is not the local offset (1.4,0.4,0).",
    "observation": "transforms",
    "tolerance": "±0.1",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "Do not remove or pause the existing per-body rotation updates in `render({ time })`",
    "action": "Record `getPickState().bodies.earth` at t0 and t0+0.5 s while no selection is active.",
    "expected": "positions differ by more than 0.01 in at least one component, proving animation continues.",
    "observation": "animation",
    "tolerance": ">0.01 change",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
