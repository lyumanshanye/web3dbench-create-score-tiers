# Ground-picking waypoint marker with a testable camera-ray API

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 421dbb4b-9e7c-57a8-abcd-3805cec099c1
类型: editing | 变体: technical | 能力: cameras_picking

来源: https://github.com/yasmeen2001234/r3f-Third-person-joysticks/tree/8dbcc54f1de8c0f6eb8cd61f3a76a9ef8415bfa1

## 题面

This Next.js + React Three Fiber demo renders a third-person character over a large gray ground mesh. The `<Canvas>` in `components/MainScene.tsx` already has an `onPointerDown` handler, but it only stores a screen-centered offset in `state` that nothing ever reads. Replace that dead hook with a real ground-picking system and expose a small deterministic API so the behavior can be checked without inspecting pixels.

1. **NDC mapping.** Add `window.to_ndc(clientX, clientY)` returning `{x, y}`. Read the live `<canvas>` element's `getBoundingClientRect()` and map with `x = ((clientX - rect.left) / rect.width) * 2 - 1` and `y = -((clientY - rect.top) / rect.height) * 2 + 1`. Round both components to 4 decimals.

2. **Camera ray.** Add `window.make_ray(ndcX, ndcY, cam)` where `cam = {position:[px,py,pz], target:[tx,ty,tz], fov, aspect, near, far}`. Build a `THREE.PerspectiveCamera`, set its position, call `lookAt(target)`, call `updateMatrixWorld()`, then use `THREE.Raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera)`. Return `{origin:[x,y,z], direction:[x,y,z]}` with the direction normalized and every component rounded to 4 decimals. For `cam = {position:[0,5,10], target:[0,0,0], fov:45, aspect:1, near:0.1, far:1000}` and `ndcX=0, ndcY=0` the result must be origin `[0,5,10]` and direction `[0,-0.4472,-0.8944]`.

3. **Ground intersection.** Add `window.pick_ground(ndcX, ndcY, cam)` that intersects the ray from requirement 2 with the horizontal plane `y = -0.5`, the top face of the existing ground mesh at `position={[0,-1,1]}` with a unit box scaled `[1000,1,1000]`. Return `{hit, point, distance}`. When the ray is parallel to the plane or points away from it, return `{hit:false, point:null, distance:null}`. For the example camera above at NDC `(0,0)` the result must be `point = [0,-0.5,-1]` and `distance ≈ 12.2984`.

4. **Marker.** Add a flat ring mesh named `pick-marker` (inner radius 0.4, outer radius 0.5, 32 segments) that starts hidden. Add `window.set_marker(x, z)` which places it at `(x, -0.49, z)`, rotates it `-Math.PI/2` about X so it lies on the ground, makes it visible, calls `invalidate()` from `useThree` so the `frameloop='demand'` canvas redraws, and returns the marker's world position as `[x, y, z]`. Add `window.log_marker()` returning `{visible, position:[x,y,z], rotation:[x,y,z]}`.

5. **Wiring.** The `<Canvas>` `onPointerDown` must call `to_ndc` and then `pick_ground`, using the live camera's world position, its forward direction as the target, and its `fov`, `aspect`, `near`, `far`. On a hit, move the marker to the hit point. Delete the unused `state`/`setState` pair.

6. **Preserve** the existing character, `Floor` collider, sky, lights, ground mesh, and camera options. The picking feature must keep working when the FBX character fails to load.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "`x = ((clientX - rect.left) / rect.width) * 2 - 1`",
    "action": "Set the browser viewport so the canvas bounding rect is left=0, top=0, width=800, height=600, then call `window.to_ndc(600, 150)`.",
    "expected": "Returns `{x: 0.5, y: 0.5}`; also verify `window.to_ndc(0, 0)` returns `{x: -1, y: 1}` and `window.to_ndc(800, 600)` returns `{x: 1, y: -1}`.",
    "observation": "camera",
    "tolerance": "±0.0001",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "the result must be origin `[0,5,10]` and direction `[0,-0.4472,-0.8944]`",
    "action": "Call `window.make_ray(0, 0, {position:[0,5,10], target:[0,0,0], fov:45, aspect:1, near:0.1, far:1000})`.",
    "expected": "Returns origin `[0, 5, 10]` and a unit-length direction `[0, -0.4472, -0.8944]`.",
    "observation": "camera",
    "tolerance": "±0.0002 per component",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "the result must be `point = [0,-0.5,-1]` and `distance ≈ 12.2984`",
    "action": "Call `window.pick_ground(0, 0, {position:[0,5,10], target:[0,0,0], fov:45, aspect:1, near:0.1, far:1000})`.",
    "expected": "Returns `hit: true`, `point` equal to `[0, -0.5, -1]`, and `distance` equal to 12.2984.",
    "observation": "picking",
    "tolerance": "±0.001",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "When the ray is parallel to the plane or points away from it, return `{hit:false, point:null, distance:null}`",
    "action": "Call `window.pick_ground(0, 0, {position:[0,5,10], target:[10,5,10], fov:45, aspect:1, near:0.1, far:1000})` (horizontal ray) and then `window.pick_ground(0, 0, {position:[0,5,10], target:[0,20,10], fov:45, aspect:1, near:0.1, far:1000})` (ray pointing up).",
    "expected": "Both calls return `{hit: false, point: null, distance: null}` and do not throw.",
    "observation": "picking",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Add a flat ring mesh named `pick-marker` (inner radius 0.4, outer radius 0.5, 32 segments) that starts hidden.",
    "action": "After page load, traverse the scene graph for an object named `pick-marker` and read its geometry parameters and `visible` flag.",
    "expected": "A ring geometry with innerRadius 0.4, outerRadius 0.5, thetaSegments 32 exists and `visible` is `false` before any pick.",
    "observation": "geometry",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "places it at `(x, -0.49, z)`, rotates it `-Math.PI/2` about X",
    "action": "Call `window.set_marker(2, -3)` and then `window.log_marker()`.",
    "expected": "`log_marker()` reports `visible: true`, `position` equal to `[2, -0.49, -3]`, and `rotation` equal to `[-1.5708, 0, 0]`; the returned value of `set_marker` matches the same position.",
    "observation": "transforms",
    "tolerance": "±0.001",
    "critical": true
  },
  {
    "id": "T07",
    "requirement_quote": "The `<Canvas>` `onPointerDown` must call `to_ndc` and then `pick_ground`",
    "action": "Dispatch a `pointerdown` event at the center of the canvas element, then call `window.log_marker()`.",
    "expected": "The marker becomes visible and its `position[1]` equals -0.49, confirming the click path ran through `to_ndc` and `pick_ground` and updated the marker.",
    "observation": "picking",
    "tolerance": "±0.001 on y",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: no_record
