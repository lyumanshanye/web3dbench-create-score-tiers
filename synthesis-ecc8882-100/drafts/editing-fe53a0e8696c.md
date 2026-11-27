# Data-driven spherical hotspot layer with raycast picking

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: fe53a0e8-696c-515d-bfce-9a54c312b6e5
类型: editing | 变体: technical | 能力: parametric_geometry

来源: https://github.com/inannan423/csspano/tree/3e01bf06e2d048a8856ef84e9018bb6e69af9f97

## 题面

You are extending the existing Vue 2 + three.js panorama viewer in `src/view/Main.vue`. The current view renders a single equirectangular panorama on a `THREE.SphereGeometry(130, 256, 256)` with `side: THREE.DoubleSide`, an `OrbitControls` camera at `(0, 0, 10)`, and a keyframe auto-rotate animation. Keep all of that working. Your job is to add a data-driven hotspot layer.

1. Hotspot registry. Add an inline JSON array of four hotspots, each with `id`, `label`, `azimuth` (degrees), `elevation` (degrees), and `target`:
   - `{"id":"h1","label":"闪现","azimuth":0,"elevation":0,"target":"enter"}`
   - `{"id":"h2","label":"返回","azimuth":90,"elevation":0,"target":"backtrack"}`
   - `{"id":"h3","label":"内景","azimuth":180,"elevation":0,"target":"enter"}`
   - `{"id":"h4","label":"出口","azimuth":270,"elevation":0,"target":"backtrack"}`

2. Position formula. For sphere radius `R = 130`, compute each hotspot's world position as `x = R·cos(elevation)·sin(azimuth)`, `y = R·sin(elevation)`, `z = R·cos(elevation)·cos(azimuth)`, with angles in degrees.

3. Geometry. Create one `THREE.PlaneGeometry(16, 10)` mesh per hotspot, set `mesh.name` to the hotspot `id`, place it at the computed position, give it a `side: THREE.DoubleSide` material, and add it to the scene. Do not include the panorama sphere in the hotspot set.

4. State logging. Expose `window.log_hotspots()` returning an array of `{id, position:[x,y,z]}` for all four hotspots, in registry order.

5. Picking. Expose `window.pick_at(ndcX, ndcY)` that builds a `THREE.Raycaster` from the current camera through the given normalized device coordinates, intersects only the hotspot planes, and returns the `id` of the nearest hit, or `null` if nothing is hit.

6. Preserve behavior. Keep the sphere radius 130, the `DoubleSide` sphere material, the `OrbitControls` setup, and the auto-rotate `AnimationMixer` clip running; do not regress the existing double-click scene-switch interaction.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create one `THREE.PlaneGeometry(16, 10)` mesh per hotspot, set `mesh.name` to the hotspot `id`",
    "action": "Inspect the live scene graph after mount and list all meshes whose name is h1, h2, h3, or h4, reading each mesh's world position.",
    "expected": "Four meshes named h1..h4 exist at world positions h1=(0,0,130), h2=(130,0,0), h3=(0,0,-130), h4=(-130,0,0).",
    "observation": "geometry",
    "tolerance": "±0.5 units on each coordinate",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Expose `window.log_hotspots()` returning an array of `{id, position:[x,y,z]}` for all four hotspots, in registry order.",
    "action": "Call window.log_hotspots() and compare the returned array to the expected registry-order positions.",
    "expected": "Returns four entries in order h1,h2,h3,h4 with positions (0,0,130), (130,0,0), (0,0,-130), (-130,0,0).",
    "observation": "transforms",
    "tolerance": "±0.5 units on each coordinate",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "returns the `id` of the nearest hit, or `null` if nothing is hit",
    "action": "Call window.pick_at(0, 0) with the default camera at (0,0,10) looking at the origin.",
    "expected": "Returns the string 'h3' (the hotspot at (0,0,-130) directly ahead of the camera).",
    "observation": "picking",
    "tolerance": "exact string match",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Keep the sphere radius 130, the `DoubleSide` sphere material",
    "action": "Inspect the panorama sphere mesh in the scene graph and read its geometry parameters and material side.",
    "expected": "The sphere geometry has radius 130 and the material side is THREE.DoubleSide.",
    "observation": "geometry",
    "tolerance": "exact radius 130; side must equal THREE.DoubleSide",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "the auto-rotate `AnimationMixer` clip running",
    "action": "Check that an AnimationMixer with a running clip targeting the sphere rotation still exists and advances over time.",
    "expected": "The auto-rotate clip is present and playing (mixer/action not paused by default).",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "intersects only the hotspot planes",
    "action": "Call window.pick_at(0.95, 0.95) with the default camera.",
    "expected": "Returns null because the corner ray misses all four hotspot planes.",
    "observation": "picking",
    "tolerance": "exact null",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
