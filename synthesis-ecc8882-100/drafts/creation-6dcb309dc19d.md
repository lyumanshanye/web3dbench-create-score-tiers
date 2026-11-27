# Third-Person Pillar Playground

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 6dcb309d-c19d-576e-a517-cbdecd9930c0
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/wass08/r3f-3rd-person-controller-final/tree/98e2489ee1aa3064e0c8c5ab65be64a2919f59d4

## 题面

Can you build me a little third-person playground in Three.js? I want a capsule character standing on a flat ground plane with maybe five colored pillars scattered around, all made from simple procedural shapes — no downloaded models or textures, and it should run offline.

I'd like to steer with WASD or the arrow keys, and the character should move relative to wherever the camera is looking. The camera should sit behind and above the character, follow smoothly, and let me drag with the mouse to swing around it; please clamp the up/down tilt so it never flips over or goes under the ground.

Clicking a pillar should highlight it and show its name in a small status line, and clicking empty ground should clear that. Add a reset key that puts the character back at the start and the camera behind it again. Keep it all in one page and make the controls feel responsive.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "a capsule character standing on a flat ground plane with maybe five colored pillars scattered around",
    "action": "Load the page and inspect the live scene graph.",
    "expected": "The scene contains one ground plane, one capsule-shaped character mesh, and five distinct pillar meshes with visibly different colors.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "the character should move relative to wherever the camera is looking",
    "action": "Orbit the camera about 90 degrees with a drag, then hold W for one second.",
    "expected": "The character moves along the camera's horizontal forward direction rather than along a fixed world axis.",
    "observation": "transforms",
    "tolerance": "qualitative (direction follows camera forward, not world +Z)",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "let me drag with the mouse to swing around it; please clamp the up/down tilt so it never flips over or goes under the ground",
    "action": "Drag the pointer far upward and then far downward while watching the camera.",
    "expected": "The camera yaw follows the drag, pitch stops before flipping over or dipping below the ground, and the camera keeps looking at the character.",
    "observation": "camera",
    "tolerance": "qualitative (no flip; camera stays above ground)",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking a pillar should highlight it and show its name in a small status line",
    "action": "Click a pillar, then click empty ground.",
    "expected": "The clicked pillar gets a visible highlight and its name appears in the status line; clicking ground removes the highlight and clears the text.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Add a reset key that puts the character back at the start and the camera behind it again.",
    "action": "Move the character and orbit the camera, then press the reset key.",
    "expected": "The character returns to its starting position and the camera returns behind it at the default orientation.",
    "observation": "transforms",
    "tolerance": "qualitative (matches initial pose)",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
