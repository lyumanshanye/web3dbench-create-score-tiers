# Terminator Sweep Globe

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: c7faab04-4f89-536f-b22d-a65cdaa88091
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/karimbeyrouti/ThreeJSTSGlobe/tree/9252d6ae3f8e907506d332f4fc366eddb6b88176

## 题面

Build a self-contained Three.js browser app called “Terminator Sweep Globe” from the provided clean starter. Use only procedural geometry and the inline site data below; do not fetch textures, models, or network resources. Units are arbitrary scene units, Y is up, and the globe is centered at the origin.

1. Globe and sites. Create a sphere of radius 200 with at least 32 width segments and 24 height segments, using a MeshStandardMaterial. Add exactly six site markers from this table: A (lat 51.5, lon -0.1), B (lat 40.7, lon -74.0), C (lat -33.9, lon 151.2), D (lat 35.7, lon 139.7), E (lat -23.5, lon -46.6), F (lat 64.1, lon -21.9). For latitude φ and longitude λ in degrees, place each marker at x = 200 cosφ cosλ, y = 200 sinφ, z = 200 cosφ sinλ, then offset it 4 units outward along its normalized position. Use small spheres or cones as markers and keep them as children of a globe group so they rotate with the globe.

2. Sun and day/night. Add a directional light whose direction is the unit vector s(t) = (cos(2πt), 0, sin(2πt)) for animation time t in [0,1). A marker is in daylight when dot(n, s(t)) > 0, where n is the marker's normalized position. Daylight markers use a warm material and scale 1.0; night markers use a cool material and scale 0.6. Update this every frame.

3. Deterministic timeline. The animation loops every 24 seconds. Let t = (elapsedSeconds mod 24) / 24. Provide a range slider from 0 to 24 seconds and Play/Pause. Scrubbing must immediately update the sun direction and all marker states. The initial state is paused at 0 seconds.

4. Camera and picking. Use a perspective camera at (0, 120, 520) looking at the origin, with OrbitControls for orbiting. Use a raycaster on pointer clicks to select a marker. The selected marker must scale to 1.3 and a status panel must show its label, latitude, and longitude. Clicking empty space clears the selection.

5. Verification hooks. Expose window.setTime(seconds) to set the timeline to a given second value (clamped to [0,24)) and update the scene immediately, and window.getState() to return a JSON object with keys time, sunDir, and markers. sunDir is [x,y,z]; markers is an array of {id, lat, lon, daylight, scale} in the order A–F. The app must run locally with no network requests.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create a sphere of radius 200 with at least 32 width segments and 24 height segments",
    "action": "Inspect the live scene graph and locate the globe sphere mesh.",
    "expected": "One sphere mesh centered at the origin with radius 200 and at least 32 width segments and 24 height segments.",
    "observation": "geometry",
    "tolerance": "radius within 0.5 units; width segments >= 32; height segments >= 24",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "place each marker at x = 200 cosφ cosλ, y = 200 sinφ, z = 200 cosφ sinλ, then offset it 4 units outward along its normalized position",
    "action": "Read marker A's world position from the live scene after the globe group is at identity rotation.",
    "expected": "Marker A is at approximately (126.99, 159.65, -0.22) in world units.",
    "observation": "transforms",
    "tolerance": "each coordinate within 0.5 units",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "A marker is in daylight when dot(n, s(t)) > 0",
    "action": "Call window.setTime(6) and read window.getState().",
    "expected": "sunDir is [0,0,1]; markers C and D have daylight true and scale 1.0; markers A, B, E, and F have daylight false and scale 0.6.",
    "observation": "animation",
    "tolerance": "daylight booleans exact; scale within 0.01",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Use a raycaster on pointer clicks to select a marker.",
    "action": "Click marker C in the live scene and inspect the status panel and selected marker scale.",
    "expected": "Marker C is selected; the status panel shows label C, latitude -33.9, and longitude 151.2; the selected marker scale is 1.3.",
    "observation": "picking",
    "tolerance": "label exact; lat/lon within 0.1 degrees; scale within 0.01",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "The initial state is paused at 0 seconds.",
    "action": "Load the app and read window.getState() plus the timeline controls before interacting.",
    "expected": "getState().time is 0, the range slider value is 0, and the app is paused.",
    "observation": "ui_state",
    "tolerance": "time exactly 0; slider value exactly 0",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "window.getState() to return a JSON object with keys time, sunDir, and markers",
    "action": "Call window.setTime(6), then call window.getState() and inspect the returned object.",
    "expected": "The object has time, sunDir, and markers; markers has six entries in A–F order; sunDir is [0,0,1].",
    "observation": "serialization",
    "tolerance": "sunDir components within 0.001; marker ids exact",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
