# VR Stats Board

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: dd8cb7cd-3814-5906-b347-fef3ae60ce3d
类型: creation | 变体: casual | 能力: parametric_geometry

来源: https://github.com/chenzlabs/stats-in-vr/tree/9e96e07bed9a86a638d950845398490a366d1457

## 题面

Build me a little Three.js "VR stats board" I can look at in the browser. I want a floating 3D panel that sits in front of a simple camera rig, with four vertical bars for fps, draw calls, triangles, and entities, plus a small title plate above them. Make the bars real 3D boxes whose heights come from a local fixture: fps 60, calls 45, triangles 72, entities 30. The tallest bar should be 1.5 units tall and the others should scale in proportion; all bars should rise from the same base line. Build everything procedurally—no images or models. Name the board stats-board, the rig camera-rig, the bars bar-fps, bar-calls, bar-triangles, bar-entities, and the title plate title-plate. Start in camera mode, where the board is parented to camera-rig; press M to switch to world mode, where it is parented to the scene and stays put, and press M again to switch back. Press H to hide/show the board. Put the scene, camera, and renderer on window so I can poke at it.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "four vertical bars for fps, draw calls, triangles, and entities, plus a small title plate above them",
    "action": "Inspect window.scene for a group named stats-board; verify it contains four mesh children named bar-fps, bar-calls, bar-triangles, bar-entities and a mesh named title-plate; verify title-plate is above the bars.",
    "expected": "stats-board exists with exactly four named bar meshes and one title-plate mesh; title-plate is above the bars; all are visible.",
    "observation": "geometry",
    "tolerance": "exact object names; no numeric tolerance",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "The tallest bar should be 1.5 units tall and the others should scale in proportion; all bars should rise from the same base line.",
    "action": "Read each bar mesh's world-space bounding-box Y extent and minimum Y; compare to fixture values 60, 45, 72, 30.",
    "expected": "bar-triangles height is 1.5 ±0.02; bar-fps ≈1.25, bar-calls ≈0.9375, bar-entities ≈0.625; all four bottom Y values match within 0.02.",
    "observation": "geometry",
    "tolerance": "±0.02 units",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Start in camera mode, where the board is parented to camera-rig; press M to switch to world mode, where it is parented to the scene and stays put, and press M again to switch back.",
    "action": "Check stats-board.parent is camera-rig initially; dispatch a keydown event with key 'm' or 'M' on window; check parent is scene; dispatch again; check parent is camera-rig.",
    "expected": "Initial parent camera-rig; after first M parent scene; after second M parent camera-rig.",
    "observation": "transforms",
    "tolerance": "exact parent identity",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Press H to hide/show the board.",
    "action": "Record stats-board.visible; dispatch a keydown event with key 'h' or 'H'; check visible flips; dispatch again; check it flips back.",
    "expected": "H toggles stats-board.visible between true and false on each press.",
    "observation": "ui_state",
    "tolerance": "boolean visibility",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
