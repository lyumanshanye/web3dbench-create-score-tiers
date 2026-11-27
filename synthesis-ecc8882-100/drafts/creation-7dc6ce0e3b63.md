# Orbit Cadence Studio

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 7dc6ce0e-3b63-5852-9675-13c2e97f159a
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/dumitrux/solar-system-threejs/tree/9663e5e409c85017f851f773554566c196459e06

## 题面

Build a standalone browser Three.js app called “Orbit Cadence Studio” that plays a deterministic orbital animation and reports conjunctions. Use a clean starter with local Three.js and OrbitControls; do not fetch textures, models, or other network assets. Use a Y-up world and scene units (su).

1. Scene: The star “helios” is a sphere of radius 5 at the origin. Three planets orbit in the XZ plane at y=0: “ember” radius 18, period 12 s, size 2.0; “quartz” radius 30, period 20 s, size 2.6; “nimbus” radius 44, period 30 s, size 3.2. All phases are 0°. A moon “pebble” is a child of quartz: local radius 6, period 4 s, phase 0°, size 0.8. Draw each orbit as a thin ring in the XZ plane and each body as a sphere; use a perspective camera at (0,45,70) looking at the origin with OrbitControls.

2. Motion: For a body with orbital radius R, period T, and phase φ, its angle is θ(t)=2πt/T+φ and its position is (R cos θ, 0, −R sin θ). The moon adds its local offset to quartz’s position. Use t in seconds, initial t=0, timeline [0,60] s, slider step 0.1 s, playback speed 1.0, and reset to t=0.

3. UI: Provide play/pause, a time slider, a time readout, and an event list.

4. Conjunctions: A conjunction is a pair of planets whose absolute angular separation, wrapped to [0,180]°, is ≤5°; include both endpoints. List all conjunctions in [0,60] s sorted by time, then by pair ID in alphabetical order.

5. State API: Expose window.goto_time(t) to clamp t to [0,60], set the scene and UI, and return the applied time; expose window.log_stat() to return {time, playing, bodies:[{id,position:[x,y,z]}], events:[{pair:[idA,idB],time}]} with positions rounded to 3 decimals. The app must remain deterministic and usable without network access.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "For a body with orbital radius R, period T, and phase φ, its angle is θ(t)=2πt/T+φ and its position is (R cos θ, 0, −R sin θ).",
    "action": "Call window.goto_time(30) and read window.log_stat().",
    "expected": "ember position is [-18,0,0], quartz is [-30,0,0], nimbus is [44,0,0], and pebble is [-36,0,0] within 0.001 su.",
    "observation": "transforms",
    "tolerance": "±0.001 su",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "A conjunction is a pair of planets whose absolute angular separation, wrapped to [0,180]°, is ≤5°; include both endpoints.",
    "action": "Call window.goto_time(20) and inspect window.log_stat().events.",
    "expected": "The event list contains exactly one event at time 20 for pair [\"ember\",\"nimbus\"] and no other event at 20.",
    "observation": "animation",
    "tolerance": "exact pair IDs and time ±0.001 s",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "List all conjunctions in [0,60] s sorted by time, then by pair ID in alphabetical order.",
    "action": "Read window.log_stat().events at any time.",
    "expected": "There are 9 events in this order: 0 ember-nimbus, 0 ember-quartz, 0 nimbus-quartz, 20 ember-nimbus, 30 ember-quartz, 40 ember-nimbus, 60 ember-nimbus, 60 ember-quartz, 60 nimbus-quartz.",
    "observation": "animation",
    "tolerance": "exact count and order; times ±0.001 s",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "use a perspective camera at (0,45,70) looking at the origin with OrbitControls.",
    "action": "Inspect the live scene camera and controls.",
    "expected": "A PerspectiveCamera is at (0,45,70) with target (0,0,0) and OrbitControls attached; orbit drag changes camera position without changing body positions.",
    "observation": "camera",
    "tolerance": "position ±0.01 su; target ±0.01 su",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Provide play/pause, a time slider, a time readout, and an event list.",
    "action": "Set the time slider to 12.5 and click play/pause.",
    "expected": "The time readout shows 12.5 s, the slider value is 12.5, and play/pause toggles the playing flag in window.log_stat() without resetting time.",
    "observation": "ui_state",
    "tolerance": "readout ±0.1 s; playing boolean exact",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Expose window.goto_time(t) to clamp t to [0,60], set the scene and UI, and return the applied time",
    "action": "Call window.goto_time(-5) and window.goto_time(75).",
    "expected": "Returns 0 and 60 respectively; log_stat().time matches; no body positions become NaN.",
    "observation": "runtime",
    "tolerance": "exact clamped values; positions finite",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: pending / 未修订成功
