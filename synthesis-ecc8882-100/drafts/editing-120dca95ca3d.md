# Mouse-driven astronaut rotation and scale control

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 120dca95-ca3d-5859-b967-2522834c70cc
类型: editing | 变体: casual | 能力: scene_transforms

来源: https://github.com/J0SUKE/astronaut-envMap/tree/0788702e743c359fe2035087b65715181d7e87f5

## 题面

Right now moving the mouse does nothing to the astronaut — the handler is there but the rotation code is commented out. I'd like the astronaut to turn toward the cursor: yaw should follow the cursor's horizontal position across ±45°, and pitch should follow the cursor's vertical position across ±15°, so the right edge is +45° yaw and the top edge is +15° pitch. Please ease toward the target instead of snapping, and settle within 1° of the target after one second. Also add a 'Scale' slider to the existing debug panel that scales the astronaut from 0.5 to 2.0 (start at 1.0), and expose a small window.getAstronautState() helper that returns an object with yaw, pitch, scale, rotationX, and rotationY (yaw and pitch in degrees) so I can check the numbers. Keep the orbit controls, the procedural environment map, and the bloom looking the same.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "yaw should follow the cursor's horizontal position across ±45°",
    "action": "Dispatch a mousemove event with clientX = window.innerWidth and clientY = window.innerHeight / 2, wait 1 s, then call window.getAstronautState().",
    "expected": "state.yaw is +45° within 1° and state.rotationY equals +45° in radians within 0.02 rad.",
    "observation": "transforms",
    "tolerance": "±1° / ±0.02 rad",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "pitch should follow the cursor's vertical position across ±15°",
    "action": "Dispatch a mousemove event with clientX = window.innerWidth / 2 and clientY = 0, wait 1 s, then call window.getAstronautState().",
    "expected": "state.pitch is +15° within 1° and state.rotationX equals +15° in radians within 0.02 rad.",
    "observation": "transforms",
    "tolerance": "±1° / ±0.02 rad",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "add a 'Scale' slider to the existing debug panel",
    "action": "Inspect the lil-gui panel DOM for a control labeled 'Scale' and read its min, max, and initial value.",
    "expected": "A slider labeled Scale exists with min 0.5, max 2.0, and initial value 1.0.",
    "observation": "ui_state",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "expose a small window.getAstronautState() helper",
    "action": "Call window.getAstronautState() before and after a mousemove event.",
    "expected": "The function exists and returns an object with numeric yaw, pitch, scale, rotationX, and rotationY fields; values change after mouse movement.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "scales the astronaut from 0.5 to 2.0",
    "action": "Set the Scale slider to 2.0, read window.getAstronautState().scale, then set it to 0.5 and read again.",
    "expected": "state.scale is 2.0 and 0.5 respectively within 0.01.",
    "observation": "transforms",
    "tolerance": "±0.01",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: no_record
