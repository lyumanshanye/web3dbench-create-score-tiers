# Deterministic dolly-zoom playground with picking and scripted playback

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 5efbf0b5-cc95-5da1-a23e-526864f7548e
类型: editing | 变体: technical | 能力: cameras_picking

来源: https://github.com/rock-biter/vertigo-effect-01/tree/05ed4388e9cdd8b03ec2cd2db1714813dd73e900

## 题面

This project is a small Three.js + Vite demo (`main.js`) that renders a 6×6 grid of boxes and applies a dolly zoom to the camera from a `lil-gui` slider. Extend it in place: keep the existing scene, renderer, resize handling and the constant-ratio dolly-zoom math, and add the following.

1. **Deterministic city block.** Replace the `Math.random()` heights with a deterministic rule so the scene is reproducible. For grid indices `i` (x) and `j` (z) in `0..5`, set `height = 1 + ((i * 7 + j * 13) % 17) / 4` (range 1.0–5.0). Keep the existing placement: `x = 2*i - 5`, `y = -2.5 + height/2`, `z = 2*j - 5`, with a 1×1 footprint. Name each mesh `box-<i>-<j>` and give each mesh its own cloned `MeshPhysicalMaterial` (base color `0x7744cb`, emissive `0x000000`).

2. **Progress API.** Keep the dolly-zoom rule: with `RATIO = |(9,9,9)| * tan(45°)`, for progress `p` set `fov = lerp(90, 0.5, p)` and `distance = RATIO / tan(fov/2 in radians)`, then place the camera at `normalize(9,9,9) * distance` and call `updateProjectionMatrix()`. Expose `window.setProgress(p)` which clamps `p` to `[0,1]`, applies the rule immediately, cancels any running playback, and syncs the GUI slider (`config.progress`). The existing `lil-gui` `progress` control must stay and drive the same update path.

3. **State logging.** Expose `window.log_stat()` returning a plain object `{ progress, fov, distance, ratio }` where `distance = camera.position.length()` and `ratio = distance * tan(degToRad(fov/2))`. Return unrounded numbers.

4. **Click picking.** On `pointerdown`, raycast from the pointer against the 36 boxes. If a box is hit it becomes the selection: its material emissive becomes `0xffaa00` and every other box's emissive returns to `0x000000`. Clicking empty space clears the selection. Expose `window.getSelected()` returning `{ i, j }` for the selected box, or `null`.

5. **Scripted playback.** Expose `window.playDollyZoom(durationMs)` that animates progress linearly from 0 to 1 over `durationMs` using elapsed time in the render loop, updating the camera and the GUI slider each frame, and stops exactly at progress 1. Calling `setProgress` during playback cancels it.

Keep the app runnable with `npm run dev`; do not add dependencies.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "height = 1 + ((i * 7 + j * 13) % 17) / 4",
    "action": "Load the page, then read the 36 meshes named `box-<i>-<j>` and inspect each geometry's height parameter and world position.",
    "expected": "`box-0-0` height 1.0 at (-5, -2.0, -5); `box-1-0` height 2.75 at (-3, -1.125, -5); `box-0-1` height 4.25 at (-5, -0.375, -3); `box-2-2` height 2.5 at (-1, -1.25, -1). All 36 boxes present.",
    "observation": "geometry",
    "tolerance": "±0.001 on height and each position component",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Expose `window.setProgress(p)` which clamps `p` to `[0,1]`",
    "action": "Call `window.setProgress(0)` and read camera fov and position length; then call `window.setProgress(1)` and read them again; then call `window.setProgress(2)` and `window.setProgress(-1)` and re-read.",
    "expected": "At p=0: fov 90, distance 15.5885, position (9,9,9). At p=1: fov 0.5, distance ≈ 3572.59. Out-of-range inputs clamp to the p=1 and p=0 states respectively.",
    "observation": "camera",
    "tolerance": "fov ±0.001; distance ±0.01 at p=0 and ±0.5 at p=1",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "ratio = distance * tan(degToRad(fov/2))",
    "action": "Call `window.setProgress` with 0.25, 0.5 and 0.75 and read `window.log_stat()` after each call.",
    "expected": "`log_stat()` returns an object with keys progress, fov, distance, ratio; `ratio` equals 15.5885 at every progress value, confirming the constant screen-space radius is preserved.",
    "observation": "camera",
    "tolerance": "ratio ±0.01",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "its material emissive becomes `0xffaa00`",
    "action": "Project the world center of `box-2-2` (at (-1,-1.25,-1)) to screen pixels with the current camera, dispatch a `pointerdown` at that pixel, then read `window.getSelected()` and the emissive hex of every box material.",
    "expected": "`getSelected()` returns `{ i: 2, j: 2 }`; `box-2-2` material emissive is 0xffaa00 and all other boxes have emissive 0x000000. A subsequent pointerdown on empty canvas returns `null` and resets all emissives to 0x000000.",
    "observation": "picking",
    "tolerance": "exact index match; exact emissive hex values",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "animates progress linearly from 0 to 1 over `durationMs`",
    "action": "Call `window.playDollyZoom(1000)`, sample `window.log_stat().progress` at ~500 ms and again at ~1200 ms after the call.",
    "expected": "Progress is about 0.5 at the midpoint sample and exactly 1 at the later sample, with fov 0.5 and distance ≈ 3572.59 once playback finishes.",
    "observation": "animation",
    "tolerance": "mid-run progress ±0.15; final progress exactly 1; final fov ±0.001",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "syncs the GUI slider (`config.progress`)",
    "action": "Call `window.setProgress(0.4)` and read the lil-gui `progress` controller value together with `window.log_stat()`.",
    "expected": "The GUI slider value reads 0.4 and `log_stat()` returns progress 0.4, fov 54.2, distance ≈ 30.46, ratio 15.5885.",
    "observation": "ui_state",
    "tolerance": "progress ±0.001; fov ±0.01; distance ±0.05; ratio ±0.01",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
