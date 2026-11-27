# Affine Triangle Weaver

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: eb02e9de-42fe-5873-97f3-4ab4a694a857
类型: creation | 变体: technical | 能力: parametric_geometry

来源: https://github.com/nicoptere/FluffyPredator/tree/a857d75cab12ef3e5bdca0bf74e3d1b089e74932

## 题面

Build a standalone Three.js page called “Affine Triangle Weaver”. Use a clean starter; do not load models, textures, or network assets. Work in meters with Y up. The page must demonstrate exact triangle-to-triangle affine alignment on an instanced mesh. 1. Distribution mesh: create a non-indexed `THREE.IcosahedronGeometry(1.0, 1)` (80 triangular faces). Deform every vertex radially with `r = 1 + 0.25 * Math.sin(3*x) * Math.cos(2*y) + 0.15 * z`, where x, y, and z are the original unit-sphere vertex coordinates, then recompute face normals. Keep the 80 destination triangles and their unit normals in a deterministic array. Add a visible mesh named `distribution` rendered as a dark wireframe or low-opacity solid. 2. Source triangle: define a unit equilateral triangle in the XY plane with vertices at angles 0°, 120°, and 240° on the unit circle: `(1,0,0)`, `(-0.5, 0.8660254, 0)`, `(-0.5, -0.8660254, 0)`. For each destination face, compute a 4x4 matrix that maps the source triangle exactly onto that face, including shear. Use the face centroid and face normal to build the orientation, then solve the 2D affine transform in the face plane. Do not approximate with translation/rotation/scale. You may implement the triangle-to-triangle affine solve directly; no external library is required. 3. Instanced rendering: build a `THREE.InstancedBufferGeometry` whose blueprint is the source triangle. Pass each face matrix as four `InstancedBufferAttribute`s of itemSize 4 named `transformsCol0` through `transformsCol3`, and pass the face normal as a vec3 attribute. Use a `RawShaderMaterial` whose vertex shader reconstructs `mat4(transformsCol0, transformsCol1, transformsCol2, transformsCol3)` and transforms the blueprint. The fragment shader must color by the transformed normal. Set `frustumCulled = false` on the instanced mesh and name it `weave`. 4. Mode toggle: add a button `#mode-toggle` that switches between `matrix` and `trs`. In `matrix` mode use the four-column matrix path; `maxAlignmentError` must be at most `1e-4`. In `trs` mode decompose each face matrix into translation, quaternion, and scale and pass those as three attributes; at least one face must have `maxAlignmentError` greater than `0.01`. The toggle must update the rendered mesh without reloading the page. 5. Deterministic inspection: expose `window.weaveStats()` returning a JSON object with `{ mode, faceCount, maxAlignmentError, sampleMatrix, sampleNormal }`. `faceCount` must be 80. `maxAlignmentError` is the maximum Euclidean distance between a transformed source vertex and its destination face vertex across all faces, using the current mode. `sampleMatrix` is the 16-element array of the first face's exact affine matrix in column-major order, independent of mode. `sampleNormal` is the first face's unit normal. Also expose `window.setWeaveMode(mode)` to set `matrix` or `trs` programmatically. 6. Camera and scene: use a perspective camera at `(3.2, 2.4, 3.6)` looking at `(0,0,0)`, enable OrbitControls, set the background to `#101010`, and add a ground grid at `y = -1.5`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "create a non-indexed `THREE.IcosahedronGeometry(1.0, 1)` (80 triangular faces)",
    "action": "Load the page, call window.weaveStats(), and inspect the scene graph for a mesh named distribution.",
    "expected": "faceCount is 80 and a visible distribution mesh exists.",
    "observation": "geometry",
    "tolerance": "exact integer",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "`maxAlignmentError` must be at most `1e-4`",
    "action": "Call window.setWeaveMode('matrix'), then call window.weaveStats().",
    "expected": "mode is 'matrix' and maxAlignmentError <= 1e-4.",
    "observation": "transforms",
    "tolerance": "1e-4",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "at least one face must have `maxAlignmentError` greater than `0.01`",
    "action": "Call window.setWeaveMode('trs'), then call window.weaveStats().",
    "expected": "mode is 'trs' and maxAlignmentError > 0.01.",
    "observation": "transforms",
    "tolerance": "0.01",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Set `frustumCulled = false` on the instanced mesh and name it `weave`.",
    "action": "Inspect the scene graph for the instanced mesh and read its frustumCulled property.",
    "expected": "A mesh named weave exists, has 80 instances, and frustumCulled is false.",
    "observation": "geometry",
    "tolerance": "exact",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "use a perspective camera at `(3.2, 2.4, 3.6)` looking at `(0,0,0)`",
    "action": "Read the active camera position and the OrbitControls target.",
    "expected": "Camera position is (3.2, 2.4, 3.6) within 1e-3 and orbit target is (0,0,0).",
    "observation": "camera",
    "tolerance": "1e-3",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "expose `window.weaveStats()` returning a JSON object with `{ mode, faceCount, maxAlignmentError, sampleMatrix, sampleNormal }`",
    "action": "Call window.weaveStats() and parse the returned JSON.",
    "expected": "The object has the five named fields; sampleMatrix has 16 numbers and sampleNormal has 3 numbers.",
    "observation": "runtime",
    "tolerance": "exact keys",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "add a button `#mode-toggle` that switches between `matrix` and `trs`",
    "action": "Click #mode-toggle and call window.weaveStats() before and after.",
    "expected": "The mode changes between matrix and trs and the rendered mesh updates without a page reload.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
