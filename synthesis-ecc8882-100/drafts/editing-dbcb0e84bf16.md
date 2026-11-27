# Deterministic instanced lattice with index-driven transforms

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: dbcb0e84-bf16-5664-81ad-fe4f5e6fcc4e
类型: editing | 变体: technical | 能力: parametric_geometry

来源: https://github.com/nicoptere/FluffyPredator/tree/a857d75cab12ef3e5bdca0bf74e3d1b089e74932

## 题面

`basic.html` is a self-contained three.js (r87) instancing demo: `getInstances(count)` builds a `THREE.InstancedBufferGeometry` whose blueprint is a single unit triangle, fills the `translation`, `rotation` and `scale` `InstancedBufferAttribute`s with `Math.random()` values, and renders it with a `RawShaderMaterial` whose GLSL lives in `<script type="x-shader/x-vertex">` and `<script type="x-shader/x-fragment">` blocks. Keep the page self-contained (no new files, no network requests, no new dependencies) and keep the existing blueprint triangle, the quaternion `transform()` helper and the `vPos`-based fragment colour. Replace the randomness with a deterministic, index-driven layout and add a time-driven pulse.

1. **Lattice distribution.** Use `GRID = 8` cells per axis, so `COUNT = 512` instances, and `SPACING = 40`. For instance index `i`, compute `ix = i % 8`, `iy = Math.floor(i / 8) % 8`, `iz = Math.floor(i / 64)`, and write the translation `((ix - 3.5) * 40, (iy - 3.5) * 40, (iz - 3.5) * 40)`. The lattice must therefore span -140 to +140 on every axis and be centred on the origin.

2. **Index-driven rotation.** Each instance rotates about the world Y axis by `theta = (i / 512) * 2 * Math.PI`. Store the quaternion `(0, Math.sin(theta / 2), 0, Math.cos(theta / 2))` in the `rotation` attribute in x, y, z, w order. Instance 0 must be the identity quaternion `(0, 0, 0, 1)`.

3. **Index-driven uniform scale.** Set all three components of the `scale` attribute for instance `i` to `1 + 0.25 * (i % 4)`, i.e. the values cycle 1.0, 1.25, 1.5, 1.75.

4. **Time-driven pulse.** Add a `time` uniform (float, seconds elapsed since page load, starting at 0 and monotonically increasing) to the `RawShaderMaterial`, and update it every frame in the render loop. In the vertex shader, multiply the blueprint position by `1.0 + 0.5 * sin(time * 2.0)` before applying the instance transform.

5. **Camera framing and inspection hooks.** Re-frame the view for the centred lattice: `camera.position.set(0, 0, 520)` and `controls.target.set(0, 0, 0)`, then call `controls.update()`. Expose the instanced mesh as `window.instancedMesh` and add `window.log_stat()` that returns `{ count, grid, spacing, bboxMin, bboxMax, time }`, where `count` is 512, `grid` is 8, `spacing` is 40, `bboxMin` and `bboxMax` are the `[x, y, z]` axis-aligned bounds of the instance translations, and `time` is the current value of the `time` uniform.

The page must still render continuously through `requestAnimationFrame` and must not throw on load.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Use `GRID = 8` cells per axis, so `COUNT = 512` instances, and `SPACING = 40`.",
    "action": "Read window.instancedMesh.geometry.attributes.translation.array and check the instance count plus the translations of instances 0, 1, 8, 64 and 511.",
    "expected": "count is 512; i=0 -> (-140,-140,-140), i=1 -> (-100,-140,-140), i=8 -> (-140,-100,-140), i=64 -> (-140,-140,-100), i=511 -> (140,140,140).",
    "observation": "geometry",
    "tolerance": "absolute error <= 1e-4 per component",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Instance 0 must be the identity quaternion `(0, 0, 0, 1)`.",
    "action": "Read window.instancedMesh.geometry.attributes.rotation.array and check the quaternions of instances 0, 128, 256 and 384.",
    "expected": "i=0 -> (0,0,0,1); i=128 -> (0,0.7071068,0,0.7071068); i=256 -> (0,1,0,0); i=384 -> (0,0.7071068,0,-0.7071068).",
    "observation": "transforms",
    "tolerance": "absolute error <= 1e-4 per component",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "the values cycle 1.0, 1.25, 1.5, 1.75",
    "action": "Read window.instancedMesh.geometry.attributes.scale.array for instances 0 through 7 and confirm each instance's three components are equal.",
    "expected": "scales for i=0..7 are 1.0, 1.25, 1.5, 1.75, 1.0, 1.25, 1.5, 1.75 with x == y == z for every instance.",
    "observation": "transforms",
    "tolerance": "absolute error <= 1e-4",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "`camera.position.set(0, 0, 520)` and `controls.target.set(0, 0, 0)`",
    "action": "Read camera.position and controls.target from the live page after the first rendered frame.",
    "expected": "camera.position is (0,0,520) and controls.target is (0,0,0).",
    "observation": "camera",
    "tolerance": "absolute error <= 1e-3 per component",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Add a `time` uniform (float, seconds elapsed since page load, starting at 0 and monotonically increasing)",
    "action": "Sample window.instancedMesh.material.uniforms.time.value right after load and again after roughly 600 ms of animation frames.",
    "expected": "the uniform exists, the first sample is a finite number in [0, 1), and the second sample is strictly greater than the first.",
    "observation": "animation",
    "tolerance": "second sample minus first sample in [0.3, 1.5] seconds",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "add `window.log_stat()` that returns `{ count, grid, spacing, bboxMin, bboxMax, time }`",
    "action": "Call window.log_stat() and inspect the returned object's fields.",
    "expected": "count === 512, grid === 8, spacing === 40, bboxMin = [-140,-140,-140], bboxMax = [140,140,140], and time is a finite number >= 0.",
    "observation": "runtime",
    "tolerance": "bbox components exact within 1e-4; time >= 0",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
