# Deterministic cube spin animation in VR draggable demo

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 5b1b58f6-7c3b-57cd-9ea4-42b792d31378
类型: editing | 变体: specific | 能力: animation_data

来源: https://github.com/wildy13/three.js/tree/972f4bd4f590b29692ea19a5bc9c7a37e6aeeeb3

## 题面

Modify only `pages/vr-draggable.vue` in the frozen Nuxt 3 + Three.js project. Preserve the existing `useTemplate()` scene setup, the `useHand()` registration, the three green cubes, their initial positions, their 0.25 scale, and pinch-drag behavior. Add a deterministic Y-axis spin animation to the three cubes and expose two top-level functions: `window.set_animation_time(seconds)` and `window.log_stat()`.

1. Keep exactly three cubes with IDs `cube-0`, `cube-1`, and `cube-2` in creation order. Their positions must remain `(-2, 1, 0)`, `(0, 1, 0)`, and `(2, 1, 0)` in world units, and each cube's scale must remain `(0.25, 0.25, 0.25)`. The animation must not change position or scale.

2. Use a virtual animation time `t` in seconds, initially `0`. For cube index `i` (0, 1, 2), set `cube.rotation.y = (0.5 + 0.5 * i) * t + i * Math.PI / 6`. Thus at `t = 0` the rotations are `0`, `Math.PI / 6`, and `Math.PI / 3` radians. The render loop must advance `t` by the real frame delta in seconds only while no `set_animation_time` override is active. Once `window.set_animation_time(seconds)` is called, `t` stays fixed at the resulting value until the next call.

3. `window.set_animation_time(seconds)` must set `t` to a finite non-negative number. If `seconds` is not a finite number or is negative, ignore the call and keep the current `t`. If `seconds` is greater than `120`, clamp it to `120`. The function must return the resulting `t` as a number.

4. `window.log_stat()` must return a plain object with `t` (the current virtual time) and `cubes`, an array of three objects in ID order. Each cube object must contain `id` and `rotationY`, with `rotationY` rounded to 6 decimal places. Example shape: `{ t: 0, cubes: [{ id: 'cube-0', rotationY: 0 }, ...] }`.

5. The animation must be visible in the live scene: after `window.set_animation_time(2)`, the three cubes must have Y rotations `1.0`, `2.0 + Math.PI / 6`, and `3.0 + Math.PI / 3` radians, within `1e-6`. The cubes must still be registered with `useHand()` so pinch grabbing remains available.

6. Do not add external assets, network requests, or new dependencies. Do not change the camera, room, lights, or the existing `update(renderer, camera)` call in the render loop.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Keep exactly three cubes with IDs `cube-0`, `cube-1`, and `cube-2` in creation order.",
    "action": "Load /vr-draggable, wait for scene initialization, and inspect the scene graph for the three cube meshes.",
    "expected": "Exactly three cube meshes exist with IDs cube-0, cube-1, cube-2; positions are (-2,1,0), (0,1,0), (2,1,0) and scale is (0.25,0.25,0.25).",
    "observation": "geometry",
    "tolerance": "1e-6 for positions and scale",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Thus at `t = 0` the rotations are `0`, `Math.PI / 6`, and `Math.PI / 3` radians.",
    "action": "Call window.set_animation_time(0), then call window.log_stat() and inspect cube.rotation.y in the live scene.",
    "expected": "log_stat().t is 0 and rotationY values are 0.000000, 0.523599, 1.047198 (rounded to 6 decimals).",
    "observation": "animation",
    "tolerance": "1e-6",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "after `window.set_animation_time(2)`, the three cubes must have Y rotations `1.0`, `2.0 + Math.PI / 6`, and `3.0 + Math.PI / 3` radians, within `1e-6`.",
    "action": "Call window.set_animation_time(2), then call window.log_stat() and inspect cube.rotation.y in the live scene.",
    "expected": "rotationY values are 1.000000, 2.523599, 4.047198 within 1e-6; cube positions and scales are unchanged.",
    "observation": "animation",
    "tolerance": "1e-6",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "If `seconds` is not a finite number or is negative, ignore the call and keep the current `t`.",
    "action": "Set t to 2, call window.set_animation_time(-1) and window.set_animation_time(NaN), then read window.log_stat().",
    "expected": "t remains 2 and rotations remain 1.000000, 2.523599, 4.047198 within 1e-6.",
    "observation": "runtime",
    "tolerance": "exact for t; 1e-6 for rotations",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "If `seconds` is greater than `120`, clamp it to `120`.",
    "action": "Call window.set_animation_time(999), then call window.log_stat().",
    "expected": "t is 120 and rotationY values are 60.000000, 120.523599, 181.047198 within 1e-6.",
    "observation": "animation",
    "tolerance": "1e-6",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "The cubes must still be registered with `useHand()` so pinch grabbing remains available.",
    "action": "Inspect pages/vr-draggable.vue and the live scene registration; verify each cube is passed to objectEntity(cube) and no animation code overwrites cube.position.",
    "expected": "All three cubes are registered with useHand and their positions remain at the baseline values after animation time changes.",
    "observation": "transforms",
    "tolerance": "qualitative for registration; 1e-6 for positions",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
