# Ground grid, hover tile inspector, and traffic wrap fix for the looping city

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 14eb6632-904c-50c1-9c73-9084036435f7
类型: editing | 变体: technical | 能力: parametric_geometry

来源: https://github.com/liemhy-dev/looping_city/tree/f7ba2b2e28fc07596d3517db15f5b2c1786fc3f8

## 题面

You are extending the `looping_city` three.js demo (three.js r93, global scripts, no build step). The app places glTF city tiles on a 60-unit grid at `(x*60, 0, z*60)`, wraps the camera and cars by `LEAP = 240`, and animates cars with a forward raycast. Keep the existing tile grid, MapControls pan-only configuration, camera wrap thresholds (`x > 130`, `x < -120`, `z > 130`, `z < -120`), and car simulation intact except where changed below.

1. Procedural ground grid. In `initCity()`, add a `THREE.GridHelper` named `groundGrid` at `y = 0`, with 60-unit cell spacing, spanning at least `x, z ∈ [-360, 360]` (e.g., size 720 with 12 divisions), and a distinct center line color. It must not cast or receive shadows. Add it to the scene.

2. Hover tile inspector. Store each loaded `gltf.scene` in a module-level array (e.g. `tileList`). Reuse the existing `raycaster` and `mouse` vector. Each frame in `render()`, after `raycaster.setFromCamera(mouse, camera)`, intersect `tileList`. When a tile is hit, compute `gx = Math.round(tile.position.x / 60)` and `gz = Math.round(tile.position.z / 60)` and store them in a module-level `hovered = { gx, gz }`; when nothing is hit, set `hovered = null`. Highlight the hovered tile by setting its `scale` to `1.05` on all axes, and reset the previously hovered tile to `1.0` when it is no longer hovered.

3. State logger. Expose `window.log_stat()` returning a JSON-serializable object `{ camera: {x, y, z}, tileCount, carCount, hovered, cars: [{x, z, speed}] }`. `camera` is the live camera position; `tileCount` is the number of tile scenes added to the scene; `carCount` is `carList.length`; `hovered` is the current hovered object or `null`; `cars` lists each car's `position.x`, `position.z`, and `speed`, each rounded to 3 decimals.

4. Fix the car wrap bug. In `render()`, the z-bound wrap checks currently modify `car.position.x`; change them to modify `car.position.z`. Preserve the thresholds (`z < -320`, `z > 160`) and the `LEAP * 2` shift. Do not change the x-bound checks.

5. Preserve behavior. Do not alter the camera wrap thresholds, `LEAP`, the `cluster` grid, or the MapControls configuration.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "add a `THREE.GridHelper` named `groundGrid` at `y = 0`, with 60-unit cell spacing, spanning at least `x, z ∈ [-360, 360]`",
    "action": "Inspect the live scene for an object named `groundGrid`; read its position.y, its size/divisions, and its bounding extent in x and z.",
    "expected": "A GridHelper named `groundGrid` exists at y=0 with 60-unit spacing (size/divisions = 60) and spans at least ±360 in x and z; it does not cast or receive shadows.",
    "observation": "geometry",
    "tolerance": "±0.5 units on position and extent; spacing exact",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Expose `window.log_stat()` returning a JSON-serializable object",
    "action": "Call `window.log_stat()` and compare its `camera` field to the live camera position; check the presence and types of `tileCount`, `carCount`, `hovered`, and `cars`.",
    "expected": "`log_stat()` returns an object whose `camera` matches the live camera position, with numeric `tileCount` and `carCount`, `hovered` either null or `{gx, gz}`, and `cars` an array of `{x, z, speed}`.",
    "observation": "runtime",
    "tolerance": "camera ±0.01 units; structure exact",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "the z-bound wrap checks currently modify `car.position.x`; change them to modify `car.position.z`",
    "action": "Inspect the z-bound wrap branches in `render()` and, if cars are loaded, drive a car past z < -320 or z > 160 and observe which coordinate changes.",
    "expected": "The z-bound branches adjust `car.position.z` (not `car.position.x`) by `LEAP * 2`, keeping thresholds z < -320 and z > 160.",
    "observation": "transforms",
    "tolerance": "exact coordinate axis; shift = 480 units",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "compute `gx = Math.round(tile.position.x / 60)` and `gz = Math.round(tile.position.z / 60)`",
    "action": "Move the pointer over a loaded tile and read `log_stat().hovered`; compare gx/gz to the tile's world position divided by 60.",
    "expected": "When a tile is under the pointer, `hovered` equals `{gx: round(x/60), gz: round(z/60)}` for that tile; when the pointer is off all tiles, `hovered` is null.",
    "observation": "picking",
    "tolerance": "exact integers",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Highlight the hovered tile by setting its `scale` to `1.05` on all axes",
    "action": "Hover a tile and read its scale; move off and read the previously hovered tile's scale.",
    "expected": "The hovered tile's scale is 1.05 on all axes; the previously hovered tile returns to 1.0.",
    "observation": "transforms",
    "tolerance": "±0.01",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
