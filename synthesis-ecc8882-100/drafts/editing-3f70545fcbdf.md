# Reuse the globe and add a surface pin

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 3f70545f-cbdf-5928-ae4c-d3f636650c5e
类型: editing | 变体: casual | 能力: scene_transforms

来源: https://github.com/umangbhalodiya/ThreeJs-3d-Globe/tree/768c7371db1bb844bc99bc21232709e8eb502002

## 题面

Hey, the layer buttons on the little Three.js globe are driving me nuts: every click seems to stack another canvas and spin loop, so the page gets heavier and the globe spins like crazy. Can you make the layer switch reuse the globe that’s already there instead of building a new one? The texture should just swap on the existing Earth sphere, and the old controls (drag to spin, wheel/arrow zoom) should keep working.

While you’re in there, I’d love a small pin sitting right on the surface on the Earth's local +X side at the equator, attached to the Earth so it turns with the globe. The existing Earth sphere is radius 200, so the pin should sit at that radius; a little sphere is fine, just make it clearly visible and name it `surfacePin`. Please also expose a tiny `window.globeState()` helper that returns `{ canvasCount, layer, pinWorld }` — how many canvases are alive, which layer is selected, and the pin’s world position — so I can check it from the console.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "The texture should just swap on the existing Earth sphere",
    "action": "Load the page, record the number of canvases under #container and the Earth material's texture image URL, click the 'Cloud Fraction' layer icon, wait 500 ms, then re-check both.",
    "expected": "Canvas count remains 1 (no second WebGLRenderer canvas) and the existing Earth material's texture uniform now uses the Cloud Fraction texture URL.",
    "observation": "runtime",
    "tolerance": "exact canvas count; texture URL must match the selected layer's textureImg exactly",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "a small pin sitting right on the surface on the Earth's local +X side at the equator",
    "action": "Traverse the live scene for an object named surfacePin; read its parent and local position.",
    "expected": "surfacePin is a child of the Earth mesh and its local position is (200, 0, 0) within 1 unit, i.e. on the local +X equator at radius 200.",
    "observation": "transforms",
    "tolerance": "±1.0 unit on each axis",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "attached to the Earth so it turns with the globe",
    "action": "Read surfacePin's world position, let the globe auto-rotate for about 1 second, then read it again.",
    "expected": "The pin's world position changes as the Earth rotates while its local position stays (200,0,0); it is parented to the Earth mesh, not the scene root.",
    "observation": "transforms",
    "tolerance": "world position changes by more than 0.1 units; local position unchanged within 0.01",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "returns `{ canvasCount, layer, pinWorld }`",
    "action": "Call window.globeState() after selecting the 'Cloud Fraction' layer.",
    "expected": "Returns an object with canvasCount === 1, layer === 'Cloud Fraction', and pinWorld as a 3-number array matching the pin's live world position.",
    "observation": "runtime",
    "tolerance": "exact layer string; pinWorld components within 0.5 units of the scene value",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "the old controls (drag to spin, wheel/arrow zoom) should keep working",
    "action": "Simulate a wheel zoom, an arrow-key zoom, and a drag on the globe, then release; inspect camera distance and rotation.",
    "expected": "Wheel/arrow zoom still changes camera distance within [350, 1000]; drag still changes rotation and auto-spin resumes after release.",
    "observation": "camera",
    "tolerance": "distance stays within [350, 1000]; rotation changes by more than 0.01 rad",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
