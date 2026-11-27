# Nice-Scale 3D Chart Bench

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 56d00cb9-87e0-50b2-a4e1-8c0a936b764c
类型: creation | 变体: specific | 能力: parametric_geometry

来源: https://github.com/frenski/threegraphs-lib/tree/b366c41e8004956044b0411202d3d38a59246ff8

## 题面

Build a single-page Three.js app called “Nice-Scale 3D Chart Bench” from the clean starter. Use only local code and procedural geometry; do not load models, textures, fonts, remote data, or network services. Use a right-handed, Y-up world with 1 world unit = 1 chart unit. The ground is the XZ plane at y = 0.

1. Data fixture: render exactly six solid box bars from this matrix: rows R1 = [5, 6, 12] and R2 = [0.5, 9, 3]; columns C1, C2, C3 have colors #CC0000, #00CC00, #0000CC. Bar footprint is 0.8 × 0.8 in X and Z. Bar centers are at x = 1 + 2*c and z = 1 + 2*r, where c = 0,1,2 for C1..C3 and r = 0,1 for R1..R2. Thus C1 x=1, C2 x=3, C3 x=5; R1 z=1, R2 z=3.

2. Nice-scale axis: compute a deterministic nice scale with min=0, max=12, maxTicks=5 using the standard nice-number rule: range = niceNum(max-min, false), tickSpacing = niceNum(range/(maxTicks-1), true), niceMin = floor(min/tickSpacing)*tickSpacing, niceMax = ceil(max/tickSpacing)*tickSpacing, where niceNum picks 1,2,5,10 × 10^floor(log10(x)) with the usual <1.5/<3/<7 thresholds for round=true and <=1/<=2/<=5 thresholds for round=false. For this fixture the result must be niceMin=0, niceMax=15, tickSpacing=5, tickValues=[0,5,10,15]. Use valHeight=6.0 and bar height h = ((value - niceMin)/(niceMax - niceMin)) * valHeight; bar center y = h/2. Expected heights: 2.0, 2.4, 4.8, 0.2, 3.6, 1.2 for R1C1..R1C3, R2C1..R2C3.

3. Scene: add a 6 × 4 ground grid on y=0 (X from 0 to 6, Z from 0 to 4), a perspective camera at (8, 7, 10) looking at (3, 1.5, 2), OrbitControls, ambient light, and one directional light. Draw thin axis tick marks at y=0,5,10,15 along the left edge x=0, z=0..4; no text labels are required.

4. Picking: raycast from the pointer against the six bars. On hover, set the hovered bar's material emissive to #333333 and show an HTML tooltip with exactly `C<col> / R<row>: <value>` (for example `C3 / R1: 12`); format `<value>` as the plain decimal string with no trailing `.0`. On pointer leave, restore emissive to #000000 and hide the tooltip. Clicking a bar must not move it.

5. State: expose `window.getChartState()` returning a JSON object with keys `niceMin`, `niceMax`, `tickSpacing`, `tickValues`, and `bars`; each bar entry must have `id` (`R1C1` style), `value`, `height`, `position` as `[x,y,z]`, and `color` as a `#RRGGBB` string. List bars in row-major order R1C1, R1C2, R1C3, R2C1, R2C2, R2C3. The function must be deterministic and must not mutate the scene.

6. Reset: a button labeled `Reset` must restore the initial camera position, target, and all bar emissive values to #000000. No other reset behavior is required.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Bar footprint is 0.8 × 0.8 in X and Z.",
    "action": "Inspect the six bar meshes and read their box dimensions.",
    "expected": "Six boxes with width 0.8, depth 0.8, and heights [2.0,2.4,4.8,0.2,3.6,1.2] in row-major order.",
    "observation": "geometry",
    "tolerance": "±0.01 world units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Bar centers are at x = 1 + 2*c and z = 1 + 2*r",
    "action": "Read the world-space center positions of all six bars.",
    "expected": "Centers are (1,1,1), (3,1.2,1), (5,2.4,1), (1,0.1,3), (3,1.8,3), (5,0.6,3) in row-major order.",
    "observation": "transforms",
    "tolerance": "±0.01 world units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "a perspective camera at (8, 7, 10) looking at (3, 1.5, 2)",
    "action": "Inspect the camera position and OrbitControls target.",
    "expected": "Camera position is (8,7,10) and controls target is (3,1.5,2).",
    "observation": "camera",
    "tolerance": "±0.01 world units",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "On hover, set the hovered bar's material emissive to #333333 and show an HTML tooltip with exactly `C<col> / R<row>: <value>`",
    "action": "Simulate a pointer move over the center of the R1C3 bar at (5,2.4,1) and read the tooltip text and material emissive.",
    "expected": "Tooltip text is exactly `C3 / R1: 12`; the R1C3 bar material emissive is #333333.",
    "observation": "picking",
    "tolerance": "exact string; exact hex",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "expose `window.getChartState()` returning a JSON object with keys `niceMin`, `niceMax`, `tickSpacing`, `tickValues`, and `bars`",
    "action": "Call window.getChartState() and compare the returned fixture.",
    "expected": "niceMin=0, niceMax=15, tickSpacing=5, tickValues=[0,5,10,15]; six bars in row-major order with ids R1C1..R2C3, values [5,6,12,0.5,9,3], heights [2.0,2.4,4.8,0.2,3.6,1.2], positions [[1,1,1],[3,1.2,1],[5,2.4,1],[1,0.1,3],[3,1.8,3],[5,0.6,3]], colors [#CC0000,#00CC00,#0000CC,#CC0000,#00CC00,#0000CC].",
    "observation": "serialization",
    "tolerance": "numeric ±0.01; arrays exact",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "a button labeled `Reset` must restore the initial camera position, target, and all bar emissive values to #000000",
    "action": "Hover R1C3, orbit the camera, then click the Reset button.",
    "expected": "Camera position returns to (8,7,10) within 0.01, target to (3,1.5,2), and all six bar emissive values are #000000.",
    "observation": "ui_state",
    "tolerance": "camera ±0.01; emissive exact",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
