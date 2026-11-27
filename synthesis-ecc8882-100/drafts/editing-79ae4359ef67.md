# Deterministic metaball timeline and state API

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 79ae4359-ef67-5564-95ad-876e0a9b1702
类型: editing | 变体: technical | 能力: animation_data

来源: https://github.com/juniorxsound/Metaball_Simulation/tree/7649821f4b59bb2a49327a4b3b83e9dc656c1724

## 题面

You are extending the existing Three.js metaball demo (index.html, js/app.js, js/MarchingCubes.js). Keep the current scene, materials, OrbitControls, dat.GUI folders, and the per-ball placement formulas in updateCubes unchanged. Add a deterministic simulation timeline and a state-inspection API.

1. Startup decoupling. The animation loop and the metaball simulation must start during init(), not inside the JSONLoader success callback. Reveal #container (display: block) in init() as well. If assets/models/meta_stand_geo.json fails to load, log a warning and keep running; the stand is optional decoration.

2. Fixed timestep. Replace the clock.getDelta()-driven accumulator with a fixed simulation tick of dt = 1/60 seconds. Each tick advances the global time by dt * speed * 0.5. While unpaused, each rendered frame advances exactly one tick.

3. Pause. Add paused (default false) to metaController and a paused checkbox in the "Metaballs" GUI folder. While paused, the render loop must not advance time but must keep rendering.

4. State API. Expose three globals:
   - window.resetSimulation() — sets time = 0, paused = true, clears the field, and rebuilds it.
   - window.simulateSteps(n) — advances exactly n fixed ticks (ignoring paused), rebuilds the field, and returns the new time rounded to 6 decimals.
   - window.log_stat() — returns a plain JSON-serializable snapshot: { time, speed, numBlobs, resolution, isolation, paused, ballCount, balls, bounds, camera }.
     - time is rounded to 6 decimals; resolution is meta.resolution; isolation is meta.isolation.
     - ballCount is the number of balls added in the last field rebuild; balls is an array of { x, y, z, worldX, worldY, worldZ } in ball order.
     - Field-space x, y, z are the raw addBall arguments in [0,1]. World space uses the metaball object's baseline transform (position (0, 700, 0), uniform scale 700): worldX = (2x - 1) * 700, worldY = 700 + (2y - 1) * 700, worldZ = (2z - 1) * 700.
     - bounds is the world AABB of the metaball object: min = (-700, 0, -700), max = (700, 1400, 700).
     - camera is { x, y, z } of camera.position.

5. Camera reset. metaController.cameraReset() must set camera.position to (0, 0, 5000), set controls.target to (0, 0, 0), and call controls.update().

6. Zero blobs. When numBlobs is 0, add no balls; log_stat().ballCount must be 0 and balls must be [].

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Each tick advances the global time by dt * speed * 0.5.",
    "action": "Call window.resetSimulation(), then window.simulateSteps(120) with metaController.speed at its default 1.0, then read window.log_stat().time.",
    "expected": "log_stat().time equals 1.0 (120 ticks * (1/60) * 1.0 * 0.5).",
    "observation": "animation",
    "tolerance": "±1e-6",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Field-space x, y, z are the raw addBall arguments in [0,1].",
    "action": "Call window.resetSimulation() and read window.log_stat().balls[0] (ball index 0 at time 0).",
    "expected": "balls[0].x = 0.5, balls[0].y = 0.77, balls[0].z = 0.77, matching the preserved updateCubes formula at i=0, time=0.",
    "observation": "animation",
    "tolerance": "±1e-6",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "worldX = (2x - 1) * 700, worldY = 700 + (2y - 1) * 700, worldZ = (2z - 1) * 700",
    "action": "After window.resetSimulation(), read window.log_stat().balls[0].worldX/worldY/worldZ and compare against the stated mapping applied to (0.5, 0.77, 0.77).",
    "expected": "worldX = 0, worldY = 1078, worldZ = 378.",
    "observation": "transforms",
    "tolerance": "±1e-3",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "When numBlobs is 0, add no balls; log_stat().ballCount must be 0 and balls must be [].",
    "action": "Set metaController.numBlobs = 0, call window.resetSimulation(), then read window.log_stat().ballCount and window.log_stat().balls.",
    "expected": "ballCount is 0 and balls is an empty array.",
    "observation": "animation",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "metaController.cameraReset() must set camera.position to (0, 0, 5000), set controls.target to (0, 0, 0), and call controls.update().",
    "action": "Move camera.position to (100, 200, 300) and controls.target to (5, 5, 5), call metaController.cameraReset(), then read camera.position and controls.target.",
    "expected": "camera.position is (0, 0, 5000) and controls.target is (0, 0, 0).",
    "observation": "camera",
    "tolerance": "±1e-6",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "The animation loop and the metaball simulation must start during init(), not inside the JSONLoader success callback.",
    "action": "Reload the page with the request to assets/models/meta_stand_geo.json aborted or 404'd, then check window.log_stat, the #container display style, and whether log_stat().time increases across successive frames.",
    "expected": "window.log_stat is a function, #container has display: block, and log_stat().time strictly increases over several animation frames without the stand model.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": true
  }
]
```

静态复审: ERROR / 复核异常（不代表题目不可用）
自动修订: no_record
