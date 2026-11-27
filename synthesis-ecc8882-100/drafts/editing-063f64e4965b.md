# Pause, speed, and simulated-day controls for the solar system animation

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 063f64e4-965b-562f-922c-a04ccc25a042
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/dumitrux/solar-system-threejs/tree/9663e5e409c85017f851f773554566c196459e06

## 题面

I'd like to add a little time control to the solar system demo. Please put a small control bar on the page with a Pause/Resume button and a speed picker offering 0.5x, 1x, and 2x. When I pause, every planet's orbit and spin should freeze; when I resume, they should continue from exactly where they stopped, without jumping. The speed picker should scale the simulation clock, so 2x makes the orbits and spins advance twice as fast and 0.5x makes them half as fast. Also show a small "Day" readout that starts at 0.0 when I click GO AHEAD and uses 1 real second at 1x = 10 simulated days, displayed to one decimal place; pausing should stop the day count and changing speed should scale it. Please keep the existing double-click planet info modal and camera controls working. If you can, expose window.getSimulationState() returning { paused, speed, days } so I can check the state.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "When I pause, every planet's orbit and spin should freeze",
    "action": "Click Pause, record a planet orbit group's rotation.y and its child mesh rotation.y, wait 1s, then read both values again.",
    "expected": "Both the orbit-group rotation and the planet-mesh rotation are unchanged within 0.001 rad while paused.",
    "observation": "animation",
    "tolerance": "0.001 rad",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "when I resume, they should continue from exactly where they stopped, without jumping",
    "action": "Pause, record a planet orbit group's rotation.y, wait 1s, click Resume, and immediately read rotation.y again.",
    "expected": "The rotation at resume is within 0.01 rad of the paused value, with no visible phase jump.",
    "observation": "animation",
    "tolerance": "0.01 rad",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "The speed picker should scale the simulation clock, so 2x makes the orbits and spins advance twice as fast and 0.5x makes them half as fast.",
    "action": "At 1x, measure the change in a planet orbit group's rotation.y over 1s; repeat at 2x and 0.5x.",
    "expected": "The 2x delta is about 2 times the 1x delta, and the 0.5x delta is about 0.5 times the 1x delta.",
    "observation": "animation",
    "tolerance": "±10%",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "starts at 0.0 when I click GO AHEAD and uses 1 real second at 1x = 10 simulated days",
    "action": "Click GO AHEAD, read the Day HUD, wait 2s at 1x, and read the Day HUD again.",
    "expected": "The initial Day value is 0.0, and after 2s at 1x it is about 20.0 simulated days.",
    "observation": "ui_state",
    "tolerance": "±0.5 days",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Please keep the existing double-click planet info modal and camera controls working.",
    "action": "Double-click a planet and verify the modal opens with a non-empty name; then drag the canvas and verify the camera orbit responds.",
    "expected": "The planet info modal opens with a non-empty name, and the existing camera orbit controls still respond to drag.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
