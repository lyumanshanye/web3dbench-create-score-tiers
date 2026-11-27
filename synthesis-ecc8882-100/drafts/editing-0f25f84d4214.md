# Time-Based Keyframe Animation for SceneGraph

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 0f25f84d-4214-5ea9-85bc-e1fc3aa61276
类型: editing | 变体: specific | 能力: animation_data

来源: https://github.com/okode/ionic-threejs/tree/8f2553689e6834cbc95508aa13a4931fcc65d102

## 题面

You are editing the frozen Ionic/Three.js demo at the supplied commit. Keep the existing three-tab flow, the `geometry` input behavior, the red wireframe `MeshBasicMaterial`, and the camera setup. Replace only the frame-count rotation in `src/components/scenegraph/scenegraph.ts` with a deterministic, time-based keyframe animation, and expose a small debug API for verification.

1. Preserve the existing geometry mapping: `box` -> `BoxGeometry(500, 500, 500)`, `cylinder` -> `CylinderGeometry(200, 200, 600)`, and any other value -> `SphereGeometry(400)`. Keep the camera at `PerspectiveCamera(75, aspect, 1, 10000)` with `position.z = 1000`. Do not add lights, textures, or external assets.

2. Add an 8.0-second looping timeline for the existing `mesh`. Use linear interpolation between these keyframes, with rotation in radians, position in world units, and uniform scale:
   - t=0.0: rotation (0, 0, 0), position (0, 0, 0), scale 1.00
   - t=2.0: rotation (π/2, π/4, 0), position (0, 80, 0), scale 1.25
   - t=4.0: rotation (π, π/2, 0), position (0, 0, 0), scale 1.00
   - t=6.0: rotation (3π/2, 3π/4, 0), position (0, -80, 0), scale 0.75
   - t=8.0: same as t=0.0
   At exactly t=8.0, wrap to t=0.0. For any finite input t, wrap with `((t % 8) + 8) % 8`; for non-finite input, ignore the call and leave the current state unchanged.

3. Add `window.setAnimationTime(seconds)` that applies the wrapped timeline time immediately, even when animation is stopped, and updates the mesh transform. Add `window.getAnimationState()` that returns a plain object with `time` (wrapped seconds in [0, 8)), `rotation` ([x,y,z] radians), `scale` ([x,y,z]), `position` ([x,y,z]), and `playing` (boolean). Round no values; return numbers.

4. Make `startAnimation()` time-based: record a start timestamp with `performance.now()`, set `playing` true, and on each `requestAnimationFrame` compute elapsed seconds since start, add it to the timeline time at start, and call the same update path as `setAnimationTime`. `stopAnimation()` must set `playing` false and freeze the current wrapped time; it must not reset the mesh. Starting again resumes from the frozen time, not from zero.

5. Keep renderer sizing behavior in `startAnimation()` using the container's `clientWidth` and `clientHeight`. The animation must remain deterministic: at a given wrapped time, the mesh transform must match the keyframe interpolation within 0.001 for rotation/position and 0.001 for scale, regardless of frame rate. For live timing checks, allow up to 0.15 s of wall-clock drift.

6. Do not change the page templates, tab navigation, or the public `geometry` input. The debug API must be available after the component initializes.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Preserve the existing geometry mapping: `box` -> `BoxGeometry(500, 500, 500)`, `cylinder` -> `CylinderGeometry(200, 200, 600)`, and any other value -> `SphereGeometry(400)`.",
    "action": "Instantiate the component with geometry='box', then 'cylinder', then 'unknown', and inspect mesh.geometry.parameters.",
    "expected": "box has width/height/depth 500; cylinder has radiusTop/radiusBottom 200 and height 600; unknown has sphere radius 400.",
    "observation": "geometry",
    "tolerance": "exact integer dimensions",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "t=0.0: rotation (0, 0, 0), position (0, 0, 0), scale 1.00",
    "action": "Call window.setAnimationTime(0) and read window.getAnimationState().",
    "expected": "time is 0; rotation is [0,0,0]; position is [0,0,0]; scale is [1,1,1].",
    "observation": "transforms",
    "tolerance": "0.001",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "t=2.0: rotation (π/2, π/4, 0), position (0, 80, 0), scale 1.25",
    "action": "Call window.setAnimationTime(2) and read window.getAnimationState().",
    "expected": "rotation is approximately [1.570796, 0.785398, 0]; position is [0,80,0]; scale is [1.25,1.25,1.25].",
    "observation": "transforms",
    "tolerance": "0.001",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "t=4.0: rotation (π, π/2, 0), position (0, 0, 0), scale 1.00",
    "action": "Call window.setAnimationTime(4) and read window.getAnimationState().",
    "expected": "rotation is approximately [3.141593, 1.570796, 0]; position is [0,0,0]; scale is [1,1,1].",
    "observation": "transforms",
    "tolerance": "0.001",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "At exactly t=8.0, wrap to t=0.0. For any finite input t, wrap with `((t % 8) + 8) % 8`; for non-finite input, ignore the call and leave the current state unchanged.",
    "action": "Call window.setAnimationTime(8) and read state; then set time 2, call window.setAnimationTime(NaN), and read state again.",
    "expected": "setAnimationTime(8) yields time 0 and the t=0 transform; setAnimationTime(NaN) leaves the previous state unchanged.",
    "observation": "serialization",
    "tolerance": "exact for time; 0.001 for transform",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Make `startAnimation()` time-based: record a start timestamp with `performance.now()`, set `playing` true",
    "action": "Set time 0, call startAnimation(), wait about 0.5 s, read window.getAnimationState(), then call stopAnimation().",
    "expected": "playing is true before stop; time advances from 0 to about 0.5 s; transform matches the timeline at that time.",
    "observation": "animation",
    "tolerance": "0.15 s for time; 0.001 for transform",
    "critical": true
  },
  {
    "id": "T07",
    "requirement_quote": "`stopAnimation()` must set `playing` false and freeze the current wrapped time; it must not reset the mesh. Starting again resumes from the frozen time, not from zero.",
    "action": "Set time 2, startAnimation(), wait about 0.3 s, stopAnimation(), read state; startAnimation() again, wait about 0.3 s, stopAnimation(), read state.",
    "expected": "first stop time is about 2.3 s; second stop time is about 2.6 s; the second run resumes from the frozen time rather than resetting to 0.",
    "observation": "animation",
    "tolerance": "0.15 s",
    "critical": true
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
