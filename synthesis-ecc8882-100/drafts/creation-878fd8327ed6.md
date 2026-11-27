# Frost Refraction Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 878fd832-7ed6-5479-8b13-bb678d66addc
类型: creation | 变体: technical | 能力: parametric_geometry

来源: https://github.com/takuma-hmng8/frozen/tree/15a98a5104951a0bd734eb23ab21b7f79741ab09

## 题面

Build a self-contained Three.js browser page called “Frost Refraction Bench” using the clean starter. Do not load models, images, textures, fonts, or network resources; all geometry and noise must be procedural.

1. Render a background scene of five solid-colored boxes (one central box 1.2×1.2×1.2 at origin, four satellite boxes 0.6×0.6×0.6 at (±2, 0.4, ±1.5)) into a WebGLRenderTarget sized to the canvas. Then draw a full-screen quad with `new THREE.PlaneGeometry(2, 2)` and a custom ShaderMaterial that samples that render target. The quad must cover the viewport exactly.

2. In the fragment shader, generate a procedural normal perturbation with a GLSL value-noise function (hash + smooth interpolation) at two UV scales: 3.0 and 11.0. Mix the two noise gradients 0.65/0.35, normalize the result, and use it as the ice normal N. No image textures are allowed.

3. Refract the background: V = normalize(vec3(uv - 0.5, 1.0)); R = refract(-V, N, 1.0/1.31); sample the background at uv + R.xy * thickness. `thickness` is a uniform with default 0.06 and range 0.0–0.2. Compute Fresnel with F0 = ((1.31-1)/(1.31+1))^2 and F = F0 + (1-F0)*pow(1-max(dot(N, -V), 0.0), 5.0); mix the refracted color with the unrefracted color by clamp(F * 0.8, 0.0, 1.0).

4. Maintain a frost mask from up to 8 paint stamps. Each stamp has (u, v, radius, age). On pointer down or drag on the canvas, add a stamp at the pointer UV with radius 0.18 and age 0. If a ninth stamp is added, discard the oldest stamp. Each frame add dt (elapsed seconds) to every age. The mask at any UV is the maximum over stamps of `smoothstep(radius, radius*0.35, d) * exp(-0.002 * age) * interior`, where d is the aspect-corrected distance (multiply u by aspect before subtracting) and interior = smoothstep(0.0, 0.12, min(u, 1-u, v, 1-v)). The mask mixes the final color toward vec3(0.82, 0.92, 1.0) and multiplies the normal perturbation by (1.0 + 0.5 * mask).

5. Add a tilt slider with range -1..1 and default 0. It rotates the view vector around Y by tilt * 0.35 radians before refraction. Add a “Clear” button that removes all stamps and resets tilt to 0.

6. Expose two top-level functions: `window.add_stamp(u, v)` adds a stamp at the given UV with radius 0.18 and age 0; `window.log_frost_state()` returns a JSON object `{ stampCount, tilt, thickness, maskAtCenter }`, where `maskAtCenter` is the CPU-computed mask at UV (0.5, 0.5) using the same formula and current stamp ages, rounded to 4 decimal places. The page must make no network requests after load.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "draw a full-screen quad with `new THREE.PlaneGeometry(2, 2)`",
    "action": "Inspect the live scene graph and confirm a mesh with PlaneGeometry(2, 2) is rendered as the final full-screen pass.",
    "expected": "A full-screen quad mesh exists with geometry parameters width=2 and height=2, and it covers the viewport.",
    "observation": "geometry",
    "tolerance": "exact geometry: width 2, height 2",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "`thickness` is a uniform with default 0.06 and range 0.0–0.2.",
    "action": "Read the ShaderMaterial uniform value, then set it to 0.0 and 0.2 and observe the background refraction offset change.",
    "expected": "thickness defaults to 0.06; at 0.0 the refracted sample equals the base UV, and at 0.2 the offset is visibly larger.",
    "observation": "geometry",
    "tolerance": "±0.005 UV offset",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "On pointer down or drag on the canvas, add a stamp at the pointer UV with radius 0.18 and age 0.",
    "action": "Click the canvas center, then call window.log_frost_state() and inspect stampCount and maskAtCenter.",
    "expected": "stampCount becomes 1 and maskAtCenter is 1.0000 at the center immediately after the click.",
    "observation": "picking",
    "tolerance": "stampCount exactly 1; maskAtCenter ±0.0001",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Each frame add dt (elapsed seconds) to every age.",
    "action": "Add a stamp at the center, wait 2.0 seconds, then call window.log_frost_state() and compare maskAtCenter to the initial value.",
    "expected": "maskAtCenter decays to approximately exp(-0.004) = 0.9960 of its initial value.",
    "observation": "animation",
    "tolerance": "±0.01 absolute",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "The page must make no network requests after load.",
    "action": "Open the browser network panel, reload the page, and interact with the canvas, slider, and Clear button.",
    "expected": "No network requests are issued after the initial document and local module load.",
    "observation": "runtime",
    "tolerance": "zero requests",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "`window.log_frost_state()` returns a JSON object `{ stampCount, tilt, thickness, maskAtCenter }`",
    "action": "Call window.log_frost_state() and parse the returned value as JSON.",
    "expected": "The object contains exactly the keys stampCount, tilt, thickness, and maskAtCenter with numeric values.",
    "observation": "serialization",
    "tolerance": "exact key set",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "Mix the two noise gradients 0.65/0.35, normalize the result, and use it as the ice normal N.",
    "action": "Inspect the fragment shader source for two noise scales (3.0 and 11.0) and the 0.65/0.35 mix weights.",
    "expected": "The shader contains both noise scales and mixes them with weights 0.65 and 0.35 before normalizing.",
    "observation": "geometry",
    "tolerance": "exact weights 0.65 and 0.35",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
