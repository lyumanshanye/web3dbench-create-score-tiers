# Procedural Room Lookaround

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 39bf4fd6-927b-5cf5-9a35-9195fdc68bb2
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/sdf963963a/pano/tree/7d2546906e903697bc9349cee212eed602ebc707

## 题面

I’d like a little 3D room I can look around in the browser, like a simple panorama but built from shapes instead of a photo. Make a floor, four walls, and a ceiling, and put the camera inside so dragging the mouse turns my view around the room. Add three clickable markers — a red one low near the front wall, a green one high above the middle, and a blue one off to the right — and let me click them with the mouse. The markers should be visible from inside the room. When I click a marker, it should light up and a text line should say which marker I picked; clicking empty space should clear the selection. Please use Three.js and keep everything local, with no image files, models, or network requests. I’d also like a small reset button that puts the camera back to its starting view.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "put the camera inside so dragging the mouse turns my view around the room",
    "action": "Drag horizontally across the canvas from the center toward the left edge and release.",
    "expected": "The camera orientation changes while the camera position remains inside the room shell, and the room stays visible.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Add three clickable markers — a red one low near the front wall, a green one high above the middle, and a blue one off to the right",
    "action": "Inspect the live scene from the starting camera and check the marker objects.",
    "expected": "Three marker objects exist with distinct red, green, and blue materials and distinct positions matching low/front, high/middle, and right-side placement.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "When I click a marker, it should light up and a text line should say which marker I picked; clicking empty space should clear the selection.",
    "action": "Click each marker in turn, then click an empty part of the room.",
    "expected": "Each marker click highlights that marker and updates the status text so it identifies the picked marker; clicking empty space removes the highlight and clears the status text.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "I’d also like a small reset button that puts the camera back to its starting view.",
    "action": "Drag the view away from the starting orientation, then click the reset button.",
    "expected": "The camera returns to its initial position and orientation, and the room is shown from the starting view again.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Please use Three.js and keep everything local, with no image files, models, or network requests.",
    "action": "Load the page with the browser network panel open and inspect scene construction.",
    "expected": "No image, model, or remote asset requests are made; the room and markers are built from procedural Three.js geometry and materials.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
