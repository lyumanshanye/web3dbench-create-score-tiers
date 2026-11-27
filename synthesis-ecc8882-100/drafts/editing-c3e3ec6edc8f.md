# Click-to-focus car camera with reset

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: c3e3ec6e-dc8f-5e7b-ac06-0f19a7c8b314
类型: editing | 变体: casual | 能力: cameras_picking

来源: https://github.com/ASouthernCat/simple-muscle-car/tree/194709f75fae97fb50983179c4c6620a34676e2c

## 题面

Hey, I love the car showcase but I want to be able to click the car and get a closer look. Please add a click-to-focus interaction: when I click any mesh under the object named '车身', the OrbitControls target should move to that object's world-space bounding-box center (Box3.setFromObject(body).getCenter()), and the camera should end up 5.5 units away from that target while keeping the current viewing direction (new camera position = target + normalize(old camera position - old target) * 5.5). Keep the existing orbit/zoom limits (minDistance 3.8, maxDistance 19.5, maxPolarAngle Math.PI/2 - Math.PI/36, enablePan false) and don't break the intro or the Space animation. Clicking empty space (a click that misses the car body) or pressing Escape should reset the camera to the original default view at (-4.47, 3.77, -6.47) with target (0, 0.5, 0). Also expose window.focusCarPart(name) and window.resetCameraView() so I can test it without hunting for pixels; if the name isn't found, leave the camera unchanged. The focus should settle within 0.5 seconds, and the reset should be immediate. Please keep it working on desktop and don't add any new network assets.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "the OrbitControls target should move to that object's world-space bounding-box center (Box3.setFromObject(body).getCenter()), and the camera should end up 5.5 units away from that target while keeping the current viewing direction (new camera position = target + normalize(old camera position - old target) * 5.5)",
    "action": "In the running app, call window.focusCarPart('车身') and read controls.target and camera.position.",
    "expected": "controls.target matches Box3.setFromObject(body).getCenter() within 0.05 units; camera is 5.5 ±0.05 units from target; camera-to-target direction matches the pre-focus direction within 0.02.",
    "observation": "camera",
    "tolerance": "0.05 units; 0.02 direction",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "when I click any mesh under the object named '车身'",
    "action": "Use browser automation to project a descendant mesh of '车身' to screen coordinates and click it.",
    "expected": "The click triggers focus; controls.target becomes the body bounding-box center and camera distance is 5.5 ±0.05.",
    "observation": "picking",
    "tolerance": "0.05 units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Clicking empty space (a click that misses the car body) or pressing Escape should reset the camera to the original default view",
    "action": "After focusing, click a canvas point that misses all car-body meshes; then focus again and press Escape.",
    "expected": "controls.target returns to (0, 0.5, 0) and camera.position returns to (-4.47, 3.77, -6.47) within 0.05 units; reset is immediate on the next frame.",
    "observation": "camera",
    "tolerance": "0.05 units",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Keep the existing orbit/zoom limits (minDistance 3.8, maxDistance 19.5, maxPolarAngle Math.PI/2 - Math.PI/36, enablePan false)",
    "action": "Read controls.minDistance, maxDistance, maxPolarAngle, and enablePan after the edit.",
    "expected": "minDistance 3.8, maxDistance 19.5, maxPolarAngle Math.PI/2 - Math.PI/36, and enablePan false remain unchanged.",
    "observation": "transforms",
    "tolerance": "exact numeric equality",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Also expose window.focusCarPart(name) and window.resetCameraView() so I can test it without hunting for pixels; if the name isn't found, leave the camera unchanged.",
    "action": "Check typeof window.focusCarPart and window.resetCameraView; call focusCarPart('missing') and compare camera state.",
    "expected": "Both are functions; focusCarPart('missing') leaves camera position and target unchanged within 0.001.",
    "observation": "runtime",
    "tolerance": "0.001 units",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
