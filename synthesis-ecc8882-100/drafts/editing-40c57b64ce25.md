# Record, replay, and 3D auto-stir for the fluid demo

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 40c57b64-ce25-5200-aed6-683fd371e339
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/WoodNeck/Fast-Fluid-Dynamics-Simulation-on-the-GPU/tree/f73b2e457262b756792fce001524bb2237b21c9c

## 题面

I like this fluid toy, but I can never get the same swirl twice — every mouse wiggle comes out different. Could you add a record-and-replay feature? Press R to start recording my stirring and press R again to stop, press P to play the recording back on a loop, and press C to wipe it. When it plays back it should stir the fluid the same way every time, so each loop produces the same swirl — please use a fixed 1/60 second step for the replay instead of the real frame time. I'd also like an auto mode — press A to toggle it — where a little emitter orbits around in 3D above the canvas and stirs the fluid wherever it points. To make all this checkable, add a window.log_stat() that returns a JSON object with the current mode, the playback frame, the replay step, how many splats are recorded, the emitter's 3D position, the screen spot it maps to as normalized coordinates between 0 and 1, and the last splat position that was injected. Keep the existing GUI and mouse stirring working.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Press R to start recording my stirring and press R again to stop",
    "action": "Dispatch several synthetic mousemove events across the canvas, press R, move the pointer a few more times, press R again, then call window.log_stat().",
    "expected": "log_stat().mode is 'idle' after the second R press and log_stat().recorded is greater than 0, showing the stirring was captured.",
    "observation": "animation",
    "tolerance": "recorded > 0; mode compared as an exact string",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "press P to play the recording back on a loop",
    "action": "After recording at least a few splats, press P and sample window.log_stat() on several consecutive animation frames.",
    "expected": "log_stat().mode is 'playing', log_stat().frame advances between samples, and after reaching log_stat().recorded the frame restarts at a lower value so the replay loops.",
    "observation": "animation",
    "tolerance": "frame is a non-negative integer; loop detected when a later sample is smaller than an earlier one",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "use a fixed 1/60 second step for the replay instead of the real frame time",
    "action": "While playback is running, read log_stat().step from two samples taken at different real frame intervals.",
    "expected": "log_stat().step equals 1/60 (0.016666...) in both samples and does not change with real elapsed time.",
    "observation": "runtime",
    "tolerance": "abs(step - 1/60) <= 1e-6",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "a little emitter orbits around in 3D above the canvas",
    "action": "Press A to enable auto mode, then sample window.log_stat() on two frames separated by at least 200 ms.",
    "expected": "log_stat().mode is 'auto', emitter.position is a 3-element array that changes between samples, emitter.uv stays within [0,1] on both axes, and lastSplat matches emitter.uv.",
    "observation": "camera",
    "tolerance": "position change > 1e-3 on at least one axis; uv in [0,1] with 1e-6 slack; lastSplat vs uv within 1e-3",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Keep the existing GUI and mouse stirring working.",
    "action": "Load the page, inspect the dat.GUI panel, then move the pointer without recording and read window.log_stat().lastSplat before and after the move.",
    "expected": "The dat.GUI panel still exposes curlStrength, radius, densityDissipation, velocityDissipation, pressureDissipation and the color folder, and lastSplat updates after the pointer move.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
