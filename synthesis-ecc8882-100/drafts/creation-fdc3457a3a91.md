# Cage Peek: Subdivision Cage Picker

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: fdc3457a-3a91-52db-884d-3f5fc2057ec2
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/wadetb/subd/tree/833c5066af9b55b070cc2cfd0a924c3808e94ae3

## 题面

Build me a small Three.js page called “Cage Peek” where I can orbit around a blocky control cage and see the smooth surface it turns into. Start with a simple six-quad cube cage. I want to click a face on the cage and have it highlight and show which face I picked (0–5) in a small status line. Let me switch between showing the cage, the smooth surface, or both, and let me change the smoothing level from 0 to 3. At level 0 the smooth surface should just match the cage; higher levels should add more vertices and get rounder. The camera should orbit with the mouse and zoom with the wheel. Keep everything local—no model files, textures, or network calls.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "click a face on the cage and have it highlight and show which face I picked (0–5) in a small status line",
    "action": "Load the page, click the center of one visible cage face, then inspect the highlighted face and status text.",
    "expected": "Exactly one cage face is highlighted and the status line reports an integer face index from 0 through 5.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "The camera should orbit with the mouse and zoom with the wheel.",
    "action": "Drag the pointer across the canvas, then use the mouse wheel; compare camera position and distance before and after.",
    "expected": "Dragging changes the camera's orbit position around the cage; wheel input changes camera distance; the scene remains rendered.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "switch between showing the cage, the smooth surface, or both",
    "action": "Use the mode control to cycle cage-only, smooth-only, and both; inspect visible scene objects after each change.",
    "expected": "Cage-only hides the smooth mesh, smooth-only hides the cage wireframe, and both shows both.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "At level 0 the smooth surface should just match the cage; higher levels should add more vertices and get rounder.",
    "action": "Set smoothing level to 0, then to 3; compare the smooth surface's vertex count and silhouette.",
    "expected": "At level 0 the smooth surface matches the cage; level 3 has more vertices and a visibly rounder silhouette than level 0.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Keep everything local—no model files, textures, or network calls.",
    "action": "Open the browser network panel and reload the page; inspect all requests.",
    "expected": "No model, texture, or other network requests are made; all geometry and UI assets are local.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
