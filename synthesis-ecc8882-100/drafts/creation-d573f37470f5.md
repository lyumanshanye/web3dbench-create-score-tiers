# Rally Replay

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: d573f374-70f5-5687-be61-02f4b3b861e6
类型: creation | 变体: casual | 能力: animation_data

来源: https://github.com/ZentiNext/GameProject/tree/b287c1bb253b60a1a55a7a9a02407273bbbb1486

## 题面

Build me a small Three.js “Rally Replay” scene: a dark arena with a paddle at the bottom, a ball, and three bricks in a row. Use meters and Y-up. I want the ball to follow a tiny local waypoint list instead of live physics. Start paused with a one-meter square loop in the XZ plane at y = 0.5, beginning at (-0.5, 0.5, 0.5) and going +X, -Z, -X, +Z, then repeat; the loop is 4 s long. Keep `time` in seconds in [0, 4), wrapping at 4 s. Put the paddle at (0, 0.25, 0.5). Make the three 0.3 × 0.3 × 0.2 bricks centered at x = -0.5, 0, 0.5, y = 0.5, z = -0.5. Add Play/Pause and Step buttons; Step pauses and advances exactly 0.1 s. Count a hit when the ball’s center enters a brick’s box, count each brick at most once per loop, and reset the count when the loop wraps. Show the hit count. Expose `window.getRallyState()` returning `{time, ball:[x,y,z], hits, playing}`. No external assets or network calls.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "three 0.3 × 0.3 × 0.2 bricks centered at x = -0.5, 0, 0.5, y = 0.5, z = -0.5.",
    "action": "Load the page, wait for the scene to initialize, and inspect the brick meshes in the live scene.",
    "expected": "Exactly three brick meshes exist; each has dimensions 0.3 × 0.3 × 0.2 m and centers at (-0.5,0.5,-0.5), (0,0.5,-0.5), and (0.5,0.5,-0.5).",
    "observation": "geometry",
    "tolerance": "±0.01 m for dimensions and centers",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Step pauses and advances exactly 0.1 s",
    "action": "From the initial paused state, press Step once and read `window.getRallyState()`.",
    "expected": "`time` is 0.1 s, `playing` is false, and `ball` is at (-0.4, 0.5, 0.5).",
    "observation": "animation",
    "tolerance": "time ±0.001 s; position ±0.01 m",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Count a hit when the ball’s center enters a brick’s box, count each brick at most once per loop, and reset the count when the loop wraps.",
    "action": "Step repeatedly to t = 2.0, 2.5, 3.0, and 4.0 s and read `hits` after each step.",
    "expected": "`hits` is 1 at 2.0 s, 2 at 2.5 s, 3 at 3.0 s, and 0 at 4.0 s after the loop wraps.",
    "observation": "animation",
    "tolerance": "exact integer hit counts; time ±0.001 s",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Expose `window.getRallyState()` returning `{time, ball:[x,y,z], hits, playing}`.",
    "action": "Call `window.getRallyState()` after load and after a few Step presses.",
    "expected": "The function exists and returns an object with numeric `time`, a three-number `ball` array, integer `hits`, and boolean `playing`; values match the visible replay state.",
    "observation": "runtime",
    "tolerance": "exact keys and types; numeric values ±0.01",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
