# Grid Path Replay Studio

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: db3445b1-749d-592a-8071-59dc1cea7cee
类型: creation | 变体: specific | 能力: animation_data

来源: https://github.com/wass08/r3f-sims-online-part-4/tree/1539ce28d59de186e967767e690bb57d5fbb11dd

## 题面

Build a standalone browser Three.js app called “Grid Path Replay Studio” that replays three deterministic agents along authored grid paths. Use the clean Three.js starter and procedural geometry only; do not load models, textures, fonts, or network data. World units are meters, Y is up, and the floor is y = 0.

1. Grid and obstacles. The floor is a 10 m × 10 m rectangle at y = 0, divided into a 20 × 20 grid of 0.5 m cells. Grid cell (gx, gz) has center ((gx + 0.5) × 0.5, 0, (gz + 0.5) × 0.5). Draw thin grid lines at every 0.5 m. Add three box obstacles: “planter” occupies cells x = 4..5, z = 4..5, height 0.6 m, color #6b8e23; “bench” occupies x = 12..15, z = 8..8, height 0.45 m, color #8b5a2b; “crate” occupies x = 8..8, z = 12..13, height 0.5 m, color #b5651d.

2. Agents and paths. Each agent is a capsule or cylinder of radius 0.18 m and height 0.9 m, base at y = 0. Agent A (“A”, color #e07a5f) path: [[1,1],[1,3],[3,3],[3,6],[6,6]]. Agent B (“B”, color #3d85c6) path: [[18,2],[18,6],[16,6],[16,10],[14,10],[14,14],[12,14]]. Agent C (“C”, color #81b29a) path: [[2,18],[6,18],[6,16]]. At t = 0, agent A is at (0.75, 0, 0.75), agent B at (9.25, 0, 1.25), and agent C at (1.25, 0, 9.25).

3. Deterministic playback. Playback time t runs from 0 to 3.0 seconds. Agents move at 2 grid cells per second (1.0 m/s). For an agent with N path cells, duration is (N − 1) / 2 seconds. At time t, let s = min(t × 2, N − 1), i = floor(s), u = s − i. If i = N − 1, the agent is at the last cell center; otherwise its group position is the linear interpolation from cell center path[i] to path[i+1] by u. Group origin stays at y = 0; run-state bob may add at most 0.04 m to a child mesh. State is run before duration, idle at or after. At t = 1.0, agent A is at (1.75, 0, 1.75) in run state, agent B at (8.25, 0, 3.25) in run state, and agent C at (3.25, 0, 8.25) in idle state. At t = 2.5, agent A is at (3.25, 0, 3.25) in idle state, agent B at (7.25, 0, 7.25) in run state, and agent C at (3.25, 0, 8.25) in idle state.

4. Controls. Provide a play/pause button, a time slider from 0 to 3.0 with step 0.01, and a reset button. Reset sets t = 0, pauses playback, and clears selection.

5. Selection and camera. Clicking an agent selects it, draws its path as a yellow polyline at y = 0.02, and highlights the agent; clicking empty floor clears the selection. The camera starts at (12, 12, 12) looking at (5, 0, 5) with a 45° vertical field of view. OrbitControls must target (5, 0, 5), with minDistance 6 and maxDistance 30.

6. Test hooks. Expose window.set_time(seconds) and window.log_state(). window.set_time(seconds) clamps seconds to [0, 3.0], pauses playback, and updates the scene. window.log_state() returns a JSON object with time, playing, selected, and agents; each agent entry has id, position as [x, y, z] rounded to 3 decimals, state, and segment index.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "The floor is a 10 m × 10 m rectangle at y = 0, divided into a 20 × 20 grid of 0.5 m cells.",
    "action": "Inspect the rendered floor and grid geometry in the live scene.",
    "expected": "Floor mesh spans x and z from 0 to 10 m at y = 0; grid lines appear at 0.5 m intervals, giving 21 lines per axis.",
    "observation": "geometry",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "At t = 0, agent A is at (0.75, 0, 0.75), agent B at (9.25, 0, 1.25), and agent C at (1.25, 0, 9.25).",
    "action": "Load the app, call window.set_time(0), and read window.log_state().",
    "expected": "Agent group positions are A (0.75,0,0.75), B (9.25,0,1.25), and C (1.25,0,9.25); group origins are at y = 0.",
    "observation": "transforms",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "At t = 1.0, agent A is at (1.75, 0, 1.75) in run state, agent B at (8.25, 0, 3.25) in run state, and agent C at (3.25, 0, 8.25) in idle state.",
    "action": "Call window.set_time(1.0) and read window.log_state().",
    "expected": "A is at (1.75,0,1.75) with state run and segment 2; B is at (8.25,0,3.25) with state run and segment 2; C is at (3.25,0,8.25) with state idle and segment 2.",
    "observation": "animation",
    "tolerance": "±0.01 m",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "At t = 2.5, agent A is at (3.25, 0, 3.25) in idle state, agent B at (7.25, 0, 7.25) in run state, and agent C at (3.25, 0, 8.25) in idle state.",
    "action": "Call window.set_time(2.5) and read window.log_state().",
    "expected": "A is at (3.25,0,3.25) with state idle and segment 4; B is at (7.25,0,7.25) with state run and segment 5; C is at (3.25,0,8.25) with state idle and segment 2.",
    "observation": "animation",
    "tolerance": "±0.01 m",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Clicking an agent selects it, draws its path as a yellow polyline at y = 0.02, and highlights the agent; clicking empty floor clears the selection.",
    "action": "Click agent B in the rendered scene, inspect selection and path polyline, then click empty floor.",
    "expected": "B becomes selected, a yellow polyline at y = 0.02 follows B's path, B is highlighted; empty-floor click clears selected to null.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "window.set_time(seconds) clamps seconds to [0, 3.0], pauses playback, and updates the scene.",
    "action": "Call window.set_time(99), read window.log_state(), then call window.set_time(-1) and read again.",
    "expected": "Time clamps to 3.0 for 99 and to 0.0 for -1; playing is false after each call; scene updates to the clamped time.",
    "observation": "runtime",
    "tolerance": "±0.001 s",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "The camera starts at (12, 12, 12) looking at (5, 0, 5) with a 45° vertical field of view.",
    "action": "Inspect the initial camera and OrbitControls target in the live scene.",
    "expected": "Camera position is (12,12,12), target is (5,0,5), fov is 45°, minDistance is 6, and maxDistance is 30.",
    "observation": "camera",
    "tolerance": "±0.01 m and ±0.5°",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
