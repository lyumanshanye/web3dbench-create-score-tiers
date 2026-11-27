# Hotspot Orbit Replay

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: aa9b09d9-a569-54db-9f70-10fc2d448cb4
类型: creation | 变体: technical | 能力: animation_data

来源: https://github.com/pinelix74/globe_hotspot/tree/73e24736abb379a800bf58e517600a71350bbf94

## 题面

Build a self-contained Three.js page called 'Hotspot Orbit Replay' that visualizes eight geographic hotspots on a procedural globe and replays a deterministic 12-second animation. Use the clean starter with Three.js available locally; do not fetch textures, models, CSV, or any network resource. All data below is inline. World units are arbitrary; Y is up; the globe center is at the origin and its radius is 5.0. Use a perspective camera at (0, 3, 12) looking at the origin, fov 50, near 0.1, far 100. Add ambient and directional lights. Render a sphere with 64x64 segments and a MeshStandardMaterial color 0x1b3a5c; add a wireframe overlay or latitude/longitude grid so orientation is visible.

1. Hotspots: create eight markers with id, lat, lng, title, description: H1 40.7 -74.0 'New York' 'East coast hub'; H2 51.5 -0.1 'London' 'European gateway'; H3 35.7 139.7 'Tokyo' 'Pacific node'; H4 -33.9 151.2 'Sydney' 'Southern relay'; H5 -23.5 -46.6 'Sao Paulo' 'South American hub'; H6 19.1 72.9 'Mumbai' 'Indian Ocean link'; H7 1.35 103.8 'Singapore' 'Equatorial node'; H8 37.8 -122.4 'San Francisco' 'West coast hub'. Convert each with phi=(90-lat)*PI/180, theta=(lng+180)*PI/180, x=-r*sin(phi)*cos(theta), y=r*cos(phi), z=r*sin(phi)*sin(theta), with r=5.15. Each marker is a sphere radius 0.12, color 0xffb347, and must be a child of the globe group so it rotates with the globe. Store id/title/description in userData.

2. Timeline: add a play/pause button and a range slider 0..12 seconds with step 0.1. At time t, globe group rotation.y = (Math.PI / 6) * t radians. Marker scale = 1 + 0.35*sin(2*PI*t/3 + index*PI/4), clamped to [0.65, 1.35], where index is 0 for H1 through 7 for H8. The slider scrubs; play advances t by real elapsed time and loops at 12.0 to 0.0.

3. Picking: clicking a marker via raycast opens a panel showing its title and description; clicking empty space closes it.

4. Camera: dragging on the canvas orbits the camera around the globe (azimuth and polar angle), with polar angle clamped to [0.15*PI, 0.85*PI] and distance clamped to [8, 20].

5. State API: expose window.log_state() returning a JSON string with {time, rotationY, markerScales:[...], selectedId} where markerScales are in H1..H8 order rounded to 3 decimals and selectedId is null when no marker is selected. Also expose window.set_time(seconds) to set the timeline to a clamped value in [0,12] and update the scene immediately.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Render a sphere with 64x64 segments and a MeshStandardMaterial color 0x1b3a5c",
    "action": "Inspect the live scene graph and locate the globe mesh; read its geometry parameters and material color.",
    "expected": "The globe mesh uses SphereGeometry with radius 5.0 and 64 width/height segments, and its material color is 0x1b3a5c.",
    "observation": "geometry",
    "tolerance": "radius ±0.01; segment counts exact; color exact",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "globe group rotation.y = (Math.PI / 6) * t radians",
    "action": "Call window.set_time(3), then read the globe group's rotation.y and window.log_state().",
    "expected": "rotationY is 1.571 rad (pi/2) and log_state reports time 3.000 with the same rotationY.",
    "observation": "transforms",
    "tolerance": "±0.002 rad; time ±0.001 s",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Marker scale = 1 + 0.35*sin(2*PI*t/3 + index*PI/4), clamped to [0.65, 1.35]",
    "action": "Call window.set_time(0) and read the eight marker scales in H1..H8 order from window.log_state().",
    "expected": "Scales are H1 1.000, H2 1.247, H3 1.350, H4 1.247, H5 1.000, H6 0.753, H7 0.650, H8 0.753.",
    "observation": "animation",
    "tolerance": "±0.005 per scale",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "clicking a marker via raycast opens a panel showing its title and description",
    "action": "Project marker H3 to screen coordinates, dispatch a click there, and inspect the info panel.",
    "expected": "The panel is visible and contains the title 'Tokyo' and description 'Pacific node'.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "polar angle clamped to [0.15*PI, 0.85*PI] and distance clamped to [8, 20]",
    "action": "Drag the canvas far upward and downward, then zoom outward and inward beyond the stated limits; read the camera's spherical coordinates.",
    "expected": "The camera polar angle remains within [0.15pi, 0.85pi] and its distance from the origin remains within [8, 20].",
    "observation": "camera",
    "tolerance": "polar ±0.01 rad; distance ±0.05 units",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "window.log_state() returning a JSON string with {time, rotationY, markerScales:[...], selectedId}",
    "action": "Call window.set_time(6), then parse the string returned by window.log_state().",
    "expected": "The parsed object has time 6.000, rotationY 3.142, selectedId null, and markerScales [1.000, 1.247, 1.350, 1.247, 1.000, 0.753, 0.650, 0.753].",
    "observation": "serialization",
    "tolerance": "time ±0.001; rotationY ±0.002; scales ±0.005",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
