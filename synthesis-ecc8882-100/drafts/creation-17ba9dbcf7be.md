# Pandemic Pulse Globe

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 17ba9dbc-f7be-5624-ac5d-b67b64d63524
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/ladybug-tools/spider-covid-19-viz-3d/tree/6195f1346a36855980a563b1ddec9e2a6c435053

## 题面

I want a small 3D globe that replays a few days of case counts as bars. Use this tiny dataset: New York (lat 40.7, lon -74.0) [10,20,30,40]; London (51.5, -0.1) [5,15,25,35]; Tokyo (35.7, 139.7) [8,16,24,32]; Sydney (-33.9, 151.2) [12,18,24,30]; Nairobi (-1.3, 36.8) [4,8,12,16]. Put a procedural globe of radius 5 at the origin, Y up. Place each site using standard latitude/longitude on that globe. Each site gets a thin bar that starts on the globe surface and points straight outward; make its height 0.1 units per case and name it bar-<siteId> (for example bar-new-york). Start on day 0. Add a play/pause button and a day slider from 0 to 3. Playing should step one day per second and loop. A reset button should return to day 0 and pause. Please expose window.logPlaybackState() returning the current day and whether it is playing. Keep everything local and procedural; no textures, models, or network.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Put a procedural globe of radius 5 at the origin, Y up.",
    "action": "Inspect the live scene for a mesh named globe and measure its bounding sphere.",
    "expected": "A globe mesh exists, is centered at (0,0,0), and has radius 5.0 world units.",
    "observation": "geometry",
    "tolerance": "±0.05 world units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Each site gets a thin bar that starts on the globe surface and points straight outward; make its height 0.1 units per case and name it bar-<siteId> (for example bar-new-york).",
    "action": "At initial load on day 0, find the five bar meshes named bar-new-york, bar-london, bar-tokyo, bar-sydney, and bar-nairobi; measure each bar's base distance from the origin and its outward length.",
    "expected": "All five bars exist; each base is at radius 5.0; heights are 1.0, 0.5, 0.8, 1.2, and 0.4 world units respectively.",
    "observation": "geometry",
    "tolerance": "base ±0.05; height ±0.02 world units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Playing should step one day per second and loop.",
    "action": "Click play from day 0, wait about 1.1 seconds, then call window.logPlaybackState().",
    "expected": "The reported day advances to 1 and playing remains true; continued playback wraps from day 3 back to day 0.",
    "observation": "animation",
    "tolerance": "day integer exact; timing ±0.3 s",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "A reset button should return to day 0 and pause.",
    "action": "Set the slider to day 3, start playback, then click reset.",
    "expected": "The day returns to 0, playing becomes false, and the five bar heights return to their day-0 values.",
    "observation": "ui_state",
    "tolerance": "day exact; heights ±0.02 world units",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Please expose window.logPlaybackState() returning the current day and whether it is playing.",
    "action": "Call window.logPlaybackState() before and after pressing play.",
    "expected": "It returns an object with an integer day in 0..3 and a boolean playing flag that changes from false to true.",
    "observation": "runtime",
    "tolerance": "exact types and value ranges",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
