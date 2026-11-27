# Seeded city controls and height scaling

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: c78a9955-7f16-56a9-aaf6-450c5723309c
类型: editing | 变体: casual | 能力: parametric_geometry

来源: https://github.com/Rototu/procedural-sckyscraper-city-generator-and-shader/tree/c1ac28c2819f80005e194e6adbbcdaed65dada50

## 题面

I'd like to make the city generator a bit more controllable without losing the night-time look. Please add a small panel with a seed box and a Regenerate button, so I can type a seed and get the same city back when I use the same seed. Also add a height slider from 0.5× to 1.5× that stretches the buildings up or down without changing their footprints. Keep the cars and camera controls as they are. To make it easy to compare runs, please expose a `window.citySignature()` that returns a JSON string listing each building's x, z, width, depth, and height in a stable order, and expose the live scene as `window.cityScene` so I can poke at it. The panel should be visible over the canvas and not block orbiting.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a seed box and a Regenerate button",
    "action": "Load the page and locate the seed input and Regenerate button in the overlay panel; enter 12345 and click Regenerate.",
    "expected": "The panel is visible over the canvas, the seed input accepts 12345, and clicking Regenerate does not reload the page.",
    "observation": "ui_state",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T02",
    "requirement_quote": "type a seed and get the same city back when I use the same seed",
    "action": "Set seed 12345, click Regenerate, call window.citySignature(); set seed 999, click Regenerate; set seed 12345 again, click Regenerate, and call window.citySignature() again.",
    "expected": "The first and third JSON strings are identical, while the second JSON string differs.",
    "observation": "serialization",
    "tolerance": "exact string equality",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "a height slider from 0.5× to 1.5× that stretches the buildings up or down without changing their footprints",
    "action": "Set the height slider to 0.5, traverse window.cityScene for building box meshes, and record their world-space bounding boxes; set the slider to 1.5 and record them again.",
    "expected": "For every building, the x/z extents stay within 1% of the 0.5-slider values, while the y extent at 1.5 is about 3× the y extent at 0.5.",
    "observation": "geometry",
    "tolerance": "x/z ±1%; y ratio 3.0 ±5%",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Keep the cars",
    "action": "In window.cityScene, find a car mesh and record its position at two consecutive animation frames.",
    "expected": "At least one car mesh position changes between consecutive frames and the car remains on a street lane.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "camera controls as they are.",
    "action": "Simulate a left-button drag on the canvas and compare the camera position before and after.",
    "expected": "The camera position changes after the drag and the scene remains orbitable.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
