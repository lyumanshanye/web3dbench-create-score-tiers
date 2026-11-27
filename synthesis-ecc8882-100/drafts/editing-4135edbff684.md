# Add a deterministic sky time-lapse play/pause to the star map demo

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 4135edbf-f684-5bad-b11a-5155c1cfc006
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/mathiasbno/three-starmap/tree/abc802c139ffb3cb017c3a04c78bb73075ea1d5f

## 题面

Hey — I've been playing with the star map demo and I'd really like to just sit back and watch the sky drift through a whole night instead of dragging the hour slider by hand. Could you add a little play/pause control (a button in the lil-gui panel is fine) that, when playing, slowly advances the time-of-day hour on its own — say about one hour of sky time per real second — and keeps the star sphere turning to match, using the same lat/lng + hour rotation the demo already does. When I hit pause it should just freeze wherever it is, and if the hour runs past 24 it should wrap back around to 0 and keep going. Please don't break the existing hour slider, orbit controls, or constellations. Also add a small `window.logSkyState()` that returns the current hour and the star sphere's rotation.y so I can sanity-check it.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "slowly advances the time-of-day hour on its own",
    "action": "Start playback via the new play control, wait ~1.5 s of real time, and sample stars.rotation.y before and after.",
    "expected": "stars.rotation.y changes by a nonzero amount consistent with the hour advancing (roughly 0.26 rad per second at one hour per second).",
    "observation": "animation",
    "tolerance": "rotation.y changes by at least 0.05 rad over 1.5 s of playback",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "using the same lat/lng + hour rotation the demo already does",
    "action": "Pause playback, read window.logSkyState(), and compare its rotationY to degToRad(lng + 360*(hour/24 - 0.5)) using the current lng and hour.",
    "expected": "The reported rotationY equals the demo's existing rotation formula for the current hour and longitude.",
    "observation": "transforms",
    "tolerance": "±0.02 rad",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "When I hit pause it should just freeze wherever it is",
    "action": "Pause playback, record hour and rotationY from window.logSkyState(), wait ~1 s, and re-read.",
    "expected": "Both the hour and rotationY remain unchanged while paused.",
    "observation": "animation",
    "tolerance": "hour exactly equal; rotationY within 1e-6",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "if the hour runs past 24 it should wrap back around to 0 and keep going",
    "action": "Set the hour near 23.9, start playback, and sample window.logSkyState() after it passes 24.",
    "expected": "The hour wraps to a small value in [0, 24) and rotation continues advancing rather than stopping or exceeding 24.",
    "observation": "animation",
    "tolerance": "hour stays within [0, 24)",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "add a little play/pause control (a button in the lil-gui panel is fine)",
    "action": "Inspect the lil-gui panel for a control that toggles playback, and confirm toggling it switches between advancing and frozen hour via window.logSkyState().",
    "expected": "A visible play/pause control exists and toggling it changes playback state as observed through the hour value.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
