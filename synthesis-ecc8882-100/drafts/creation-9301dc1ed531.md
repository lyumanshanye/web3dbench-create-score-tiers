# Tabletop Grab Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 9301dc1e-d531-556a-ae12-8f50f7c59122
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/extraymond/aframe-mouse-dragndrop/tree/cc7eefe515fd5720e8a4f6574dfccca6c04a939d

## 题面

I’d like a small Three.js workbench where I can grab three colored blocks on a tabletop with the mouse and slide them around. When I press on a block, it should highlight and follow my pointer; when I let go, it should stay where I dropped it. The mouse wheel should push the grabbed block farther away or pull it closer while I’m dragging. Clicking empty space should not grab anything. Please add a reset button that puts all three blocks back in their starting spots. Keep everything local and procedural—no models, textures, or network requests. The blocks should stay above the tabletop, and the camera should let me see the whole table.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "When I press on a block, it should highlight and follow my pointer",
    "action": "Click and hold the center of one block, move the pointer across the canvas, then release.",
    "expected": "The grabbed block's world position changes during the drag and remains at the release position; it does not fall below the tabletop.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Clicking empty space should not grab anything.",
    "action": "Click and drag on empty canvas space away from all blocks.",
    "expected": "No block becomes grabbed or moves; the scene state remains unchanged.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "The mouse wheel should push the grabbed block farther away or pull it closer while I’m dragging.",
    "action": "While holding a block, scroll the mouse wheel up and down.",
    "expected": "The grabbed block's distance from the camera changes in the expected push/pull direction while it remains grabbed.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Please add a reset button that puts all three blocks back in their starting spots.",
    "action": "Move one or more blocks, then activate the reset button.",
    "expected": "All three blocks return to their initial starting positions.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "three colored blocks on a tabletop",
    "action": "Inspect the initial scene.",
    "expected": "Three distinct colored block meshes sit above a visible tabletop or ground plane.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
