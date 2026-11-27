# Dolly Zoom Calibration Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 8ae370aa-2fc7-53a4-8686-4d690f01aa11
类型: creation | 变体: technical | 能力: parametric_geometry

来源: https://github.com/rock-biter/vertigo-effect-01/tree/05ed4388e9cdd8b03ec2cd2db1714813dd73e900

## 题面

Build a single-page Three.js app called “Dolly Zoom Calibration Bench” that demonstrates a dolly zoom on a procedural city block. Use a clean starter with Three.js available locally; do not load models, images, or network assets. Use meters, Y-up, and a perspective camera.

1. Scene: create exactly 36 box meshes in a 6×6 grid on the XZ plane. Each box has a 1×1 footprint. For column i and row j (both 0–5), set height h = 1 + ((i * 7 + j * 13) % 9) * 0.5, so heights range from 1.0 to 5.0. Place the box center at x = -5 + 2*i, z = -5 + 2*j, y = h/2. Use one shared MeshStandardMaterial or MeshPhysicalMaterial with color 0x7744cb. Add a ground plane at y=0 and a point light.

2. Camera and dolly-zoom math: use a PerspectiveCamera with near 0.1 and far 10000. The look-at target is T = (0, 2, 0). At progress p = 0, the camera is at C0 = (0, 4, 16) and fov = 60°. Define d0 = |C0 - T| and R = d0 * tan(30°). For any p in [0,1], set fov = lerp(60, 15, p) and distance d = R / tan(fov/2). Keep the camera on the ray from T through C0: C = T + normalize(C0 - T) * d. Call camera.updateProjectionMatrix() after changing fov.

3. Controls: add a range input with id “progress”, min 0, max 1, step 0.01, and a text readout showing progress to two decimals. Add a “Play” button that advances progress from its current value to 1 at 0.25 units per second, then stops at 1. Add a “Reset” button that sets progress to 0. The slider and buttons must update the camera immediately.

4. Test API: expose window.setDollyProgress(p), which clamps p to [0,1], updates the slider, readout, and camera, and returns the applied progress. Expose window.logDollyState(), which returns an object with progress, fov in degrees, distance from T to the camera, camera position as {x,y,z}, and screenRadius = distance * tan(fov/2 in radians). The screenRadius must stay within 0.01 of R for all p.

5. Resize: keep the canvas full-window and update camera aspect and renderer size on window resize. Do not use Math.random for geometry; the scene must be identical on every reload.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "create exactly 36 box meshes in a 6×6 grid on the XZ plane",
    "action": "Inspect the scene graph after load; count meshes with BoxGeometry and check positions and heights for i=0,j=0 and i=4,j=4.",
    "expected": "36 boxes; at (i=0,j=0) height=1.0, center=(-5,0.5,-5); at (i=4,j=4) height=5.0, center=(3,2.5,3).",
    "observation": "geometry",
    "tolerance": "±0.001 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "At progress p = 0, the camera is at C0 = (0, 4, 16) and fov = 60°.",
    "action": "Call window.setDollyProgress(0) and read camera state via window.logDollyState().",
    "expected": "progress=0, fov=60, camera position (0,4,16), distance≈16.1245, screenRadius≈9.3095.",
    "observation": "camera",
    "tolerance": "±0.01",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "set fov = lerp(60, 15, p) and distance d = R / tan(fov/2)",
    "action": "Call window.setDollyProgress(1) and read state via window.logDollyState().",
    "expected": "fov=15, distance≈70.71, camera position≈(0,10.77,70.16), screenRadius≈9.3095.",
    "observation": "camera",
    "tolerance": "±0.05",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "advances progress from its current value to 1 at 0.25 units per second, then stops at 1",
    "action": "Set progress to 0, click Play, wait 1.0 s, read progress; continue waiting until 5 s total.",
    "expected": "After ~1 s progress≈0.25; after 4 s progress=1 and remains 1.",
    "observation": "animation",
    "tolerance": "±0.05 progress; timing ±0.2 s",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "window.setDollyProgress(p), which clamps p to [0,1]",
    "action": "Call window.setDollyProgress(-0.5) and window.setDollyProgress(1.5); inspect slider value and readout.",
    "expected": "Returns 0 and 1 respectively; slider value and readout show 0.00 and 1.00; camera matches endpoints.",
    "observation": "ui_state",
    "tolerance": "exact for clamp; ±0.01 for readout",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "The screenRadius must stay within 0.01 of R for all p.",
    "action": "Call window.logDollyState() at p=0, 0.25, 0.5, 0.75, 1.0 and compare screenRadius.",
    "expected": "All screenRadius values equal R≈9.3095 within 0.01.",
    "observation": "runtime",
    "tolerance": "±0.01",
    "critical": true
  }
]
```

静态复审: perfect
自动修订: no_record
