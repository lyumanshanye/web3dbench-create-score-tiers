# Deterministic Bloch State-Transition Animation and Trail

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: c119be66-629c-5af2-8644-a5039e5cd001
类型: editing | 变体: technical | 能力: animation_data

来源: https://github.com/Teddy55Codes/BlochSphere/tree/731a7ce2f33cd7f7ae8de2f732348195e15673cc

## 题面

Extend the existing Interactive Bloch Sphere demo so every qubit state change is animated deterministically. Preserve the current sphere wireframe, axis arrows, six basis dots and labels, OrbitControls camera, lil-gui folders, and the α/β/θ/φ info readout. Do not replace the existing Qubit/Gates math.

1. Expose the live widget as `window.blochSphere` and add `window.log_stat()` that returns a plain object `{theta, phi, animating, progress, arrowDirection}`. `theta` and `phi` are the qubit angles in radians from `Qubit.polarCoordinates()` (the target state after a click); `arrowDirection` is the current state-arrow tip direction as a unit `[x,y,z]` array; `progress` is 0 before a transition, 1 after completion, and otherwise the eased progress. `log_stat()` must not mutate the qubit or scene.

2. When `setState(state)` or `applyGate(gate)` changes the qubit, animate the state arrow from its current orientation to the new target over exactly 600 ms. Use smoothstep easing `s = t*t*(3-2*t)` with `t = clamp(elapsed/600, 0, 1)`. At `t=0` the arrow must equal the pre-change orientation; at `t=1` it must equal the target orientation computed by the existing `polarCoordinates()` and nested Y/X rotation scheme. No CSS transitions.

3. If another state or gate is applied while a transition is running, start a new 600 ms transition from the current interpolated arrow orientation, not from the previous target, and reset `progress` to 0. When a transition completes, set the exact target orientation and `animating=false`.

4. Add a `THREE.Line` named `stateTrail` to the scene. During each transition, sample the arrow tip position at `i * 25` ms for `i = 0..23` (24 vertices) and update the line geometry. Clear the trail at the start of every transition. The line must use `LineBasicMaterial` with color `0xff8800` and opacity `0.6`, and must be hidden before the first transition. The trail vertices must lie at the arrow tip radius (16 units from the origin), not at the sphere radius.

5. Keep the existing GUI labels and button order. The info readout must continue to show α, β, φ and θ in degrees. Resetting to a basis state must clear any in-flight animation and trail before starting the new transition.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Expose the live widget as `window.blochSphere` and add `window.log_stat()`",
    "action": "Load the page, wait for the first render, and call `window.log_stat()` before any interaction.",
    "expected": "Returns an object with numeric theta/phi, boolean animating=false, progress=0, and a 3-element unit arrowDirection; `window.blochSphere` is the live instance.",
    "observation": "runtime",
    "tolerance": "theta/phi ±0.02 rad; arrowDirection length 1 ±0.01",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "animate the state arrow from its current orientation to the new target over exactly 600 ms",
    "action": "Click the |+⟩ button, then sample `window.log_stat()` at 0 ms, 300 ms, and 650 ms after the click.",
    "expected": "At 0 ms arrowDirection is near |0⟩ (0,1,0); at 300 ms progress≈0.5 and direction is approximately (0,0.707,0.707); at 650 ms animating=false, progress=1, and direction is the |+⟩ target (0,0,1).",
    "observation": "animation",
    "tolerance": "time ±30 ms; direction ±0.03",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Add a `THREE.Line` named `stateTrail` to the scene.",
    "action": "After clicking |+⟩ and waiting 650 ms, inspect the scene children for `stateTrail`.",
    "expected": "A THREE.Line named stateTrail exists with exactly 24 position vertices, LineBasicMaterial color 0xff8800 and opacity 0.6, and world-space vertices at radius 16 ±0.1 from the origin.",
    "observation": "geometry",
    "tolerance": "vertex count exactly 24; radius ±0.1",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "If another state or gate is applied while a transition is running, start a new 600 ms transition from the current interpolated arrow orientation",
    "action": "Click H, wait 200 ms, click T, then sample `window.log_stat()` immediately and again 650 ms after the second click.",
    "expected": "Immediately after the second click progress resets near 0 and arrowDirection equals the interrupted interpolated direction, not the H target; after 650 ms animating=false and direction matches T applied to H, approximately (0.707,0,0.707).",
    "observation": "animation",
    "tolerance": "progress ±0.05; direction ±0.03",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "When a transition completes, set the exact target orientation and `animating=false`.",
    "action": "Click |1⟩ and wait 700 ms; inspect `window.log_stat()`, `qubitAnchor.rotation.y`, and `qubitArrow.rotation.x`.",
    "expected": "animating=false, progress=1, arrowDirection=(0,-1,0), theta=π, phi=0; the nested rotations produce the |1⟩ pole.",
    "observation": "transforms",
    "tolerance": "theta ±0.02 rad; direction ±0.02",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "The info readout must continue to show α, β, φ and θ in degrees.",
    "action": "Click |+i⟩ and read the text content of `#interactive-blochsphere-info`.",
    "expected": "Text contains Alpha, Beta, φ: 90° and θ: 90° (or equivalent formatting) and contains no NaN values.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
