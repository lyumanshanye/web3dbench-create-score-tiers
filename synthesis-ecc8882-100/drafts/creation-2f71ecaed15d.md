# Looping Box City

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 2f71ecae-d15d-5e97-9235-bd0473e7054b
类型: creation | 变体: casual | 能力: parametric_geometry

来源: https://github.com/liemhy-dev/looping_city/tree/f7ba2b2e28fc07596d3517db15f5b2c1786fc3f8

## 题面

Can you build me a little endless city in Three.js? I want a flat 5×5 grid of 60-unit square tiles, each with a dark road strip and a few box buildings, so it looks like a toy downtown. Name each tile group tile-<col>-<row> so I can find them. Let me pan the camera with the mouse, and when I drag past x = 130 the whole city should quietly jump by 240 units so it feels infinite — camera, look-at target, and cars all move together. Add 12 little box cars driving along +X on the roads, starting at speed 0; they should speed up by 0.002 per frame up to 0.3, and stop if another car is within 5 units ahead. Please expose window.cityState() that returns JSON with the camera position, look-at target, tile count, and each car's x/z and speed, and window.setCameraX(x) that only moves the camera's x position, so I can test the wrap. No models or network stuff — just boxes and code.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a flat 5×5 grid of 60-unit square tiles",
    "action": "Inspect the live scene graph for groups whose names start with 'tile-'; count them and measure adjacent group center positions on the XZ plane.",
    "expected": "Exactly 25 tile groups are present, arranged as a 5×5 grid with adjacent centers 60 units apart along X and Z.",
    "observation": "geometry",
    "tolerance": "±0.01 units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "when I drag past x = 130 the whole city should quietly jump by 240 units so it feels infinite — camera, look-at target, and cars all move together",
    "action": "Read window.cityState(), call window.setCameraX(131), wait one animation frame, then read window.cityState() again and compare camera, target, and car x positions.",
    "expected": "Camera x becomes -109; the look-at target x and every car x decrease by exactly 240 from their pre-call values.",
    "observation": "transforms",
    "tolerance": "±0.01 units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "they should speed up by 0.002 per frame up to 0.3",
    "action": "Read car speeds from window.cityState() after the first animation frame and again after 200 frames.",
    "expected": "After one frame the maximum car speed is 0.002; after 200 frames at least one car reaches 0.3 and no car exceeds 0.3.",
    "observation": "animation",
    "tolerance": "±0.0001 speed units",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "window.cityState() that returns JSON with the camera position, look-at target, tile count, and each car's x/z and speed",
    "action": "Call window.cityState(), parse the returned object, and inspect its keys and array lengths.",
    "expected": "The object contains camera {x,y,z}, target {x,y,z}, tileCount 25, and a cars array of length 12 whose entries each contain numeric x, z, and speed.",
    "observation": "runtime",
    "tolerance": "exact keys and array lengths; numeric values ±0.01",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
