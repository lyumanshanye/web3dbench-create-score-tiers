# Deterministic seeded diamond-square island with a heightmap stats API

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 987fa731-8b8a-5856-9ab8-41a84a133abb
类型: editing | 变体: specific | 能力: parametric_geometry

来源: https://github.com/johnhckuo/Island_Generator/tree/73aab094244d4ef5f4717f3766c3da4846a0c5be

## 题面

The `shader/` demo in this repository renders a diamond-square island. Its heightmap is currently non-reproducible because `TerrainBuilder.diamondSquare()` calls `Math.random()`, and the border ring is adjusted with a decrement instead of being assigned. Make the generator deterministic and expose a small query API so the scene can be inspected without reading pixels. Work only in `shader/terrain.js` and `shader/main.js`; keep the existing scene, camera, OrbitControls, dat.GUI panel, and shader materials.

1. Seeded PRNG. Extend the constructor to `TerrainBuilder(width, height, segments, smoothingFactor, boundaryHeight, seed)`. `seed` is a 32-bit integer; when omitted use `1`. Replace every `Math.random()` call with a single PRNG instance created once per `diamondSquare()` call from this exact generator:

```js
function mulberry32(a) {
  return function() {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
```

2. No instance mutation. `diamondSquare()` must not modify `this.smoothingFactor`; use a local roughness variable that halves each octave. Calling `diamondSquare()` twice on the same instance with the same seed must return element-wise identical arrays.

3. Border and offset semantics. After the fractal passes, add `boundaryHeight` exactly once to every interior cell (`1 <= i <= segments-1`, `1 <= j <= segments-1`) and assign the border ring (`i === 0 || j === 0 || i === segments || j === segments`) to exactly `-boundaryHeight`. With the demo defaults (`segments = 64`, `boundaryHeight = 50`) every border cell must equal `-50`.

4. Heightmap to mesh. `generateHeight(...)` must keep writing `land.geometry.vertices[index].y = terrain[i][j]` in row-major order (`i` outer, `j` inner) and call `computeVertexNormals()`. The land mesh must stay at position `(0, 0, 0)` and its geometry bounding box Y extent must equal `max - min` of the heightmap within `1e-3`.

5. Stats API. Define `window.terrainStats()` returning a plain object `{seed, segments, min, max, mean, border, landFraction, checksum}` computed from the current heightmap. `min`, `max` and `mean` are taken over the `segments x segments` block `0 <= i < segments`, `0 <= j < segments` (the cells copied into the mesh). `border` is the value of cell `[0][0]`. `landFraction` is the number of interior cells with height greater than `0` divided by `(segments-1)^2`. `checksum` is the sum of `Math.round(h * 100)` over the same `segments x segments` block in row-major order (`i` outer, `j` inner), as an integer.

6. Regeneration. Define `window.regenerate(seed)` that rebuilds the heightmap in place with the given seed, refreshes the mesh vertices and normals, and leaves the scene child count unchanged. Two calls with the same seed must produce the same `checksum`; two calls with different seeds must produce different `checksum` values.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Calling `diamondSquare()` twice on the same instance with the same seed must return element-wise identical arrays.",
    "action": "In the browser console run `var b = new TerrainBuilder(64, 64, 64, 500, 50, 7); var r1 = b.diamondSquare(); var r2 = b.diamondSquare();` and compare every cell of the two 65x65 arrays.",
    "expected": "All 4225 cells match pairwise with no difference above 1e-9, and `b.smoothingFactor` is still 500 after both calls.",
    "observation": "geometry",
    "tolerance": "1e-9 absolute per cell",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "every border cell must equal `-50`",
    "action": "Run `var t = new TerrainBuilder(64, 64, 64, 500, 50, 3).diamondSquare();` and read `t[0][j]`, `t[i][0]`, `t[64][j]` and `t[i][64]` for all `0 <= i, j <= 64`.",
    "expected": "Every border cell equals exactly -50; no border cell retains a raw fractal value.",
    "observation": "geometry",
    "tolerance": "exact (0)",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "its geometry bounding box Y extent must equal `max - min` of the heightmap within `1e-3`",
    "action": "Call `window.regenerate(11)`, read `window.terrainStats()`, then call `land.geometry.computeBoundingBox()` and read `land.geometry.boundingBox.max.y - land.geometry.boundingBox.min.y`.",
    "expected": "The bounding box Y extent equals `stats.max - stats.min` within 1e-3.",
    "observation": "geometry",
    "tolerance": "1e-3 absolute",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "The land mesh must stay at position `(0, 0, 0)`",
    "action": "After `window.regenerate(11)`, read `land.position.x`, `land.position.y`, `land.position.z` and confirm the original 5000x5000 water surface is still a child of the scene.",
    "expected": "land.position is (0, 0, 0) and the pre-existing water surface mesh remains in the scene graph.",
    "observation": "transforms",
    "tolerance": "1e-6 per component",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Two calls with the same seed must produce the same `checksum`",
    "action": "Call `window.regenerate(42)` and record `window.terrainStats().checksum`; call `window.regenerate(42)` again and record it; then call `window.regenerate(43)` and record it.",
    "expected": "The two seed-42 checksums are identical integers and the seed-43 checksum differs from both.",
    "observation": "runtime",
    "tolerance": "exact integer equality",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "leaves the scene child count unchanged",
    "action": "Record `scene.children.length`, call `window.regenerate(5)` three times, then record `scene.children.length` again.",
    "expected": "The scene child count is identical before and after the three regenerations.",
    "observation": "runtime",
    "tolerance": "exact integer equality",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "`landFraction` is the number of interior cells with height greater than `0` divided by `(segments-1)^2`",
    "action": "Call `window.terrainStats()` and check the returned object has keys seed, segments, min, max, mean, border, landFraction, checksum; then recompute landFraction from the live heightmap.",
    "expected": "All eight keys are present, `0 <= landFraction <= 1`, and the reported value matches the recomputed count of interior cells with height > 0 divided by 3969.",
    "observation": "serialization",
    "tolerance": "1e-9 absolute",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
