# Deterministic orbiting probe with a scrubbable animation clock

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: c5183ae1-bc83-5289-9148-336646df7409
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/brunosimon/webgl-black-hole/tree/7dcca99dae1346472d77a76f7f4f12b0f68c6512

## 题面

I really like this black hole demo, but I want something I can actually reason about orbiting it. Could you add a small glowing probe that circles the black hole in the same flat plane as the disc, one full lap every 8 seconds at a steady radius? I'd also love a way to freeze and scrub the animation so I can check the motion is real: a `window.set_time(t)` that jumps the animation to t seconds and holds it there, and a `window.log_stat()` that prints the probe's current x, y, z and the current animation time. If I jump to the same time twice I should get the exact same numbers, and while time is held the probe should stay put. Please keep the existing black hole, disc, particles and distortion looking and behaving the way they do now.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "add a small glowing probe that circles the black hole",
    "action": "Inspect the live scene graph for a new mesh distinct from the existing disc, particle system, and starfield.",
    "expected": "A dedicated probe mesh exists in the scene, separate from the pre-existing black hole objects.",
    "observation": "geometry",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "in the same flat plane as the disc, one full lap every 8 seconds at a steady radius",
    "action": "Use window.set_time at several times and read window.log_stat to sample the probe's world position; check the vertical coordinate and the horizontal radius.",
    "expected": "The probe stays in the disc plane (y near 0) and its distance from the origin stays constant across samples.",
    "observation": "animation",
    "tolerance": "|y| <= 0.05 units; radius varies < 2% across samples",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "one full lap every 8 seconds",
    "action": "Call window.set_time(0) and window.set_time(8), reading window.log_stat at each, and compare the probe positions.",
    "expected": "After one 8-second lap the probe returns to the same position it had at t=0.",
    "observation": "animation",
    "tolerance": "positions match within 0.05 units",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "If I jump to the same time twice I should get the exact same numbers",
    "action": "Call window.set_time(3.5) and log_stat, then set_time(0), then set_time(3.5) again and log_stat; compare the two readings.",
    "expected": "Both readings at t=3.5 are identical, showing the animation is a pure function of time.",
    "observation": "animation",
    "tolerance": "exact equality (difference 0)",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Please keep the existing black hole, disc, particles and distortion looking and behaving the way they do now.",
    "action": "Load the page and confirm no runtime errors, and that the existing disc, particle system, and starfield objects remain in the scene and keep animating.",
    "expected": "No console errors; pre-existing scene objects are still present and their time-driven uniforms keep advancing.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
