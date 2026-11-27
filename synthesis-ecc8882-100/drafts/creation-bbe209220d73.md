# Spin-and-Pin Globe

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: bbe20922-0d73-5dea-91e9-2935c302cbfc
类型: creation | 变体: casual | 能力: cameras_picking

来源: https://github.com/arscan/encom-globe/tree/8e49c01da28f8699fa78c42958db2f64697c501e

## 题面

I'd love a little interactive 3D globe I can spin around and poke at. Please build it as a single local page with Three.js, no network assets or image files — just a procedurally drawn sphere with a faint latitude/longitude grid and a dark space background. Start with four labeled city pins: Vancouver (49.25, -123.10), Tokyo (35.69, 129.69), Sydney (-33.87, 151.21), and Cairo (30.06, 31.25). Each pin should sit on the globe surface at its coordinates and have a short line pointing outward plus a small dot. At startup, the point at 0° latitude and 0° longitude should face the camera. I want to drag to rotate the globe, and when I click the sphere it should drop a new pin at that spot (within about two degrees) and show the latitude and longitude in a status line. A Reset button should bring back just the original four pins. Name the sphere mesh `globe` and each pin group `pin-<city>` in lowercase so the scene is easy to inspect. Keep it deterministic and make the globe feel like a real 3D object, not a flat map.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Start with four labeled city pins: Vancouver (49.25, -123.10), Tokyo (35.69, 129.69), Sydney (-33.87, 151.21), and Cairo (30.06, 31.25).",
    "action": "Load the page and inspect the scene graph for the globe mesh and pin groups.",
    "expected": "Exactly four pin groups named pin-vancouver, pin-tokyo, pin-sydney, and pin-cairo exist, and each pin's direction from the globe center matches its stated lat/lon within 1 degree angular error.",
    "observation": "geometry",
    "tolerance": "pin count exactly 4; angular error <= 1 degree",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "I want to drag to rotate the globe",
    "action": "Simulate a horizontal pointer drag across the canvas and compare the globe mesh or camera orientation before and after.",
    "expected": "The globe mesh rotation or camera orbit changes by more than 10 degrees, the scene remains rendered, and no transform becomes NaN.",
    "observation": "transforms",
    "tolerance": "> 10 degrees change; no NaN",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "when I click the sphere it should drop a new pin at that spot (within about two degrees) and show the latitude and longitude in a status line",
    "action": "Click the canvas center at startup, where 0 latitude and 0 longitude face the camera, then read the status line and inspect the new pin.",
    "expected": "A new pin is added near the clicked point, and the status line reports latitude and longitude within 2 degrees of 0,0.",
    "observation": "picking",
    "tolerance": "<= 2 degrees",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "A Reset button should bring back just the original four pins.",
    "action": "Add a user pin by clicking the globe, then activate the Reset button.",
    "expected": "The scene returns to exactly the four original city pins, with no user-added pin remaining.",
    "observation": "ui_state",
    "tolerance": "pin count exactly 4",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "no network assets or image files",
    "action": "Load the page with network monitoring enabled and inspect requested URLs.",
    "expected": "No external network requests are made for assets, images, models, fonts, or data.",
    "observation": "runtime",
    "tolerance": "zero external requests",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
