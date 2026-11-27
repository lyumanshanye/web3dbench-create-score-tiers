# Click-to-focus planet camera with raycast picking

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 7d897f4e-2cae-5b65-86a3-b9960637f450
类型: editing | 变体: casual | 能力: cameras_picking

来源: https://github.com/ankitjha2603/solar-system3D/tree/5c16a1132032515a9881fe9a3fbd5c07314fae68

## 题面

I'd like to be able to click a planet in the solar system and have the camera glide over to it, keeping that planet centered while it keeps orbiting. Once I'm focused on a planet, dragging should orbit around that planet instead of the Sun. Clicking the Sun or empty space should take me back to the original wide view. Please use raycasting against the body spheres so clicks only count when I actually hit a body, and don't break the existing speed slider or show-path toggle. To make it easy to check, expose `window.getFocusState()` returning the focused body's name (or null), the camera and target positions, and the screen positions of the clickable bodies.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "click a planet in the solar system and have the camera glide over to it",
    "action": "Load the app, call window.getFocusState(), choose a planet entry (e.g. the one named Earth) from bodies, click at its x/y, then call getFocusState() again.",
    "expected": "target equals that body's name; targetPosition is at the body's world position; camera is closer to the body than the baseline overview.",
    "observation": "picking",
    "tolerance": "qualitative: target name exact; targetPosition within a small visual tolerance of the body center; camera distance clearly less than baseline overview.",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "keeping that planet centered while it keeps orbiting",
    "action": "After focusing a planet, let the animation loop advance, call getFocusState() twice, and compare targetPosition and the body's screen position.",
    "expected": "target remains the same body; targetPosition changes as the body orbits; the body's screen position stays near the viewport center.",
    "observation": "animation",
    "tolerance": "qualitative: target unchanged; targetPosition changes; body remains near viewport center.",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Clicking the Sun or empty space should take me back to the original wide view",
    "action": "With a planet focused, click the Sun's screen position from bodies, then click an empty canvas area; read getFocusState() after each.",
    "expected": "target becomes null and camera returns to the original wide overview.",
    "observation": "camera",
    "tolerance": "qualitative: target null; camera position near baseline (-50, 90, 150) within a reasonable visual tolerance.",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "dragging should orbit around that planet instead of the Sun",
    "action": "Focus a planet, record camera, simulate a drag on the canvas, read camera and target.",
    "expected": "camera position changes while target remains the focused body.",
    "observation": "camera",
    "tolerance": "qualitative: camera position changes; target unchanged.",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "don't break the existing speed slider or show-path toggle",
    "action": "Toggle the existing 'Show path' checkbox and move the 'speed' slider; observe orbit path visibility and animation rate.",
    "expected": "orbit path lines still hide/show and speed slider still changes animation rate.",
    "observation": "ui_state",
    "tolerance": "qualitative: existing GUI behavior remains functional.",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
