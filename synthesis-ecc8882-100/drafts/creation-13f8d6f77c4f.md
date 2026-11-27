# Drift Chamber: 3D Smoke Tank

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 13f8d6f7-7c4f-5777-99e9-7f4959c25a8c
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/yomotsu/stable-fluids-in-threejs/tree/01ec7d568b52a93ca9e5728932c397affe06eb9e

## 题面

Hey, I'd love a little 3D “smoke tank” in Three.js — a glassy box full of glowing particles that swirl around like ink in water. It should start from the same arrangement every time, and the motion should be driven by a smooth swirling flow plus a gentle updraft, stepped at a fixed rate so a replay is identical. Let me drag inside the tank to give the smoke a shove, and add play/pause and reset buttons. Please expose window.logState() returning JSON with the frame count, particle count, the average particle position, and a simple position checksum, plus window.stepSim(frames) to advance exactly that many fixed steps so I can check replays. Leave the Three.js scene on window.scene so I can poke at it. Keep everything local and procedural — no textures, models, or network calls.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a glassy box full of glowing particles",
    "action": "Traverse window.scene and inspect mesh types and particle positions.",
    "expected": "A box mesh and a THREE.Points object are present, and every particle position lies within the box bounds.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "stepped at a fixed rate so a replay is identical",
    "action": "Reset, call window.stepSim(120), record the checksum; reset again, call window.stepSim(120), and compare.",
    "expected": "Both runs report frameCount 120 and identical checksum values.",
    "observation": "animation",
    "tolerance": "exact equality",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Let me drag inside the tank to give the smoke a shove",
    "action": "Record the centroid, simulate a pointerdown/move/up drag across the canvas, call window.stepSim(1), and record the centroid again.",
    "expected": "The centroid after the drag differs from the pre-drag centroid by a measurable amount.",
    "observation": "picking",
    "tolerance": "qualitative (any measurable change)",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "add play/pause and reset buttons",
    "action": "Click pause, wait 500 ms, read window.logState().frameCount, wait another 500 ms, and read it again.",
    "expected": "The frame count reported by logState() does not change while paused.",
    "observation": "animation",
    "tolerance": "exact equality",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "expose window.logState() returning JSON with the frame count, particle count, the average particle position, and a simple position checksum",
    "action": "Call window.logState() and inspect the returned object.",
    "expected": "The returned object has numeric frameCount and particleCount, a three-element centroid array, and a checksum value.",
    "observation": "serialization",
    "tolerance": "exact field presence",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
