# Fix the 3D Kintone gallery: real shapes and a steady, repeatable spin

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 7ab9ce0f-3c36-5e9c-851d-39d6c3f477a7
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/sean-kintone/3D-Kintone-Gallery/tree/6f17a6bdd8956039a5121c111f288ca8dce6a8a6

## 题面

Hey — our little 3D gallery is a mess right now. When I open it, the shapes either don't show up at all or they come out flat and invisible, and whatever does render twitches around randomly instead of spinning nicely. Can you get it working? Each record should turn into a real cube or torus sized from its own length, width and depth numbers, with a solid color, and they should all spin smoothly at the same steady speed instead of jittering. The spin should also be the same every time I reload — right now it's different on every frame. Please keep the camera, the lights and the overall layout exactly as they are.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Each record should turn into a real cube or torus sized from its own length, width and depth numbers",
    "action": "Load the fixture and, for the Cube record with length 4, width 6, depth 8, read the created mesh's geometry.type, geometry.parameters and geometry.boundingBox.",
    "expected": "A BoxGeometry mesh exists whose three side lengths equal {4, 6, 8} in some order, and no mesh in the scene has null or degenerate geometry.",
    "observation": "geometry",
    "tolerance": "±0.01 on each side length; order-insensitive",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "they should all spin smoothly at the same steady speed instead of jittering",
    "action": "Step the render loop frame by frame and record each mesh's rotation.x and rotation.y on consecutive frames, then compare per-frame deltas across meshes and across frames.",
    "expected": "Each mesh's per-frame rotation delta is constant over time and identical across all meshes; no frame-to-frame random variation remains.",
    "observation": "animation",
    "tolerance": "deltas equal within 1e-6",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "The spin should also be the same every time I reload",
    "action": "Reload the harness twice and record every mesh's rotation.x and rotation.y after the same number of stepped frames.",
    "expected": "Rotation values after N frames are identical between the two runs.",
    "observation": "animation",
    "tolerance": "exact equality (within 1e-9)",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "with a solid color",
    "action": "Inspect each created mesh's material after load.",
    "expected": "Every mesh has a non-null material whose color is a THREE.Color instance, i.e. a solid color rather than the blanked-out null material.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Please keep the camera, the lights and the overall layout exactly as they are.",
    "action": "Read the scene's camera and light children after load.",
    "expected": "PerspectiveCamera with fov 75, near 0.1, far 1000 at position z = 70; one AmbientLight(0x404040) and two PointLights at (20, 20, 45) and (-20, -15, 45).",
    "observation": "camera",
    "tolerance": "±0.001 on positions; exact on fov/near/far",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
