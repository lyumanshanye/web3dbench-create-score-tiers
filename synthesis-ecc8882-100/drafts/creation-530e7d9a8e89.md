# Vortex Loom Tracer Playback

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 530e7d9a-8e89-58a5-8b20-e3b25592edfd
类型: creation | 变体: specific | 能力: animation_data

来源: https://github.com/WoodNeck/Fast-Fluid-Dynamics-Simulation-on-the-GPU/tree/f73b2e457262b756792fce001524bb2237b21c9c

## 题面

Build a single-page Three.js app called **Vortex Loom** that plays back a deterministic 3D tracer animation through an analytic vortex field. Use the clean starter; no network requests, model files, or textures. Units are meters, Y is up, and the floor is the plane y = 0.

1. **Scene and camera.** Add a perspective camera with fov 50 at (0, 6, 12) looking at (0, 1.5, 0), a 10×10 m ground grid at y = 0, and an ambient light plus a directional light. The simulation domain is the box x ∈ [-4, 4], y ∈ [0, 3], z ∈ [-4, 4]; draw its twelve edges as a LineSegments box so the domain is visible.

2. **Velocity field.** Two vertical vortex columns plus a lift term define the field at point p = (x, y, z) and time t. Column 1 has center c1 = (-1.5, 1.5, 0) and axis a1 = (0, 1, 0); column 2 has center c2 = (1.5, 1.5, 0) and axis a2 = (0, -1, 0). Both use core radius r = 1.2. For each column, d = p - c_k, w = exp(-(d·d) / 2.88), and v_k = s_k(t) · w · (a_k × d). The total velocity is v = v1 + v2 + (0, L(t), 0).

3. **Timeline data.** Strengths and lift come from this inline keyframe table, linearly interpolated in t and clamped outside the range: [{t:0, s1:1.0, s2:-0.6, L:0.0}, {t:2, s1:1.6, s2:-1.2, L:0.4}, {t:4, s1:0.4, s2:-0.2, L:0.9}, {t:6, s1:1.2, s2:-1.0, L:0.2}]. Playback spans t ∈ [0, 6] seconds.

4. **Tracers.** Create exactly 240 tracers as one THREE.InstancedMesh of SphereGeometry(0.03, 8, 6). Initial positions are three horizontal rings of 80 tracers each at y = 0.5, 1.5, and 2.5, radius 2.6, where tracer index k within a ring sits at angle θ = 2πk/80, giving position (2.6·cos θ, y, 2.6·sin θ). Tracer 0 must start at (2.6, 0.5, 0).

5. **Integration and playback.** Advance with fixed-step RK2 (midpoint) at dt = 1/60 s. While playing, each animation frame advances exactly one step. A timeline slider (range 0 to 6, step 0.01) sets t and re-simulates from t = 0 with the same fixed steps, so every t is reproducible. A Play/Pause button toggles playback; reaching t = 6 stops playback and holds the final state. After each step, clamp every tracer position into the domain box.

6. **State logging.** Expose window.log_state() returning {t, playing, count, field, particles}: t in seconds rounded to 3 decimals, count is 240, field is {s1, s2, L} rounded to 4 decimals, and particles lists the first 5 tracers as {i, x, y, z, speed} with coordinates rounded to 4 decimals and speed = |v| at that tracer's position and the current t, rounded to 4 decimals.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create exactly 240 tracers as one THREE.InstancedMesh of SphereGeometry(0.03, 8, 6).",
    "action": "Inspect the live scene graph and read the instanced mesh's count, geometry parameters, and instance 0 matrix at t = 0.",
    "expected": "Exactly one InstancedMesh with count 240 using SphereGeometry(0.03, 8, 6); instance 0's translation is (2.6, 0.5, 0).",
    "observation": "geometry",
    "tolerance": "1e-6 on each coordinate",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Add a perspective camera with fov 50 at (0, 6, 12) looking at (0, 1.5, 0)",
    "action": "Read the active camera's fov, world position, and view direction from the live scene.",
    "expected": "fov = 50, position = (0, 6, 12), and the view direction points at (0, 1.5, 0).",
    "observation": "camera",
    "tolerance": "1e-3 on position and target",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "A timeline slider (range 0 to 6, step 0.01) sets t and re-simulates from t = 0 with the same fixed steps, so every t is reproducible.",
    "action": "Call window.log_state() at t = 0, scrub to t = 2.0 and log, scrub back to 0 and log, then scrub to 2.0 again and log.",
    "expected": "The two t = 2.0 logs have identical particle coordinates and speeds, the t = 0 logs match the seeded ring positions, and the t = 2.0 state differs from the t = 0 state.",
    "observation": "animation",
    "tolerance": "1e-6 between repeated runs",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "speed = |v| at that tracer's position and the current t, rounded to 4 decimals",
    "action": "At t = 0, read the five logged particles and recompute |v| for each from the stated vortex formula using the logged position and the interpolated s1, s2, L.",
    "expected": "Tracer 0 at (2.6, 0.5, 0) reports speed 0.3149, and every other logged speed matches the recomputed |v|.",
    "observation": "animation",
    "tolerance": "1e-3 absolute",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "linearly interpolated in t and clamped outside the range",
    "action": "Scrub to t = 1.0 and t = 5.0 and read the field object from window.log_state().",
    "expected": "At t = 1.0 the field is s1 = 1.3, s2 = -0.9, L = 0.2; at t = 5.0 it is s1 = 0.8, s2 = -0.6, L = 0.55.",
    "observation": "runtime",
    "tolerance": "1e-3 absolute",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "After each step, clamp every tracer position into the domain box.",
    "action": "Play or scrub to t = 6 and read all 240 instance translations from the live scene.",
    "expected": "Every tracer satisfies -4 ≤ x ≤ 4, 0 ≤ y ≤ 3, and -4 ≤ z ≤ 4.",
    "observation": "geometry",
    "tolerance": "1e-6 on the box bounds",
    "critical": true
  },
  {
    "id": "T07",
    "requirement_quote": "reaching t = 6 stops playback and holds the final state",
    "action": "Press Play, wait until the timeline reaches its end, then sample window.log_state() twice several frames apart.",
    "expected": "The first sample reports t = 6.000 with playing = false, and the second sample reports identical particle coordinates.",
    "observation": "ui_state",
    "tolerance": "exact on t and playing; 1e-6 on coordinates",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: no_record
