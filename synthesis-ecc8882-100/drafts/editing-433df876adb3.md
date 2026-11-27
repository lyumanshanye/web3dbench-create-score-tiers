# Click-to-pick cube with hit marker and readout

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 433df876-adb3-56ee-96ad-6b0b54090d4a
类型: editing | 变体: casual | 能力: cameras_picking

来源: https://github.com/Robpayot/threejs-boilerplate/tree/2064c5f8c531aed900b1357fca7e1ffa7156751c

## 题面

Hey, I'm using this little three.js boilerplate and I'd like to make the cube clickable. Please keep the white background, the black 1x1x1 cube at the origin, the axes helper, the camera at (5,5,5), the OrbitControls, the resize handling, and the render loop as they are. Add a pointer click interaction: raycast from the camera through the pointer against the cube only. If it hits, select the cube by changing its material color to 0xff6600, and put a small red marker sphere (radius 0.08) at the exact world-space hit point. Name the cube `pick-cube` and the marker `pick-marker`. If the click misses the cube, clear the selection, set the cube back to 0x000000, and remove the marker. Only count it as a click if the pointer moves less than 5 pixels between pointerdown and pointerup, so orbiting still works. Also show the hit point in a readout element with id `hit-readout` using the format `Hit: x=<x>, y=<y>, z=<z>` with each coordinate to two decimals; on a miss show `No hit`. The marker position should match the raycast intersection within 0.01 world units. Please don't add any other objects or change the existing controls.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "If it hits, select the cube by changing its material color to 0xff6600",
    "action": "Click the visible cube at its screen center in a live browser, then inspect the scene graph.",
    "expected": "pick-cube.material.color.getHex() === 0xff6600 and a mesh named pick-marker exists.",
    "observation": "picking",
    "tolerance": "exact color; marker presence boolean",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "The marker position should match the raycast intersection within 0.01 world units.",
    "action": "Recompute the ray from the camera through the click NDC, intersect pick-cube, and compare the intersection point to pick-marker.position.",
    "expected": "World-space distance between the intersection point and pick-marker.position is <= 0.01.",
    "observation": "transforms",
    "tolerance": "0.01 world units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "If the click misses the cube, clear the selection, set the cube back to 0x000000, and remove the marker.",
    "action": "Click a background pixel at least 50 px away from the cube, then inspect the scene graph and readout.",
    "expected": "No pick-marker exists; pick-cube.material.color.getHex() === 0x000000; #hit-readout text is No hit.",
    "observation": "picking",
    "tolerance": "exact state",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Only count it as a click if the pointer moves less than 5 pixels between pointerdown and pointerup, so orbiting still works.",
    "action": "Pointerdown on the cube, move 20 px, pointerup, then inspect camera orientation and selection state.",
    "expected": "OrbitControls camera orientation changes and no pick-marker is created; pick-cube remains 0x000000.",
    "observation": "camera",
    "tolerance": "camera orientation change > 0; selection state exact",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "show the hit point in a readout element with id `hit-readout` using the format `Hit: x=<x>, y=<y>, z=<z>` with each coordinate to two decimals; on a miss show `No hit`.",
    "action": "Click the cube, read #hit-readout.textContent, and compare its numbers to pick-marker.position.",
    "expected": "Text matches Hit: x=<x>, y=<y>, z=<z> with two decimals; each coordinate is within 0.01 of pick-marker.position; after a miss the text is No hit.",
    "observation": "ui_state",
    "tolerance": "0.01 numeric; exact format",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
