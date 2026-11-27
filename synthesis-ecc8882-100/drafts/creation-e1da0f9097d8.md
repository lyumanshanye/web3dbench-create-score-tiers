# Pocket Planet Picker

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: e1da0f90-97d8-5e98-8e29-173a38eba995
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/ANONYMOUS-U7P4L/BEST/tree/6bc3bf40fc89464d9cd5527a9ceb5e3dfd124cdc

## 题面

I'd like a little interactive solar system I can explore in the browser with Three.js. Put a glowing Sun at the origin and five planets — Mercury, Venus, Earth, Mars, and Jupiter — as simple colored spheres on a flat orbital plane, with clearly different sizes and spacing. Let me drag to orbit and scroll to zoom around the whole scene. When I click a planet, select it, show its name in a status line, and give it an obvious highlight so I can tell which one is active. The camera should ease toward that planet so I can inspect it, but I should still be able to orbit around it. Clicking empty space should clear the selection and bring the camera back to the overview. Please keep everything procedural — no image textures or remote assets — and make the scene work from a clean starter page.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Put a glowing Sun at the origin and five planets",
    "action": "Inspect the scene graph for a Sun mesh at the origin and five planet meshes named Mercury, Venus, Earth, Mars, and Jupiter.",
    "expected": "All six bodies exist as sphere meshes; planet radii and orbital spacing are visibly distinct; no texture maps are used.",
    "observation": "geometry",
    "tolerance": "qualitative: distinct sizes and spacing; no image textures",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Let me drag to orbit and scroll to zoom around the whole scene.",
    "action": "Simulate a pointer drag across the canvas and a wheel event; compare camera position and distance to target before and after.",
    "expected": "The camera orbits and zooms; its position and distance to the target change in response to the input.",
    "observation": "camera",
    "tolerance": "qualitative: visible change in camera position and zoom distance",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "When I click a planet, select it, show its name in a status line, and give it an obvious highlight",
    "action": "Use a raycast from the canvas point at the projected center of the Earth mesh and dispatch a click.",
    "expected": "The status line contains 'Earth' and the selected object is the Earth mesh; no other planet is selected.",
    "observation": "picking",
    "tolerance": "exact name match; selection is a single object",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "give it an obvious highlight so I can tell which one is active",
    "action": "After selecting Earth, inspect Earth's material, scale, or outline and compare it with an unselected planet.",
    "expected": "Earth has a visible highlight such as an emissive color, outline, or scale bump that unselected planets lack.",
    "observation": "geometry",
    "tolerance": "qualitative: highlight is visually distinct",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Clicking empty space should clear the selection and bring the camera back to the overview.",
    "action": "After selecting Earth, click a canvas point that does not hit any planet; wait for the camera easing to finish.",
    "expected": "Selection clears, the status line shows no planet, and the camera returns to the initial overview position.",
    "observation": "camera",
    "tolerance": "camera position within 10% of initial distance; selection null",
    "critical": true
  }
]
```

静态复审: minor_revision
自动修订: corrected
