# Sky Dial Rehearsal

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: dea9f7dc-ca8d-5737-a590-9277c2fcd3c0
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/mathiasbno/three-starmap/tree/abc802c139ffb3cb017c3a04c78bb73075ea1d5f

## 题面

Build a standalone Three.js browser app called “Sky Dial Rehearsal” that renders a deterministic celestial dome from a small inline star catalog. Use Y-up coordinates, a perspective camera, OrbitControls, and a full-window canvas. Do not fetch remote data, models, textures, or services; all geometry and data must be local. The scene contains one root group named `sky-dome` at the origin, one `THREE.Points` object named `star-field` as its child, and one `THREE.LineSegments` object named `constellation-lines` as its child. The celestial sphere radius is 100 units.

1. Star fixture: use exactly these eight stars (id, raHours, decDeg, mag, ci): S1 0.0 0.0 1.0 0.0; S2 6.0 0.0 2.0 0.3; S3 12.0 0.0 3.0 0.6; S4 18.0 0.0 4.0 0.9; S5 3.0 45.0 2.5 0.1; S6 9.0 -45.0 3.5 0.4; S7 15.0 60.0 1.5 -0.1; S8 21.0 -60.0 4.5 1.2. Convert each to Cartesian with longitude = raHours*15 - 180, phi = (90 - decDeg)*PI/180, theta = (longitude + 180)*PI/180, x = -100*sin(phi)*cos(theta), y = 100*cos(phi), z = 100*sin(phi)*sin(theta). Store positions in a BufferGeometry `position` attribute and magnitudes in a `size` attribute. Render stars as round points with additive blending and no depth test; point size must be between 2 and 14 pixels and increase as magnitude decreases.

2. Constellation fixture: draw exactly three open polylines as `constellation-lines`: C1 = [S1,S2,S3], C2 = [S4,S5,S6], C3 = [S7,S8]. Each segment connects the two star positions in order. Use a single line material with color 0xd1d9e6 and linewidth 2. The group must be hidden initially.

3. Observer controls: provide range inputs for latitude (-90 to 90, initial 59.9139), longitude (-180 to 180, initial 10.7522), and hour (0 to 24, initial 12, step 0.01). On every change, set `sky-dome.rotation.x = degToRad(latitude)` and `sky-dome.rotation.y = degToRad(longitude + 360*(hour/24 - 0.5))`. Clamp out-of-range values to the nearest bound and keep the scene rendering.

4. Playback: add a Play/Pause button and a speed selector with values 0.5, 1, and 2 hours per second. When playing, advance hour by speed*deltaSeconds, wrap modulo 24, and update the same rotation rule. Pause must freeze the hour and rotation. A Reset button restores latitude 59.9139, longitude 10.7522, hour 12, paused, and constellations hidden.

5. Inspection: expose `window.logSkyState()` returning a JSON object with `latitude`, `longitude`, `hour`, `playing`, `constellationsVisible`, and `domeRotation` as `{x,y}` in radians. Also expose `window.setSkyState({latitude, longitude, hour, playing, constellationsVisible})` that applies the same clamping and rotation rules. The page must show a small text status line with the current hour to two decimals.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Convert each to Cartesian with longitude = raHours*15 - 180",
    "action": "Inspect the `star-field` BufferGeometry position attribute and read the first two star positions.",
    "expected": "The geometry has 8 vertices; S1 is at approximately (-100, 0, 0) and S2 is at approximately (0, 0, 100).",
    "observation": "geometry",
    "tolerance": "0.01 units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "set `sky-dome.rotation.x = degToRad(latitude)`",
    "action": "Call `window.setSkyState({latitude:0, longitude:0, hour:6, playing:false, constellationsVisible:false})` and read `sky-dome.rotation`.",
    "expected": "`rotation.x` is 0 radians and `rotation.y` is approximately -1.5708 radians.",
    "observation": "transforms",
    "tolerance": "0.001 radians",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "When playing, advance hour by speed*deltaSeconds, wrap modulo 24",
    "action": "Set hour 12, start playback at speed 1, wait about 2 seconds, then call `window.logSkyState()`.",
    "expected": "The logged hour is approximately 14 and `domeRotation.y` is approximately 0.7113 radians.",
    "observation": "animation",
    "tolerance": "hour ±0.25; rotation.y ±0.02 radians",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "The group must be hidden initially.",
    "action": "Load the page and inspect `constellation-lines.visible`, then toggle constellations on and inspect again.",
    "expected": "The group is initially hidden and becomes visible after the toggle; `logSkyState().constellationsVisible` matches.",
    "observation": "ui_state",
    "tolerance": "exact boolean",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Clamp out-of-range values to the nearest bound",
    "action": "Call `window.setSkyState({latitude:100, longitude:-200, hour:25, playing:false, constellationsVisible:false})` and read `window.logSkyState()`.",
    "expected": "The logged latitude is 90, longitude is -180, hour is 24, and `domeRotation.x` is approximately 1.5708 radians.",
    "observation": "serialization",
    "tolerance": "0.001 units/radians",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "A Reset button restores latitude 59.9139, longitude 10.7522, hour 12, paused, and constellations hidden.",
    "action": "Change latitude, longitude, hour, playback, and constellation visibility, then click Reset and read `window.logSkyState()`.",
    "expected": "The state returns to latitude 59.9139, longitude 10.7522, hour 12, playing false, and constellationsVisible false.",
    "observation": "ui_state",
    "tolerance": "exact values",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
