# Living Heightfield Playground

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 01f74af3-531e-595c-826c-bd9518ee5207
类型: creation | 变体: casual | 能力: parametric_geometry

来源: https://github.com/Claeb101/procedural-mesh-animation/tree/b2032d4e4aead0d78140db2c01dba4bbcf7e5868

## 题面

I'd like a small Three.js playground for watching a flat grid come alive. Start from a clean page and make a square heightfield mesh (about 80x80 vertices, 0.1 units apart) that I can orbit around with the mouse. Give me three simple modes I can switch between: a pulsing bump, a radial ripple, and a lumpy noise terrain. Each mode should update the mesh's height every frame from a time value, and color the vertices so the shape reads clearly. Add a play/pause button and a slider that scrubs the time value, and show the current mode and time in a small readout. Keep everything procedural and local—no models, textures, or network calls. I want the mesh to visibly change when I switch modes or drag the time slider, and I want the camera to stay usable while it animates.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "make a square heightfield mesh",
    "action": "Load the page and inspect the rendered scene graph and mesh geometry.",
    "expected": "The scene contains a single indexed grid mesh with a position attribute of many vertices and an index buffer forming triangles; it is not a default four-corner plane.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "three simple modes I can switch between: a pulsing bump, a radial ripple, and a lumpy noise terrain",
    "action": "Switch through all three modes and sample vertex heights for each mode.",
    "expected": "Each mode produces a visibly distinct height field: a centered pulse, concentric radial waves, and irregular noise; switching modes changes the surface without a page reload.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "update the mesh's height every frame from a time value",
    "action": "Run playback and compare sampled vertex heights across two frames.",
    "expected": "Sampled heights change over time while the mesh object and vertex count remain stable, showing in-place per-frame height updates.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Add a play/pause button and a slider that scrubs the time value",
    "action": "Pause playback, drag the time slider, orbit the camera, and inspect the readout and mesh.",
    "expected": "Pause stops time advancement; the slider changes the displayed time and mesh heights; the readout updates; orbit remains usable.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "color the vertices so the shape reads clearly",
    "action": "Inspect the mesh geometry's color attribute across the surface.",
    "expected": "The mesh has per-vertex RGB colors that vary across the surface and change with height or mode, rather than a single flat material color.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
