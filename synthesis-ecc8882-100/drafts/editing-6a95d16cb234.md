# Heightmap terrain grid replacing the single triangle in basic_triangle

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 6a95d16c-b234-52a5-bd87-d39fc27d661b
类型: editing | 变体: specific | 能力: parametric_geometry

来源: https://github.com/yomotsu/threejs-examples/tree/99d5ef2d9948d2f36707124e544e6db51abd2942

## 题面

You are editing the frozen demo at `basic_triangle/index.html` (three.js r49, loaded from `../lib/Three_r49.js`). The page currently builds one hand-written triangle from three `THREE.Vector3` vertices, pushes a single `THREE.Face3(0,1,2)`, calls `geom.computeFaceNormals()`, and renders once with `MeshNormalMaterial`. Keep the page self-contained (no network assets, no new libraries) and keep the existing `DOMContentLoaded` bootstrap, renderer creation, and single-render flow. Replace the single triangle with a parametric heightmap terrain.

1. Grid fixture and vertex layout. Use this inline fixture, where rows index Z and columns index X:
`var HEIGHTS = [[0,1,2,1,0],[1,3,4,3,1],[2,4,6,4,2],[1,3,4,3,1],[0,1,2,1,0]];`
The grid is 5 columns by 5 rows. Cell spacing is 20 units in X and 20 units in Z. The vertex for column `c` and row `r` sits at `x = c*20`, `y = HEIGHTS[r][c]*10`, `z = r*20`, and its index is `r*5 + c`. The terrain therefore has 25 vertices and spans X 0..80, Z 0..80, Y 0..60.

2. Faces. For every cell `(c, r)` with `c` in 0..3 and `r` in 0..3, push exactly two triangles in this order, using `i(c,r) = r*5 + c`:
- `Face3(i(c,r), i(c,r+1), i(c+1,r+1))`
- `Face3(i(c,r), i(c+1,r+1), i(c+1,r))`
The total face count must be 32, and every face normal produced by `computeFaceNormals()` must have a positive Y component.

3. UVs. Push one entry into `geom.faceVertexUvs[0]` per face, in the same vertex order as that face, with `u = c/4` and `v = r/4` for the vertex at column `c`, row `r`. The first face's UVs are therefore `(0,0)`, `(0,0.25)`, `(0.25,0.25)`.

4. Rebuild API. Expose a top-level `window.buildTerrain(heights)` that accepts a rectangular 2D array (rows = Z, columns = X, at least 2x2), replaces the current terrain geometry on the existing mesh, re-renders the scene, and returns `{ vertexCount, faceCount, minY, maxY }`, where `minY` and `maxY` are world-space Y extents (height * 10). Hoist the renderer, scene, camera, and mesh references out of the `DOMContentLoaded` closure as needed so the function can reach them. On page load, call `window.buildTerrain(HEIGHTS)` with the fixture above.

5. Camera. After the terrain is built, set `camera.position.set(40, 120, 160)` and `camera.lookAt(new THREE.Vector3(40, 0, 40))` so the whole terrain is framed, then render.

6. Material. Keep `THREE.MeshNormalMaterial` on the terrain mesh; do not add lights, textures, or animation loops.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "The terrain therefore has 25 vertices and spans X 0..80, Z 0..80, Y 0..60.",
    "action": "Load the page, locate the terrain mesh in the scene, and read its geometry vertex count and computed bounding box.",
    "expected": "The terrain geometry has exactly 25 vertices, and its bounding box is X 0..80, Y 0..60, Z 0..80 (within 1e-3).",
    "observation": "geometry",
    "tolerance": "vertex count exact; bounding box +/- 0.001 units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "The vertex for column `c` and row `r` sits at `x = c*20`, `y = HEIGHTS[r][c]*10`, `z = r*20`, and its index is `r*5 + c`.",
    "action": "Read the position attribute of the terrain geometry and inspect the vertex at index 12 (column 2, row 2).",
    "expected": "Vertex index 12 is at (40, 60, 40); vertex index 0 is at (0, 0, 0) and vertex index 24 is at (80, 0, 80).",
    "observation": "geometry",
    "tolerance": "+/- 0.001 units per component",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "The total face count must be 32, and every face normal produced by `computeFaceNormals()` must have a positive Y component.",
    "action": "Count the faces in the terrain geometry and read every face normal after the page has rendered.",
    "expected": "Exactly 32 faces, and all 32 face normals have a Y component strictly greater than 0 (the minimum observed value is about 0.577 for the steepest cell).",
    "observation": "geometry",
    "tolerance": "face count exact; normal Y sign strict, magnitude not scored",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "The first face's UVs are therefore `(0,0)`, `(0,0.25)`, `(0.25,0.25)`.",
    "action": "Read `geometry.faceVertexUvs[0]` and inspect the first entry, then confirm the array length matches the face count.",
    "expected": "`faceVertexUvs[0]` has 32 entries; entry 0 is [(0,0), (0,0.25), (0.25,0.25)] in that vertex order.",
    "observation": "geometry",
    "tolerance": "+/- 0.0001 per UV component",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "returns `{ vertexCount, faceCount, minY, maxY }`, where `minY` and `maxY` are world-space Y extents (height * 10)",
    "action": "Call `window.buildTerrain(HEIGHTS)` from the console with the fixture array and inspect the returned object.",
    "expected": "Returns `{ vertexCount: 25, faceCount: 32, minY: 0, maxY: 60 }`.",
    "observation": "runtime",
    "tolerance": "counts exact; minY/maxY +/- 0.001",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "accepts a rectangular 2D array (rows = Z, columns = X, at least 2x2), replaces the current terrain geometry on the existing mesh",
    "action": "Call `window.buildTerrain([[0,0],[0,0]])` and then re-read the live scene mesh's geometry.",
    "expected": "The call returns `{ vertexCount: 4, faceCount: 2, minY: 0, maxY: 0 }` and the scene mesh now holds a geometry with 4 vertices and 2 faces (the previous 25-vertex geometry is gone).",
    "observation": "geometry",
    "tolerance": "counts exact; minY/maxY +/- 0.001",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "set `camera.position.set(40, 120, 160)` and `camera.lookAt(new THREE.Vector3(40, 0, 40))`",
    "action": "After load, read the camera position and derive its world forward vector as the negated third column of `camera.matrixWorld`.",
    "expected": "Camera position is (40, 120, 160) and the forward vector has dot product greater than 0.999 with normalize((0, -120, -120)).",
    "observation": "camera",
    "tolerance": "position +/- 0.5 units; direction dot > 0.999 (about 2.6 degrees)",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
