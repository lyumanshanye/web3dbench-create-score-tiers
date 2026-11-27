# Focus Rail Orrery

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: ab695fcc-9d28-5f30-85c9-b59060a3e633
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/ankitjha2603/solar-system3D/tree/5c16a1132032515a9881fe9a3fbd5c07314fae68

## 题面

Build a self-contained Three.js page called “Focus Rail Orrery” from the clean starter. Use procedural geometry and solid colors only; no textures, models, or network requests. World units are arbitrary, +Y is up, and all orbit centers lie on the XZ plane at y=0.

Scene and bodies. Create a Sun sphere at the origin with radius 4 and id `sun`. Create five planet spheres with ids `p1`–`p5` and these fixed properties: p1 radius 1.2 orbit 12 angle 0°; p2 radius 1.6 orbit 18 angle 72°; p3 radius 2.0 orbit 26 angle 144°; p4 radius 2.6 orbit 36 angle 216°; p5 radius 3.2 orbit 48 angle 288°. Angles are measured from +X toward +Z. Each planet’s center is at (orbit*cos(angle), 0, orbit*sin(angle)). Add a thin circular orbit line for each planet at y=0; lines are visual only and must never be pickable. The scene is static by default; no orbital animation is required.

Camera and controls. Use a PerspectiveCamera with 50° FOV, near 0.1, far 500, initially at (0, 30, 70) looking at the origin. Attach OrbitControls with target at the origin. Clicking a body must raycast only against the six body meshes (Sun plus five planets), choose the nearest intersection, and select that body. Clicking empty space clears the selection.

Focus behavior. On selection, disable OrbitControls and move the camera over exactly 0.6 seconds to a framing pose: target = selected body’s world position; camera position = body position + normalize(0, 0.6, 1) * (bodyRadius * 6 + 4). Use linear interpolation for both target and camera position. When the transition ends, re-enable OrbitControls with its target at the body. Clearing selection returns to the initial overview pose over 0.6 seconds. A new selection during a transition must restart the transition from the current camera/target.

HUD and test hooks. Show a text HUD with the selected id (or `none`), camera position rounded to two decimals, and target rounded to two decimals. Expose `window.focus_body(id)`, `window.project_body(id)`, `window.log_focus()`, and `window.log_bodies()`. `focus_body` selects a valid id and returns true, otherwise false. `project_body` returns `[ndcX, ndcY]` for a body center using the current camera. `log_focus` returns a JSON string with keys `selected`, `camera`, `target`, and `transitioning`. `log_bodies` returns a JSON array of `{id, position, radius}` for all six bodies.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create five planet spheres with ids `p1`–`p5` and these fixed properties: p1 radius 1.2 orbit 12 angle 0°; p2 radius 1.6 orbit 18 angle 72°; p3 radius 2.0 orbit 26 angle 144°; p4 radius 2.6 orbit 36 angle 216°; p5 radius 3.2 orbit 48 angle 288°.",
    "action": "Call window.log_bodies() and compare the p1, p2, and p5 entries against the specified radii and orbit positions.",
    "expected": "p1 is at [12,0,0] with radius 1.2; p2 is approximately [5.56,0,17.12] with radius 1.6; p5 is approximately [14.83,0,-45.65] with radius 3.2.",
    "observation": "geometry",
    "tolerance": "±0.01 world units",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Clicking a body must raycast only against the six body meshes (Sun plus five planets), choose the nearest intersection, and select that body.",
    "action": "Call window.project_body('p3'), convert the returned NDC to canvas client coordinates, dispatch a pointer click there, then call window.log_focus().",
    "expected": "selected is 'p3' and transitioning is true immediately after the click.",
    "observation": "picking",
    "tolerance": "exact id; timing ±0.05 s",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Add a thin circular orbit line for each planet at y=0; lines are visual only and must never be pickable.",
    "action": "With no selection, project world point (0,0,12) using the current camera, click that canvas point, and call window.log_focus().",
    "expected": "selected remains 'none' because the orbit line is not pickable.",
    "observation": "picking",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "camera position = body position + normalize(0, 0.6, 1) * (bodyRadius * 6 + 4)",
    "action": "Call window.focus_body('p4'), wait 0.7 s, then call window.log_focus().",
    "expected": "target is approximately [-29.12,0,-21.16]; camera is approximately [-29.12,10.08,-4.35].",
    "observation": "camera",
    "tolerance": "±0.05 world units",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "move the camera over exactly 0.6 seconds to a framing pose",
    "action": "Call window.focus_body('p1'), read window.log_focus() immediately, wait 0.7 s, and read it again.",
    "expected": "transitioning is true immediately and false after 0.7 s; selected is 'p1' throughout.",
    "observation": "animation",
    "tolerance": "timing ±0.1 s",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Clearing selection returns to the initial overview pose over 0.6 seconds.",
    "action": "After focusing p1, click an empty canvas region, wait 0.7 s, and call window.log_focus().",
    "expected": "selected is 'none'; camera is approximately [0,30,70]; target is approximately [0,0,0].",
    "observation": "camera",
    "tolerance": "±0.1 world units",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
