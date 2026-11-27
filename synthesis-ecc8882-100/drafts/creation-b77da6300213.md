# Campfire Drift Simulator

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: b77da630-0213-5187-b067-2b99b808e1fc
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/neungkl/fire-simulation/tree/52b75e8685694a9cb320be7d827ba2b1b546002f

## 题面

I'd love a little campfire simulator I can play with in the browser using Three.js. Make a fire out of about two dozen glowing flame blobs that flicker and rise, plus a bunch of embers drifting upward. I want to drag to orbit around it. Give me a wind slider and a heat slider: wind should make the flames and embers lean and drift sideways, and heat should make the flames taller and brighter. Add a pause button and a restart button. When I pause, everything should freeze; restart should put the fire back to how it started. Keep it all local—no images, models, or network calls. Make it feel alive but deterministic enough that I can tell the wind is actually doing something.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Make a fire out of about two dozen glowing flame blobs that flicker and rise, plus a bunch of embers drifting upward.",
    "action": "Load the page and inspect the live Three.js scene graph for flame-blob meshes and an ember particle system.",
    "expected": "At least 20 distinct flame-blob meshes are present in a fire group, and a separate ember particle system (Points or equivalent) is visible.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "glowing flame blobs that flicker and rise",
    "action": "Record the world-space Y positions of several flame blobs, wait about one second of animation, and compare.",
    "expected": "Flame blobs move upward on average and show non-uniform flicker rather than a single rigid translation.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "wind should make the flames and embers lean and drift sideways, and heat should make the flames taller and brighter",
    "action": "Set wind to a positive value then a negative value and observe horizontal lean/drift; set heat low then high and observe flame height and brightness.",
    "expected": "Lean/drift direction follows the sign of the wind control, and higher heat increases flame height and brightness.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "When I pause, everything should freeze; restart should put the fire back to how it started.",
    "action": "Click pause, record flame positions, wait, and compare; then click restart and inspect the fire state.",
    "expected": "Paused scene shows no meaningful position change; restart returns flame count, positions, and animation phase to the initial state.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Keep it all local—no images, models, or network calls.",
    "action": "Monitor browser network activity while loading and interacting with the page.",
    "expected": "No external image, model, or network requests are made; all geometry and data are local.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
