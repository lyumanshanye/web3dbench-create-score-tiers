# TF Frame Replay

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: f47535ce-8e80-5c31-8779-5a113c1c1364
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/rapyuta-robotics/amphion/tree/28c213a4471472a027b64ebe1280f367d3f9d647

## 题面

I'd like a small Three.js “TF Replay” page for checking a recorded robot frame tree. Use a clean local starter, procedural geometry only, and no network assets. Z is up and one unit is one meter.

Show four frame groups named `frame-base_link`, `frame-arm_base`, `frame-arm_tip`, and `frame-tool`, each with a small RGB axis triad. `base_link` is fixed at the origin. `arm_base` is a child of `base_link` at local (0, 0, 0.5) and yaws about Z from 0° at t=1.0s to 90° at t=2.0s (linear in degrees). `arm_tip` is a child of `arm_base` at local (0.4, 0, 0.6). `tool` is a child of `arm_tip` at local (0, 0, 0.3), with a small box named `payload` attached there. Keep all other rotations identity.

Add a 0–2 second timeline with a scrub slider, a play/pause button, and a reset button. Playback runs at 1x and stops at 2.0s (no looping). Scrubbing updates the scene immediately. Clicking a frame's triad selects that frame and highlights it; clicking empty space clears the selection. Reset returns to t=0, stops playback, and clears selection.

For checking, expose `window.getReplayState()` returning `{time, playing, selectedFrame}` and `window.setReplayTime(seconds)` to jump the timeline (clamped to 0–2s). Also make the camera orbitable so I can look at the tree from different angles.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Show four frame groups named `frame-base_link`, `frame-arm_base`, `frame-arm_tip`, and `frame-tool`, each with a small RGB axis triad.",
    "action": "Inspect the scene graph after load; verify the four named groups exist, each contains an axis triad, and `frame-tool` contains `payload`.",
    "expected": "All four groups are present with the stated names; `frame-arm_base` is a child of `frame-base_link`, `frame-arm_tip` is a child of `frame-arm_base`, `frame-tool` is a child of `frame-arm_tip`, and `payload` is a child of `frame-tool`.",
    "observation": "transforms",
    "tolerance": "exact names; hierarchy exact",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "`arm_base` is a child of `base_link` at local (0, 0, 0.5) and yaws about Z from 0° at t=1.0s to 90° at t=2.0s (linear in degrees).",
    "action": "Call `window.setReplayTime(2.0)` and read the world position of `frame-tool` (or `payload`).",
    "expected": "`frame-tool` world position is (0, 0.4, 1.4) within 0.01 m, derived from the 90° yaw and the stated local offsets.",
    "observation": "transforms",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "`tool` is a child of `arm_tip` at local (0, 0, 0.3), with a small box named `payload` attached there.",
    "action": "Call `window.setReplayTime(1.5)` and read the world position of `payload`.",
    "expected": "`payload` world position is approximately (0.2828, 0.2828, 1.4) within 0.01 m, using 45° yaw at t=1.5s.",
    "observation": "transforms",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking a frame's triad selects that frame and highlights it; clicking empty space clears the selection.",
    "action": "Click the `frame-arm_tip` triad, then click empty space; read `window.getReplayState().selectedFrame` after each click.",
    "expected": "After the first click `selectedFrame` is `frame-arm_tip` and that group is visibly highlighted; after the second click `selectedFrame` is null and no frame is highlighted.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Reset returns to t=0, stops playback, and clears selection.",
    "action": "Start playback, advance past t=0, select a frame, then press Reset; read `window.getReplayState()`.",
    "expected": "`time` is 0, `playing` is false, and `selectedFrame` is null.",
    "observation": "ui_state",
    "tolerance": "exact",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
