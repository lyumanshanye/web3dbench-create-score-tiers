# Blob Tide Scrubber

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 5a9e9ded-9418-5bbf-95b8-59ae1d6193c1
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/juniorxsound/Metaball_Simulation/tree/7649821f4b59bb2a49327a4b3b83e9dc656c1724

## 题面

I'd love a little Three.js page where a handful of gooey blobs drift around and melt into each other, like a lava lamp I can steer. Let me drag to orbit and scroll to zoom. Give me a play/pause button and a scrubber so I can drag through the motion by hand, and make the motion driven purely by that time value rather than by wall-clock time, so the same moment always gives me the same shapes. I also want a small readout that tells me how many blobs are in the scene and how big the merged surface is — its bounding-box size in scene units is fine. Keep everything procedural, with no models or textures to download, and let me add or remove blobs with a slider.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "make the motion driven purely by that time value rather than by wall-clock time",
    "action": "Pause playback, record the merged surface's world-space bounding box, scrub to t = 2.0 s, then scrub to t = 5.0 s and back to t = 2.0 s, and compare the two samples taken at t = 2.0 s.",
    "expected": "Both samples at t = 2.0 s produce the same bounding-box min/max values and the same vertex count, showing the surface depends only on the scrub time and not on how long the page has been open.",
    "observation": "animation",
    "tolerance": "exact: max component difference <= 1e-4 scene units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Give me a play/pause button and a scrubber",
    "action": "Press play, let the animation run for about one second, press pause, capture the scrub time and the surface bounding box, wait two seconds of wall-clock time, then capture both again.",
    "expected": "While paused, the scrub time and the surface bounding box are unchanged between the two captures, and pressing play again resumes motion from that same time value.",
    "observation": "animation",
    "tolerance": "exact: no change in reported time or bounding box beyond 1e-4",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "a small readout that tells me how many blobs are in the scene and how big the merged surface is",
    "action": "Read the blob-count value shown in the readout, move the blob slider to a different value, and read the readout again.",
    "expected": "The readout's blob count always equals the current slider value, and the readout also shows a numeric surface size in scene units.",
    "observation": "ui_state",
    "tolerance": "exact integer match for the blob count",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "its bounding-box size in scene units is fine",
    "action": "Compute the world-space bounding box of the merged surface mesh from the live scene and compare its three dimensions against the size number printed in the readout.",
    "expected": "The readout's size agrees with the mesh bounding-box dimensions in scene units, and the box is non-degenerate on all three axes.",
    "observation": "geometry",
    "tolerance": "within 2% or 0.01 scene units, whichever is larger",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Let me drag to orbit and scroll to zoom",
    "action": "Drag horizontally across the canvas, then scroll the wheel over the canvas, sampling the camera state before and after each gesture.",
    "expected": "Dragging changes the camera azimuth around the blob cluster and scrolling changes the camera distance, with the cluster remaining in view after both gestures.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
