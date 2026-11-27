# Pocket Orbit Diorama

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 0c752d1c-5257-5981-ba65-908a4c10a719
类型: creation | 变体: casual | 能力: parametric_geometry

来源: https://github.com/J0SUKE/astronaut-envMap/tree/0788702e743c359fe2035087b65715181d7e87f5

## 题面

Build me a little “Space Window” scene with Three.js in the clean starter. I want a round planet at the center with a flat ring around it, a small moon that slowly circles the planet, and a tiny astronaut floating nearby made only from simple shapes like spheres, boxes, and cylinders. No downloaded models or textures—just procedural geometry and a dark starry background. I should be able to drag to orbit the camera around the scene. Clicking the moon should pause and resume its orbit, and a Reset button should put the moon back at its starting spot and clear the pause. Keep it all in one page and make the 3D objects clearly visible.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a round planet at the center with a flat ring around it, a small moon that slowly circles the planet, and a tiny astronaut floating nearby made only from simple shapes",
    "action": "Traverse the live scene graph and inspect mesh geometry and world positions for a sphere-like planet, a flat ring or annulus, a moon mesh, and an astronaut group assembled from multiple primitive meshes.",
    "expected": "A planet mesh is centered near the origin, a flat ring surrounds it, a separate moon mesh exists, and an astronaut group contains several primitive meshes such as spheres, boxes, or cylinders floating nearby.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "a small moon that slowly circles the planet",
    "action": "Sample the moon's world position at two different animation times and compare its distance and angle relative to the planet center.",
    "expected": "The moon's position changes over time, its distance from the planet stays approximately constant, and it travels around the planet rather than remaining static.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Clicking the moon should pause and resume its orbit",
    "action": "Project the moon to screen space, dispatch a pointer click on it, sample its position over time, then click it again and sample again.",
    "expected": "The first click stops the moon's orbital motion; the second click restarts it, with the moon continuing from its paused position.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "a Reset button should put the moon back at its starting spot and clear the pause",
    "action": "Pause the moon, record its initial position, click the Reset button, and compare the moon's new position and motion state.",
    "expected": "The moon returns to its recorded starting position and its orbit resumes automatically after reset.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "I should be able to drag to orbit the camera around the scene",
    "action": "Simulate a pointer drag across the canvas and compare the camera position and orientation before and after the drag.",
    "expected": "The camera moves around the scene target in response to the drag while the scene remains visible and orbitable.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
