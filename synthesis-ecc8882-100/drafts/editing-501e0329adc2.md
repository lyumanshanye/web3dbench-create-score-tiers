# Terrain Probe: analytic height field, click picking, and marker

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 501e0329-adc2-50cc-8be9-4e175531f9e8
类型: editing | 变体: specific | 能力: parametric_geometry

来源: https://github.com/brunosimon/experiment-holographic-terrain/tree/5463a8d14a9eab92c6442e9c16689f35ccac9c0a

## 题面

The demo displaces its terrain entirely in the vertex shader, so nothing on the CPU knows how high the surface is at a given point. Add a small, deterministic probe layer on top of the existing scene. Do not modify the GLSL shaders, the terrain geometry, the uniforms, the post-processing chain, the camera presets, or the Guify panel.

**1. Analytic height field.** Add `window.terrainHeightAt(x, z)`, a pure function returning a Number: the elevation in world units at world-space horizontal position `(x, z)`. The terrain mesh is `PlaneGeometry(1, 1, 1000, 1000)` scaled by 10, so the surface spans `x, z ∈ [-5, 5]`; clamp both arguments into that range before evaluating. Use exactly:

```
valley  = 0.5 + 0.5 * Math.cos(z * 1.5 + Math.PI)
general = 0.2 * Math.sin(x * 0.2 * Math.PI) * Math.cos(z * 0.2 * Math.PI)
details = 0.2 * Math.sin(x * 2.012 * Math.PI) * Math.cos(z * 2.012 * Math.PI)
h = 2 * (0.4 * valley + general + details)
```

The constants are the current terrain uniform values reused as a fixed analytic model; the shaders stay untouched. The function must not read the scene and must return identical results for identical inputs.

**2. Programmatic probe.** Add `window.probeAt(x, z)`. It evaluates `terrainHeightAt(x, z)`, moves the probe marker and stem (below) to that point, and returns the same object as `log_stat()`.

**3. Pointer probe.** On `pointerdown` on `canvas.webgl`, raycast only against `terrain.mesh`; the full-screen overlay plane must not intercept the ray. On a hit, take the hit point's world `x` and `z` and call `probeAt(x, z)`. On a miss, do nothing.

**4. Marker and stem.** Maintain exactly one `THREE.Mesh` named `probe-marker` (`SphereGeometry(0.08, 16, 12)`, `MeshBasicMaterial` color `0x00ffff`) and exactly one `THREE.Line` named `probe-stem` running from `(x, 0, z)` to `(x, h, z)`. The marker's world position must be exactly `(x, h, z)`. Repeated probes move the existing objects; they never accumulate. Neither object exists before the first probe.

**5. State log.** Add `window.log_stat()` returning a plain object `{ hasProbe, x, z, height, band }`. `band` is the contour-texture row for the probed height: `band = Math.floor((((h * 10 + 0.585) % 1) + 1) % 1 * 128)`, using `uTextureFrequency` 10, `uTextureOffset` 0.585 and the 1×128 contour texture. Before any probe, return `{ hasProbe: false, x: 0, z: 0, height: 0, band: 0 }`.

**6. Scene access.** Expose the live scene as `window.scene`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Add `window.terrainHeightAt(x, z)`, a pure function returning a Number",
    "action": "In the running page, call window.terrainHeightAt(0, 0) and read the returned value.",
    "expected": "Returns 0 (valley, general and details terms all vanish at the origin).",
    "observation": "geometry",
    "tolerance": "abs <= 1e-6",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "h = 2 * (0.4 * valley + general + details)",
    "action": "Call window.terrainHeightAt(1, 0) and compare against the value derived from the stated formula.",
    "expected": "Returns approximately 0.25019018 (general 0.11755705 + details 0.00753804, doubled).",
    "observation": "geometry",
    "tolerance": "abs <= 1e-6",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "clamp both arguments into that range before evaluating",
    "action": "Call window.terrainHeightAt(9, 0) and window.terrainHeightAt(5, 0) and compare the two results.",
    "expected": "Both calls return the same value, because x = 9 is clamped to x = 5 before evaluation.",
    "observation": "geometry",
    "tolerance": "abs <= 1e-9",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "The marker's world position must be exactly `(x, h, z)`.",
    "action": "Call window.probeAt(1, 0), then traverse window.scene for an object named 'probe-marker' and read its world position.",
    "expected": "Exactly one mesh named 'probe-marker' exists, its geometry is a SphereGeometry with radius 0.08, and its world position is (1, 0.25019018, 0).",
    "observation": "transforms",
    "tolerance": "abs <= 1e-6 per axis",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Before any probe, return `{ hasProbe: false, x: 0, z: 0, height: 0, band: 0 }`.",
    "action": "Reload the page, call window.log_stat() before any probe, then call window.probeAt(0, 0) and call window.log_stat() again.",
    "expected": "First call returns hasProbe false with x, z, height, band all 0; second call returns hasProbe true, x 0, z 0, height 0, band 74 (floor(0.585 * 128)).",
    "observation": "serialization",
    "tolerance": "band exact; height abs <= 1e-6",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Repeated probes move the existing objects; they never accumulate.",
    "action": "Call window.probeAt(1, 0) then window.probeAt(0, 0), then count scene objects named 'probe-marker' and 'probe-stem' and read the marker position.",
    "expected": "Exactly one 'probe-marker' and one 'probe-stem' exist, and the marker world position is (0, 0, 0).",
    "observation": "transforms",
    "tolerance": "counts exact; position abs <= 1e-6 per axis",
    "critical": true
  },
  {
    "id": "T07",
    "requirement_quote": "Do not modify the GLSL shaders, the terrain geometry, the uniforms, the post-processing chain, the camera presets, or the Guify panel.",
    "action": "Inspect terrain.mesh geometry parameters, terrain.mesh.scale, the terrain uniform values and the camera fov after the change.",
    "expected": "terrain.mesh still uses a PlaneGeometry with 1000x1000 segments, scale is (10, 10, 10), uElevation is 2 and uTextureFrequency is 10, and the camera fov is still 75.",
    "observation": "geometry",
    "tolerance": "exact",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
