# Visible Hotspot Hover Marker for panoVR Tour

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 74b1fd07-18ca-5f1d-afd1-54b4e5dbb847
类型: editing | 变体: casual | 能力: cameras_picking

来源: https://github.com/DomonJi/panoVR/tree/63f32a9cf8445f88e15335b7fad9f0a2417af881

## 题面

Hi! I'm showing the panoVR tour to visitors and they keep missing the clickable spots because the hotspots are invisible. Could you add a small, friendly hover marker—like a thin ring—that appears right where my cursor actually hits a hotspot, and disappears when I'm not over one? It should sit at the exact 3D hit point and face the camera so it reads clearly. Clicking a hotspot should still take me to its linked room; clicking empty space should do nothing. Please keep the existing drag-to-look, wheel zoom, and gentle auto-pan working. For testing, expose a tiny window.getHotspotHoverState() that returns {hovering, sceneIndex, point, currentScene}, with point as the world-space hit position or null when not hovering. Thanks!

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "It should sit at the exact 3D hit point and face the camera",
    "action": "Move the pointer over a known hotspot plane and inspect the hover marker mesh and window.getHotspotHoverState().",
    "expected": "A visible ring mesh is present at the raycast hit point, its position matches the reported point within 0.01 world units, and its normal faces the camera.",
    "observation": "picking",
    "tolerance": "position within 0.01 world units; ring normal dot camera direction > 0.99",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "disappears when I'm not over one",
    "action": "Move the pointer off all hotspot planes and inspect the hover marker and window.getHotspotHoverState().",
    "expected": "The hover state reports hovering false and the ring mesh is hidden or removed from the visible scene.",
    "observation": "geometry",
    "tolerance": "qualitative: hovering false and ring not visible",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Clicking a hotspot should still take me to its linked room; clicking empty space should do nothing.",
    "action": "Click a hotspot plane, then click empty space, and read currentScene from window.getHotspotHoverState().",
    "expected": "The hotspot click changes currentScene to the hotspot's sceneIndex; the empty-space click leaves currentScene unchanged.",
    "observation": "runtime",
    "tolerance": "exact scene index; no change on empty click",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Please keep the existing drag-to-look, wheel zoom, and gentle auto-pan working.",
    "action": "Drag the view, use the mouse wheel, and leave the view idle; observe camera lon/lat/fov and auto-pan.",
    "expected": "Dragging changes lon/lat, the wheel changes fov, and idle auto-pan continues to adjust lon.",
    "observation": "camera",
    "tolerance": "qualitative: controls respond and auto-pan continues",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "expose a tiny window.getHotspotHoverState() that returns {hovering, sceneIndex, point, currentScene}",
    "action": "Call window.getHotspotHoverState() while hovering and while not hovering.",
    "expected": "The function returns an object with hovering, sceneIndex, point, and currentScene; point is the world-space hit position when hovering and null otherwise.",
    "observation": "runtime",
    "tolerance": "exact field names and types; point within 0.01 of raycast hit",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
