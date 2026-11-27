# Wellbore Depth Playback Console

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 0863d3fb-236c-5189-92ee-714689f9314d
类型: creation | 变体: specific | 能力: animation_data

来源: https://github.com/equinor/videx-3d/tree/f85a6251367b5b953d01210fa9d530864ab1d548

## 题面

Build a standalone Three.js browser app called “Wellbore Depth Playback Console” for replaying a bundled wellbore trajectory. Use the clean starter (an HTML page plus an ES module entry; three is available locally). Do not fetch models, textures, fonts, or other network assets. Use meters and a Y-up, right-handed scene: +X east, +Y up, +Z south. Depth is positive down, so a station at TVD 1500 m has y = -1500.

1. Trajectory fixture. Use exactly these nine survey stations, where md is measured depth in meters and x/y/z are scene coordinates in meters:
[
  {"md":1000,"x":0,"y":-1000,"z":0},
  {"md":1100,"x":20,"y":-1090,"z":10},
  {"md":1200,"x":45,"y":-1175,"z":25},
  {"md":1300,"x":75,"y":-1255,"z":45},
  {"md":1400,"x":110,"y":-1330,"z":70},
  {"md":1500,"x":150,"y":-1400,"z":100},
  {"md":1600,"x":195,"y":-1465,"z":135},
  {"md":1700,"x":245,"y":-1525,"z":175},
  {"md":1800,"x":300,"y":-1580,"z":220}
]
Create a visible polyline or tube named "wellbore-trajectory" through all nine station positions in order. The line/tube must be a real 3D object in the scene, not a DOM overlay. Use a distinct color (for example #d97706) and a tube radius of 4 m if using a tube.

2. Tool marker. Create a sphere named "tool-marker" with radius 8 m. Its position at a measured depth md is the linear interpolation between the two bracketing stations by md:
t = (md - md0) / (md1 - md0)
position = p0 + t * (p1 - p0)
At md = 1200 the marker must be exactly at (45, -1175, 25). At md = 1500 it must be exactly at (150, -1400, 100). At md = 1800 it must be exactly at (300, -1580, 220). Clamp md to [1200, 1800] for playback and marker placement.

3. Playback. Start with md = 1200 and playing = false. Pressing Play advances md at 40 m/s of measured depth. When md reaches 1800, set playing = false and keep the marker at the final station. Pressing Play while md = 1800 must reset md to 1200 and start playing. Pressing Pause stops advancement without changing md. Reset sets md = 1200 and playing = false. Dragging the MD slider sets md to the slider value and pauses playback.

4. UI. Provide an HTML overlay with a Play/Pause button, a Reset button, an MD range slider with min 1200, max 1800, step 1, and a readout formatted as "MD: 1200.0 m" (one decimal). The slider and readout must stay synchronized with the current md during playback.

5. Camera and scene. Use a perspective camera with OrbitControls. The camera must look at the midpoint of the playback range, which is the marker position at md = 1500: (150, -1400, 100). Add a ground grid or depth reference at y = -1600 for orientation. Use at least one directional light and one ambient light.

6. Debug API. Expose window.setPlaybackDepth(md) and window.getPlaybackState(). setPlaybackDepth clamps md to [1200, 1800], updates the marker, slider, and readout, and pauses playback. getPlaybackState returns an object with numeric md, boolean playing, and marker: {x, y, z} for the current marker position. These functions must operate on the live scene.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create a visible polyline or tube named \"wellbore-trajectory\" through all nine station positions in order.",
    "action": "Inspect the live scene graph for an object named wellbore-trajectory and compare its ordered centerline/vertices to the nine-station fixture.",
    "expected": "The object exists as a 3D line or tube and its ordered centerline/vertices match the nine station coordinates within 0.01 m.",
    "observation": "geometry",
    "tolerance": "0.01 m per coordinate",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "At md = 1200 the marker must be exactly at (45, -1175, 25).",
    "action": "Call window.setPlaybackDepth(1200), then read the world position of the object named tool-marker.",
    "expected": "The marker world position is (45, -1175, 25) m.",
    "observation": "transforms",
    "tolerance": "0.01 m per axis",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Pressing Play advances md at 40 m/s of measured depth.",
    "action": "Call window.setPlaybackDepth(1200), click the Play button, wait 1.0 s of wall-clock time, then call window.getPlaybackState().",
    "expected": "The reported md is approximately 1240 m, consistent with 40 m/s advancement.",
    "observation": "animation",
    "tolerance": "±3 m after 1.0 s",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "The slider and readout must stay synchronized with the current md during playback.",
    "action": "Call window.setPlaybackDepth(1500), then inspect the MD slider value and the readout text.",
    "expected": "The slider value is 1500 and the readout is exactly \"MD: 1500.0 m\".",
    "observation": "ui_state",
    "tolerance": "exact text and integer slider value",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Expose window.setPlaybackDepth(md) and window.getPlaybackState().",
    "action": "Check that window.setPlaybackDepth and window.getPlaybackState are functions, call getPlaybackState, and verify the returned shape.",
    "expected": "Both functions exist; getPlaybackState returns numeric md, boolean playing, and marker with numeric x, y, z.",
    "observation": "runtime",
    "tolerance": "exact type/shape",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "When md reaches 1800, set playing = false and keep the marker at the final station.",
    "action": "Call window.setPlaybackDepth(1799), click the Play button, wait 0.1 s, then call window.getPlaybackState().",
    "expected": "playing is false, md is 1800, and the marker is at (300, -1580, 220) m.",
    "observation": "animation",
    "tolerance": "0.01 m and exact boolean",
    "critical": true
  }
]
```

静态复审: minor_revision
自动修订: no_record
