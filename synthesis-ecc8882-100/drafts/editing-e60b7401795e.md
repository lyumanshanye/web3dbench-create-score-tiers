# Mouse and scripted vertex placement for Okyp's triangle modeler

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: e60b7401-795e-5d13-a4db-6899435d5518
类型: editing | 变体: specific | 能力: parametric_geometry

来源: https://github.com/marcteys/okyp/tree/21b1fcce0ce6e2f7b66fb34108c9c62fecf63246

## 题面

Okyp currently builds triangles only from Leap Motion gestures, so the modeling pipeline cannot be driven or tested without the hardware. Extend the existing app so the same triangle-creation pipeline can be driven by the mouse and by a small scripted API, without changing the existing geometry, materials, camera, or Leap path.

Scene conventions: world units match the existing scene (SCENE_SIZE = 1000). The ground plane is y = 0. The main camera must stay at its initial position (0, 1000, 2000) looking at the origin with fov 60. proxVal stays 180 scene units.

1. Scripted placement — expose `window.placePointAt(x, y, z)`. It sets the active cursor to the given world coordinates and runs the existing A→B→C point state machine (the same one `createPoint()` uses). Each placed point must be stored as an independent copy (clone the vector), so later placements never mutate earlier vertices. Return `{ index, snapped, vertex, triangleCreated }`: `index` is the 0-based placement index, `snapped` is true when the point was welded to an existing vertex, `vertex` is the final stored [x, y, z], and `triangleCreated` is true when this placement completed a triangle.

2. Proximity welding — keep the existing rule: a new point is welded to the nearest previously stored vertex whose distance is strictly less than proxVal (180). Distance exactly 180 is not welded. Welded points reuse the existing vertex coordinates and set `snapped` true.

3. State log — expose `window.log_stat()` returning a JSON object `{ pointCount, triangleCount, snappedCount, vertices }`. `pointCount` is the number of placements, `triangleCount` the number of triangle meshes created, `snappedCount` the number of welded placements, and `vertices` the stored vertex coordinates in placement order as arrays `[x, y, z]`.

4. Reset — expose `window.resetScene()` that removes every triangle and vertex sphere created by the app, empties the point/triangle arrays, and resets the placement counter so the next placement is index 0.

5. Mouse placement — a left click that does not drag (pointer down and up within a few pixels) must raycast from the camera through the pointer onto the y = 0 plane and place a point at the intersection using the same state machine; dragging must still orbit the camera via the existing controls. Clicking the exact canvas center must place a point at approximately (0, 0, 0) (tolerance 5 units).

6. Preserve behavior — triangle meshes must still be built as a THREE.Geometry with one Face3(0, 1, 2), computeFaceNormals(), and the existing blue MeshPhongMaterial; vertex spheres keep the existing radius-10 sphere marker. The Leap gesture path must remain functional.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "`triangleCount` the number of triangle meshes created",
    "action": "Call resetScene(); then placePointAt(0,0,0), placePointAt(300,0,0), placePointAt(0,0,300); then read log_stat().",
    "expected": "log_stat() reports pointCount 3, triangleCount 1, snappedCount 0; the third placement returns triangleCreated true and vertex [0,0,300].",
    "observation": "geometry",
    "tolerance": "exact integer counts; vertex coordinates within 0.001 units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "a new point is welded to the nearest previously stored vertex whose distance is strictly less than proxVal (180)",
    "action": "Call resetScene(); placePointAt(0,0,0); placePointAt(100,0,0); read the second return value and log_stat().",
    "expected": "Second placement returns snapped true and vertex [0,0,0]; log_stat() reports pointCount 2, snappedCount 1, vertices [[0,0,0],[0,0,0]].",
    "observation": "geometry",
    "tolerance": "exact booleans; coordinates within 0.001 units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Distance exactly 180 is not welded.",
    "action": "resetScene(); placePointAt(0,0,0); placePointAt(179,0,0) -> expect snapped true. resetScene(); placePointAt(0,0,0); placePointAt(180,0,0) -> expect snapped false.",
    "expected": "Distance 179 welds (snapped true, vertex [0,0,0]); distance exactly 180 does not weld (snapped false, vertex [180,0,0]).",
    "observation": "geometry",
    "tolerance": "exact booleans; coordinates within 0.001 units",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "removes every triangle and vertex sphere created by the app",
    "action": "Place three points to create a triangle, then call resetScene() and read log_stat(); then placePointAt(0,0,0) and read its index.",
    "expected": "log_stat() reports pointCount 0, triangleCount 0, snappedCount 0, vertices []; the next placePointAt returns index 0.",
    "observation": "serialization",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Clicking the exact canvas center must place a point at approximately (0, 0, 0)",
    "action": "Load the page without moving the camera; dispatch a pointer down and up at the exact canvas center; read log_stat().",
    "expected": "A point is placed at approximately (0,0,0) within 5 units; log_stat() pointCount increases by 1.",
    "observation": "picking",
    "tolerance": "5 world units",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "expose `window.log_stat()` returning a JSON object",
    "action": "Call log_stat() on a fresh scene and inspect the returned object shape.",
    "expected": "Returns a JSON object with numeric pointCount, triangleCount, snappedCount and an array vertices of [x,y,z] triples.",
    "observation": "serialization",
    "tolerance": "exact keys and types",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
