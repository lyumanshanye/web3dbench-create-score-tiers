# Depth Luma Reprojection Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 4743b51a-9d83-540a-8bcd-7e241ef73f7f
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/huningxin/depthcam_three.js/tree/64de4c9e42a9a83697ecfc85eca9633fc1412384

## 题面

Build a single-page Three.js application called "Depth Luma Reprojection Bench" from the provided clean starter. It must run locally with no network requests, no camera or getUserMedia access, and no external assets. The app reconstructs a bundled depth grid into a 3D point cloud and lets the user inspect individual samples with pointer picking. 1. Depth fixture and projection. Use an 8-column by 6-row depth grid, row-major from the bottom row (r=0) to the top row (r=5), with columns left to right. The values are: r0 = [0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45]; r1 = [0.12, 0.18, 0.24, 0.30, 0.36, 0.42, 0.48, 0.54]; r2 = [0.14, 0.21, 0.28, 0.35, 0.42, 0.49, 0.56, 0.63]; r3 = [0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72]; r4 = [0.18, 0.27, 0.36, 0.45, 0.54, 0.63, 0.25, 0.81]; r5 = [1.00, 1.00, 0.90, 0.95, 1.00, 0.99, 1.00, 1.00]. Treat each value d as normalized depth. Use near = 0.5 m, far = 4.0 m, XtoZ = 1.11146, YtoZ = 0.83359, and zOffset = 0. For cell (c, r), compute u = c / 8, v = r / 6, z = near + d * (far - near), x = (u - 0.5) * z * XtoZ, y = (v - 0.5) * z * YtoZ, and world z = -z + zOffset. Render one point per cell whose d <= cutoff. 2. Camera and controls. Start with a PerspectiveCamera at (0, 0, 0), fov 50, aspect 1, near 0.1, far 100, looking at (0, 0, -1). Use an 800 x 800 canvas. Implement drag-to-orbit around target (0, 0, -1.5) and wheel dolly clamped to distance [1, 8]. Do not use OrbitControls if it is not in the starter; a small custom rig is fine. 3. Cutoff and point size. Add a range input for cutoff from 0.00 to 1.00, step 0.01, default 0.99, and a range input for point size from 1 to 10, step 1, default 3. Changing cutoff must immediately rebuild or update the visible point set; changing point size must update the rendered point size. Show the visible point count as text. 4. Picking readout. On a left click, raycast from the pointer through the camera against the visible points. Select the nearest point within a 12-pixel screen-space threshold. Display the selected cell's column, row, depth, and world x/y/z to three decimals. Clicking empty space clears the selection. Highlight the selected point in a distinct color without changing the other points' color. 5. Deterministic inspection API. Expose window.getPointInfo(c, r) returning {c, r, depth, x, y, z} for any valid cell, using the same formulas even if the cell is currently culled. Expose window.getVisibleCount() returning the current number of rendered points. Both functions must be available after load.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Render one point per cell whose d <= cutoff.",
    "action": "Load the page with the default cutoff of 0.99 and call window.getVisibleCount().",
    "expected": "Returns 43, because 48 cells exist and exactly five values (r5 c0, c1, c4, c6, c7) are greater than 0.99.",
    "observation": "geometry",
    "tolerance": "exact integer",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "x = (u - 0.5) * z * XtoZ",
    "action": "Call window.getPointInfo(6, 4) and compare the returned depth and world coordinates to the stated formulas.",
    "expected": "depth = 0.25, x = 0.382, y = 0.191, z = -1.375 within 0.001.",
    "observation": "transforms",
    "tolerance": "±0.001 m",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Select the nearest point within a 12-pixel screen-space threshold.",
    "action": "Using the initial camera and 800 x 800 canvas, project cell (6, 4) to screen coordinates (about 638, 281), click there, and read the selection readout.",
    "expected": "The readout identifies column 6, row 4, depth 0.250, and world position (0.382, 0.191, -1.375) to three decimals.",
    "observation": "picking",
    "tolerance": "click within ±1 pixel; readout ±0.001",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Implement drag-to-orbit around target (0, 0, -1.5) and wheel dolly clamped to distance [1, 8].",
    "action": "Drag 100 pixels horizontally, then wheel outward repeatedly, and inspect the camera position and orbit target.",
    "expected": "The camera orbits around (0, 0, -1.5) without changing the target, and the camera-to-target distance remains within [1, 8].",
    "observation": "camera",
    "tolerance": "target ±0.001 m; distance inclusive bounds",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Changing cutoff must immediately rebuild or update the visible point set",
    "action": "Set the cutoff slider to 0.50 and call window.getVisibleCount().",
    "expected": "Returns 31, the number of fixture cells with d <= 0.50.",
    "observation": "ui_state",
    "tolerance": "exact integer",
    "critical": true
  },
  {
    "id": "T06",
    "requirement_quote": "changing point size must update the rendered point size",
    "action": "Set the point-size slider to 7 and inspect the rendered points' size value.",
    "expected": "The rendered point size is 7.",
    "observation": "geometry",
    "tolerance": "exact",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
