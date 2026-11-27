# Add deterministic raycast picking and selection to the Spark R3F scene

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: e08eb7fd-85d5-5812-b25c-72f3bdb58ad7
类型: editing | 变体: technical | 能力: cameras_picking

来源: https://github.com/forge-gfx/forge-react-r3f/tree/7d70c3239a63f218153cd8e265ce97142d2ee7d3

## 题面

Extend the existing React Three Fiber + Spark demo in `src/App.tsx` with a deterministic, camera-driven picking layer while keeping the current butterfly splat composition intact.

1. Preserve the existing scene: keep the `<Canvas>`, `<CameraControls />`, `<SparkRenderer>`, and the `<SplatMesh>` butterfly with its `group` rotation and the `useFrame` y-rotation. The new pickable objects must render and be pickable even if the splat asset fails to load, so guard the splat so a load error does not unmount the rest of the scene.

2. Add five unit-cube pickable objects (BoxGeometry 1×1×1) at these world positions: `A` at (-2, 0, 0), `B` at (0, 0, 0), `C` at (2, 0, 0), `D` at (0, 2, 0), `E` at (0, -2, 0). Give each a stable `id` ('A'..'E') via `userData.id`. Set the camera to `position: [0, 0, 8]`, `fov: 50`, looking at the origin.

3. Implement `window.pickAt(ndcX, ndcY)`: cast a ray from the camera through normalized device coordinates (ndcX, ndcY in [-1, 1]) using `THREE.Raycaster.setFromCamera`, intersect only the five pickable cubes, and return the `id` of the nearest hit, or `null` if none.

4. Implement `window.selectAt(ndcX, ndcY)`: perform the same raycast, set the selected object's material to a highlight color `#ff8800` and reset all others to their base color `#4488cc`, store the selected id, and return it (or `null`).

5. Implement `window.log_stat()`: return a JSON-serializable object `{ selectedId, objects: [{ id, position: [x,y,z], color: '#rrggbb' }], camera: { position: [x,y,z], fov } }` reflecting current state.

6. Clicking the canvas (pointerdown) must call the same selection routine using the pointer's NDC coordinates, so mouse selection and `selectAt` stay consistent.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "return the `id` of the nearest hit, or `null` if none.",
    "action": "Call window.pickAt(0, 0) and read the returned value.",
    "expected": "Returns 'B' (the cube at the origin), since the center ray passes through it.",
    "observation": "picking",
    "tolerance": "exact string match",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "`D` at (0, 2, 0), `E` at (0, -2, 0)",
    "action": "Call window.pickAt(0, 0.5) and window.pickAt(0, -0.5).",
    "expected": "Returns 'D' for (0, 0.5) and 'E' for (0, -0.5).",
    "observation": "picking",
    "tolerance": "exact string match",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "cast a ray from the camera through normalized device coordinates (ndcX, ndcY in [-1, 1])",
    "action": "Call window.pickAt(0.95, 0.95).",
    "expected": "Returns null because the ray passes above all cubes.",
    "observation": "picking",
    "tolerance": "exact null",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "set the selected object's material to a highlight color `#ff8800` and reset all others to their base color `#4488cc`",
    "action": "Call window.selectAt(0, 0), then read window.log_stat().",
    "expected": "selectAt returns 'B'; log_stat().selectedId === 'B'; object B color is '#ff8800' and all other objects are '#4488cc'.",
    "observation": "picking",
    "tolerance": "exact string match; color hex case-insensitive",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Add five unit-cube pickable objects (BoxGeometry 1×1×1) at these world positions",
    "action": "Read window.log_stat().objects.",
    "expected": "Contains exactly 5 entries with ids A..E at positions A(-2,0,0), B(0,0,0), C(2,0,0), D(0,2,0), E(0,-2,0).",
    "observation": "transforms",
    "tolerance": "±0.001 per coordinate",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Set the camera to `position: [0, 0, 8]`, `fov: 50`, looking at the origin.",
    "action": "Read window.log_stat().camera.",
    "expected": "camera.position ≈ [0,0,8] and camera.fov === 50.",
    "observation": "camera",
    "tolerance": "±0.01 per coordinate; fov exact",
    "critical": false
  }
]
```

静态复审: perfect
自动修订: no_record
