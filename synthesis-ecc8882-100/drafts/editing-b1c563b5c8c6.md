# Deterministic path-following animation with an offline fixture and debug API

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: b1c563b5-c8c6-5148-b478-f1c045689738
类型: editing | 变体: technical | 能力: animation_data

来源: https://github.com/wass08/r3f-sims-online-part-4/tree/1539ce28d59de186e967767e690bb57d5fbb11dd

## 题面

Goal: make character path-following in the React Three Fiber client deterministic and inspectable, and let the scene run without the Socket.IO server.

Context: `client/src/components/Experience.jsx` renders one `<AnimatedWoman>` per entry in `charactersAtom`, passing `path={character.path}` and `position={gridToVector3(character.position)}`. `mapAtom` is `null` until the server's `hello` event arrives, and `Experience` calls `useState(map.items)`, so the client currently cannot render without a server.

Requirements:

1. Offline fixture. If no `hello` event has been received within 1.5 s of mount, seed `mapAtom` with `{ size: [10, 10], gridDivision: 2, items: [] }` and `charactersAtom` with exactly one character `{ id: "local", position: [2, 2], path: [] }`. The floor plane and that character must render. If `hello` arrives later, server data wins and the fixture character is removed.

2. Deterministic path following. A character with a non-empty `path` moves toward `path[pathIndex]` at a constant 2.0 grid cells per second. `pathIndex` starts at 0. When the character is within 1e-6 of `path[pathIndex]`, `pathIndex` increments and any leftover distance is applied to the next segment within the same step, so the character never overshoots a waypoint. When `pathIndex === path.length`, the character stops exactly on the last waypoint and `pathIndex` stays at `path.length`.

3. Frame-rate independence. Per-frame advancement must use the frame delta (speed * delta), not a fixed per-frame constant, so the distance travelled over a given wall-clock interval is the same at 30 fps and 144 fps.

4. Heading. While moving, the character's rotation about world Y is `Math.atan2(dgx, dgy)` radians, where `(dgx, dgy)` is the normalized grid-space direction to the current target waypoint (grid +x maps to world +x, grid +y maps to world +z). When idle, the yaw keeps its last value.

5. Animation clip. The active clip is `Run` while the character is moving and `Idle` when `pathIndex === path.length`.

6. Debug API. Expose these on `window`:
   - `setCharacterPath(id, path)`: replace that character's path with an array of `[gx, gy]` grid waypoints and reset `pathIndex` to 0.
   - `setAutoAdvance(enabled)`: when `false`, the render loop stops advancing characters; default `true`.
   - `advanceSimulation(seconds)`: advance every character by `seconds` of simulated time using fixed 1/60 s sub-steps (clamping the final sub-step so the total advanced time equals `seconds`), regardless of `setAutoAdvance`, and return `logCharacterState()`.
   - `logCharacterState()`: return an array of `{ id, gridPosition: [gx, gy], pathIndex, pathLength, yaw, clip }` for every character, where `gridPosition` is the current continuous grid position.

7. Preserve the existing build-mode editor, drop validation, and socket event handling.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "moves toward `path[pathIndex]` at a constant 2.0 grid cells per second",
    "action": "Load the client with no Socket.IO server, wait for the offline fixture, call `window.setAutoAdvance(false)`, then `window.setCharacterPath(\"local\", [[2,2],[12,2]])`, then `window.advanceSimulation(1.0)` and read the returned array.",
    "expected": "One entry with id \"local\", `gridPosition` approximately [4.0, 2.0], `pathIndex` equal to 1, `pathLength` equal to 2, and `clip` equal to \"Run\".",
    "observation": "serialization",
    "tolerance": "gridPosition within +/-0.05 grid cells on each axis; pathIndex and pathLength exact",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "When `pathIndex === path.length`, the character stops exactly on the last waypoint",
    "action": "From a fresh page load with no server, call `window.setAutoAdvance(false)`, `window.setCharacterPath(\"local\", [[2,2],[12,2]])`, then `window.advanceSimulation(5.5)` and read the returned array.",
    "expected": "`gridPosition` approximately [12.0, 2.0] (clamped at the final waypoint, no overshoot), `pathIndex` equal to 2, `pathLength` equal to 2, and `clip` equal to \"Idle\".",
    "observation": "animation",
    "tolerance": "gridPosition within +/-0.05 grid cells; pathIndex and clip exact",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "the character's rotation about world Y is `Math.atan2(dgx, dgy)` radians",
    "action": "With the offline fixture active, call `window.setAutoAdvance(false)`, `window.setCharacterPath(\"local\", [[2,2],[12,2]])`, `window.advanceSimulation(0.5)`, then read `yaw` from `window.logCharacterState()` and also read the live scene object named `character-local` to compare its world Y rotation.",
    "expected": "`yaw` is approximately 1.5708 rad (pi/2) for travel along grid +x, and the live object's rotation.y matches the reported `yaw`.",
    "observation": "transforms",
    "tolerance": "yaw within +/-0.01 rad; live rotation.y within +/-0.01 rad of the reported yaw",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "If no `hello` event has been received within 1.5 s of mount",
    "action": "Load the client with the Socket.IO server stopped and wait 2.5 s, then inspect the rendered scene and call `window.logCharacterState()`.",
    "expected": "A 20x20 floor plane is rendered, exactly one character object named `character-local` exists, and `logCharacterState()` returns a single entry with id \"local\" and `gridPosition` approximately [2.0, 2.0].",
    "observation": "geometry",
    "tolerance": "gridPosition within +/-0.05 grid cells; entry count exact",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "return an array of `{ id, gridPosition: [gx, gy], pathIndex, pathLength, yaw, clip }` for every character",
    "action": "Call `window.logCharacterState()` with the offline fixture active and inspect the shape of the returned value.",
    "expected": "The return value is an array; each element has exactly the keys `id`, `gridPosition`, `pathIndex`, `pathLength`, `yaw`, `clip`; `gridPosition` is a two-element numeric array; `pathIndex` and `pathLength` are numbers; `clip` is a string.",
    "observation": "serialization",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Per-frame advancement must use the frame delta (speed * delta)",
    "action": "With the offline fixture active and `setAutoAdvance` left at its default, call `window.setCharacterPath(\"local\", [[2,2],[12,2]])`, wait 1000 ms of wall-clock time in a visible tab, then read `gridPosition` from `window.logCharacterState()`.",
    "expected": "The character has advanced roughly 2.0 grid cells along +x, i.e. `gridPosition[0]` is near 4.0, showing that advancement scales with elapsed time rather than with a fixed per-frame constant.",
    "observation": "runtime",
    "tolerance": "+/-0.5 grid cells on the x axis",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: no_record
