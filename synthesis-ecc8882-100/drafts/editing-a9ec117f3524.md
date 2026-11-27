# Offline Depth Fixture and Click-to-Sample for depthcam_three.js

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: a9ec117f-3524-55a6-8855-3e6be24a1154
类型: editing | 变体: casual | 能力: cameras_picking

来源: https://github.com/huningxin/depthcam_three.js/tree/64de4c9e42a9a83697ecfc85eca9633fc1412384

## 题面

Could you make this depth-camera demo usable without a real camera? I'd like to open it with `?fixture=1` and have it skip the camera prompt, then build the same 640×480 point cloud from a generated depth image instead of the video. Use a centered rectangle that is half the frame width and half the frame height at depth 0.5, with the rest of the image at 1.0 so the shader discards it. Keep the existing point grid, shader projection, and mouse look-around/camera framing (camera starts at 0, 0, 500 and looks at 0, 0, -1000). I also want to click on the cloud and see the depth under the cursor; map the click to the 640×480 depth image and show the sampled depth in a small overlay or console. Please add a `window.depthcamState()` helper that returns `pointCount`, `visiblePointCount`, `cameraPosition` (x/y/z), and `lastPick.depth` so I can check it. The normal camera path should still work when `?fixture=1` is absent.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "open it with `?fixture=1` and have it skip the camera prompt",
    "action": "Load index.html with the query string ?fixture=1 in a browser with no camera permission granted; wait for the scene to initialize.",
    "expected": "The page does not call getUserMedia or show a camera-permission prompt; the point-cloud scene and renderer are created, and window.depthcamState() is available.",
    "observation": "runtime",
    "tolerance": "no prompt; ready within 5 s",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "build the same 640×480 point cloud from a generated depth image",
    "action": "In fixture mode, read window.depthcamState().pointCount and inspect the scene's point geometry.",
    "expected": "pointCount is 307200 (640 × 480), matching the baseline point grid.",
    "observation": "geometry",
    "tolerance": "exact integer",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "a centered rectangle that is half the frame width and half the frame height at depth 0.5",
    "action": "In fixture mode, read window.depthcamState().visiblePointCount and compare it with the number of vertices whose normalized x and y both fall in the middle half of the frame.",
    "expected": "visiblePointCount is 76800 (320 × 240), because the background at depth 1.0 is discarded by the shader.",
    "observation": "geometry",
    "tolerance": "exact integer",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "click on the cloud and see the depth under the cursor",
    "action": "In fixture mode, dispatch a click at the center of the WebGL canvas, then read window.depthcamState().lastPick.depth.",
    "expected": "lastPick.depth is 0.5, the depth of the centered rectangle at the canvas center.",
    "observation": "picking",
    "tolerance": "±0.01",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "camera starts at 0, 0, 500 and looks at 0, 0, -1000",
    "action": "In fixture mode, read window.depthcamState().cameraPosition and the camera's lookAt target; then move the mouse and observe the camera position changes smoothly.",
    "expected": "Initial camera position is (0, 0, 500) and the lookAt target is (0, 0, -1000); mouse movement still produces the baseline parallax lerp.",
    "observation": "camera",
    "tolerance": "position ±0.5 units; lookAt target ±0.5 units",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
