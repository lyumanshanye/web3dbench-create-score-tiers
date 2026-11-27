# Marker Corner Pose Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: b794d500-ab5e-525d-8bb0-2ce1ccb43b1d
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/zalomea/aframe-ar-camera-component/tree/7520ea79609abb5f82809ec7743745a25637bf9c

## 题面

I'd like a little Three.js workbench called “Marker Corner Pose Bench” where I can drag the four corners of a square marker around a flat camera view and watch a 3D box follow it. The view is 900×700 pixels; start the marker as a square with corners (300,200), (600,200), (600,500), (300,500), and treat the marker's real size as 95 mm. In the 3D scene, put a perspective camera at the origin looking down -Z, a ground grid, and a small box. Use the two diagonals to find the marker center, map that center into the 3D view, and make the box's distance from the camera go up when the marker looks smaller and down when it looks bigger, using marker size divided by the marker's on-screen edge length. If I tilt the marker, the box should rotate around Z to match. Add a reset button that puts the corners, the box, and the readout back to the starting values, and show the current center, distance, and angle in a readout. Please also expose window.getMarkerState() returning the corners, center, distance, and angle so I can check it. No camera feed, images, or network calls—just the synthetic corners.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "drag the four corners of a square marker around a flat camera view and watch a 3D box follow it",
    "action": "Drag one corner of the marker to a new position in the 2D view and observe the 3D box.",
    "expected": "The box's world position changes in the live 3D scene and remains visible; it is not a static overlay.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "make the box's distance from the camera go up when the marker looks smaller and down when it looks bigger",
    "action": "Drag the four corners inward to shrink the marker, then outward to enlarge it, and compare the distance readout and box depth.",
    "expected": "Shrinking the marker increases the reported distance and moves the box farther from the camera; enlarging it does the opposite.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "If I tilt the marker, the box should rotate around Z to match.",
    "action": "Drag one edge of the marker so the square tilts in the 2D view and inspect the box's rotation.",
    "expected": "The box's rotation around Z changes in the same direction as the marker tilt, not just its position.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Add a reset button that puts the corners, the box, and the readout back to the starting values",
    "action": "Move several corners, click the reset button, and inspect the corners, box pose, and readout.",
    "expected": "The four corners return to the initial square, the box returns to its starting pose, and the readout shows the initial center, distance, and angle.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "expose window.getMarkerState() returning the corners, center, distance, and angle",
    "action": "Call window.getMarkerState() from the browser console after moving a corner.",
    "expected": "It returns an object containing the current four corners, center, distance, and angle values consistent with the visible scene and readout.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
