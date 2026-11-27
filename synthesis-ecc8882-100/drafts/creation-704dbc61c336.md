# Flavor Parade Timeline

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 704dbc61-c336-5684-b470-fd502980cb48
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/codedalex/Fizzi-3D-Website/tree/4a5045064f39648811072159e862af6b7de792dd

## 题面

I'd love a tiny 3D “flavor parade” page: five procedural soda-can proxies (simple cylinders with colored bands, no models or textures) gliding across a ground plane on a fixed 12-second loop. Each can should spin exactly one full turn about its own Y axis per loop, and the whole group should travel 4 units along a 75° diagonal on the XZ plane, toward +X and -Z, then snap back to the start when the loop restarts. Give me play/pause, a scrub slider for the 0–12s timeline, and a reset button, plus a small readout of the current time and whether it's playing. Keep it deterministic: the same time should always produce the same positions and rotations. Use the clean Three.js starter and local code only.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "five procedural soda-can proxies (simple cylinders with colored bands, no models or textures)",
    "action": "Load the page and inspect the live scene graph and network panel.",
    "expected": "Exactly five can groups are present, each built from procedural cylinder geometry; no external model or texture requests are made.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T02",
    "requirement_quote": "the whole group should travel 4 units along a 75° diagonal on the XZ plane, toward +X and -Z",
    "action": "Set the timeline to 6.0 s and read one can's world position relative to its t=0 start position.",
    "expected": "Displacement is approximately (0.518, 0, -1.932) units, i.e. half of 4 units along (cos75°, 0, -sin75°).",
    "observation": "transforms",
    "tolerance": "±0.05 units per axis",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Each can should spin exactly one full turn about its own Y axis per loop",
    "action": "Set the timeline to 3.0 s and read a can's local rotation.y.",
    "expected": "rotation.y is approximately π/2 rad (1.571), modulo 2π, because 3/12 of a full turn has elapsed.",
    "observation": "animation",
    "tolerance": "±0.05 rad",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Give me play/pause, a scrub slider for the 0–12s timeline, and a reset button",
    "action": "Pause at 3.0 s, wait 1 s, then scrub to 6.0 s, then press reset.",
    "expected": "Pausing freezes the can positions and rotations; scrubbing to 6.0 s produces the T02 displacement; reset returns the timeline to 0 s and the cans to their start positions.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "plus a small readout of the current time and whether it's playing",
    "action": "Observe the status readout while playing, paused, and after reset.",
    "expected": "The readout shows the current time in seconds and a playing/paused state that matches the controls.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
