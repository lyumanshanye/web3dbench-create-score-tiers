# Pedestal Peek Gallery

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: da2b9cbe-abcd-556b-9179-ac1b82edcf83
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/arnaudrocca/three-js-starter-kit/tree/71f7b2370a113cc239f0947a1e593f4dffff50a3

## 题面

I'd like a little 3D gallery called “Pedestal Peek.” Put five simple procedural pedestals in a row along the X axis, each with a different colored shape on top, and let me orbit around the whole thing with the mouse. When I click one of the shapes, I want the camera to fly in smoothly and frame that piece up close; clicking on empty background should fly me back to the starting overview. Hovering over a shape should give it a clear highlight so I know it's clickable. Please keep everything local and procedural—no models, textures, or network calls. Also expose a tiny window.peekState() that returns the selected object's id (or null) and the camera position as [x, y, z], so I can check what's going on.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "When I click one of the shapes, I want the camera to fly in smoothly and frame that piece up close",
    "action": "Raycast from the screen center of the third pedestal's top shape and click it.",
    "expected": "window.peekState().selectedId equals 3 and the camera is closer to pedestal 3 than to any other pedestal, framing it prominently.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "clicking on empty background should fly me back to the starting overview",
    "action": "After focusing on a pedestal, click an empty background pixel away from all shapes.",
    "expected": "window.peekState().selectedId is null and the camera position is approximately the initial overview position.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Put five simple procedural pedestals in a row along the X axis, each with a different colored shape on top",
    "action": "Inspect the scene graph for pedestal groups and their top shapes.",
    "expected": "Five distinct pedestal meshes exist in a row along X with equal spacing and different colored top shapes.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Hovering over a shape should give it a clear highlight so I know it's clickable",
    "action": "Move the pointer over a shape without clicking.",
    "expected": "The hovered shape's material or outline visibly changes to indicate it is clickable.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "camera to fly in smoothly",
    "action": "Click a shape and sample the camera position over several consecutive frames.",
    "expected": "Camera position changes gradually across multiple frames rather than jumping in a single frame.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
