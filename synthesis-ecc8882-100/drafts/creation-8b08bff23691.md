# Third-Person Robot Picking Playground

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 8b08bff2-3691-56a3-af34-615f10fdd2e9
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/yasmeen2001234/r3f-Third-person-joysticks/tree/8dbcc54f1de8c0f6eb8cd61f3a76a9ef8415bfa1

## 题面

I'd like a small Three.js playground for a third-person robot walk. Use meters and Y-up, with a 20 by 20 meter ground centered on the origin at y=0 and a simple box-built robot starting at the origin facing +Z. Put a wall 4 meters wide and 2 meters tall at x=3, z=0 so I can test camera blocking. Let me drive it with WASD: W/S move forward/back along the robot's facing, A/D turn it, and the camera should follow behind at about 4 meters back and 2 meters up, looking at the robot's chest. Clicking the ground should raycast to the exact point under the pointer, drop a visible marker there, and make the robot turn and walk to that marker. If a wall stands between the camera and the robot, pull the camera in so it doesn't clip through the wall, then let it ease back out when clear. Add a reset button that puts the robot back at the origin facing +Z, restores the follow camera, and clears the marker. Keep everything local and procedural—no models, textures, or network calls.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a 20 by 20 meter ground centered on the origin at y=0 and a simple box-built robot starting at the origin facing +Z",
    "action": "Load the page and inspect the scene graph for the ground plane and robot root.",
    "expected": "Ground spans x,z in [-10,10] at y=0; robot root is at (0,0,0) with its forward axis +Z.",
    "observation": "geometry",
    "tolerance": "±0.1 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Let me drive it with WASD: W/S move forward/back along the robot's facing, A/D turn it",
    "action": "Dispatch keydown W for 0.5 s, then keydown D for 0.5 s, and read the robot transform.",
    "expected": "W moves the robot along its local +Z; D changes its yaw; the camera remains behind the robot at roughly 4 m back and 2 m up.",
    "observation": "transforms",
    "tolerance": "±0.5 m and ±5°",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Clicking the ground should raycast to the exact point under the pointer, drop a visible marker there, and make the robot turn and walk to that marker.",
    "action": "Click a known ground pixel away from the robot and inspect the marker and robot target.",
    "expected": "A marker appears at the raycast ground point; the robot turns toward it and moves to within 0.25 m of that point.",
    "observation": "picking",
    "tolerance": "±0.25 m",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "If a wall stands between the camera and the robot, pull the camera in so it doesn't clip through the wall, then let it ease back out when clear.",
    "action": "Move the robot so the wall lies between it and the follow camera, then move clear.",
    "expected": "Camera distance to robot drops below the unobstructed 4 m follow distance while blocked and returns toward 4 m when clear.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Add a reset button that puts the robot back at the origin facing +Z, restores the follow camera, and clears the marker.",
    "action": "Move and turn the robot, then activate the reset button.",
    "expected": "Robot returns to (0,0,0) facing +Z; camera returns to the default follow pose; marker is cleared.",
    "observation": "ui_state",
    "tolerance": "±0.1 m and ±1°",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
