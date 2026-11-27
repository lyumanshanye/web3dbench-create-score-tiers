# Gantry G-code Playback Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 6ed39b51-04cb-5990-bf09-facf0580d022
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/tmpvar/gcode-simulator/tree/bc053d5a7b9e9c4ffb8d86904d47fcd3a09111e4

## 题面

Build a self-contained Three.js browser app called “Gantry G-code Playback Bench” that simulates a small 3-axis CNC machine from a text G-code program. Use the provided clean starter (one HTML page plus an ES module entry; Three.js is already available locally). Do not fetch models, textures, fonts, or any network resource at runtime.

Scene and rig: use millimeters and a Y-up world. Map G-code X to world X, G-code Y to world Z, and G-code Z to world Y (vertical). The work area is X 0..200, Z 0..200, Y 0..80. Build a base plate at Y=0, a gantry beam spanning X, a spindle carriage that slides along the beam, and a tool tip whose world position is exactly (gx, gz, gy) for G-code position (gx, gy, gz). The tool tip must visibly follow the interpolated position during playback.

G-code subset: support G0/G1 linear moves with X/Y/Z/F words, G90 absolute mode, G91 relative mode, G4 P dwell, and M3/M4/M5 as no-ops. Ignore blank lines and text after `;`. Default mode is G90 absolute. G0 uses a rapid rate of 3000 mm/min; G1 uses the most recent F value, defaulting to 600 mm/min. Any unsupported command or malformed numeric word must set `error` to a non-empty string, stop playback, and leave the tool at its last valid position.

Playback: advance a virtual clock by `dt = min(rafDelta, 0.05) * speed`, where `speed` is a slider from 1 to 10 and defaults to 4. A move's virtual duration is `distance / (feedRate / 60)` seconds. Interpolate linearly from start to end. When a move completes, if its end G-code Z is <= `cutZ` (default 5 mm), add one blue line segment from the move's start to its end in a cut-trail group and increment `cutCount`. G4 waits P seconds of virtual time. When the queue empties, set `playing` to false.

Controls: Play/Pause, Step, Reset, and the speed slider. Step pauses playback and advances exactly one fixed 1/60 s virtual tick. Reset sets G-code position to (0,0,0), `lineIndex` to 0, `cutCount` to 0, clears the cut trail, sets `playing` to false, and clears `error`.

State: expose `window.simState()` returning `{x, y, z, lineIndex, cutCount, playing, error}`. Coordinates are G-code millimeters rounded to 3 decimals. `lineIndex` is the number of non-empty, non-comment G-code lines that have completed. Initial state is position (0,0,0), lineIndex 0, cutCount 0, playing false, error null. Use this fixture for validation:
G90
G0 X0 Y0 Z10 F3000
G1 X50 Y0 Z2 F600
G1 X50 Y50 Z2 F600
G0 X0 Y0 Z10

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Initial state is position (0,0,0), lineIndex 0, cutCount 0, playing false, error null.",
    "action": "Load the page without entering G-code and call window.simState().",
    "expected": "Returns x=0, y=0, z=0, lineIndex=0, cutCount=0, playing=false, error=null; the cut-trail group has zero segments.",
    "observation": "runtime",
    "tolerance": "exact for integers and booleans; coordinates within 0.001",
    "critical": false
  },
  {
    "id": "T02",
    "requirement_quote": "G1 X50 Y50 Z2 F600",
    "action": "Load the validation fixture, press Play, wait until playing becomes false, then call window.simState().",
    "expected": "x=0, y=0, z=10, lineIndex=5, cutCount=2, playing=false, error=null.",
    "observation": "transforms",
    "tolerance": "coordinates within 0.01 mm; integer and boolean fields exact",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "if its end G-code Z is <= `cutZ` (default 5 mm), add one blue line segment from the move's start to its end in a cut-trail group and increment `cutCount`.",
    "action": "After the validation fixture completes, inspect the cut-trail group's line segments and call window.simState().",
    "expected": "Exactly 2 blue segments: (0,0,10)->(50,0,2) and (50,0,2)->(50,50,2) in G-code coordinates; cutCount=2.",
    "observation": "geometry",
    "tolerance": "endpoints within 0.01 mm; segment count exact",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "G91 relative mode",
    "action": "Load `G90\nG0 X10 Y10 Z10\nG91\nG1 X5 Y0 Z-8 F600`, play to completion, and call window.simState().",
    "expected": "x=15, y=10, z=2, lineIndex=4, cutCount=1, playing=false.",
    "observation": "transforms",
    "tolerance": "coordinates within 0.01 mm; integer and boolean fields exact",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Any unsupported command or malformed numeric word must set `error` to a non-empty string, stop playback, and leave the tool at its last valid position.",
    "action": "Load `G90\nG1 X10 Y10 Z0 F600\nG2 X20 Y20`, play, and call window.simState().",
    "expected": "error is a non-empty string, playing=false, and position remains x=10, y=10, z=0; no cut segment is added for the G2 line.",
    "observation": "runtime",
    "tolerance": "position within 0.01 mm; error non-empty",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Reset sets G-code position to (0,0,0), `lineIndex` to 0, `cutCount` to 0, clears the cut trail, sets `playing` to false, and clears `error`.",
    "action": "After the validation fixture completes, press Reset, call window.simState(), and inspect the cut-trail group.",
    "expected": "x=0, y=0, z=0, lineIndex=0, cutCount=0, playing=false, error=null; cut-trail group has 0 segments.",
    "observation": "geometry",
    "tolerance": "exact for integers and booleans; coordinates within 0.001",
    "critical": false
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
