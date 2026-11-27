# Animated pulsing hotspots on the globe

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 076aadd3-4027-5fcd-b5d2-5f6c78a6056d
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/pinelix74/globe_hotspot/tree/73e24736abb379a800bf58e517600a71350bbf94

## 题面

I’d like the hotspots on the globe to feel alive without changing the basic flow. Please make each marker gently pulse in size on its own timing, so they don’t all throb together, and give the pulse a soft glow-like feel using the existing bloom setup. When I hover a marker, it should grow noticeably and still show its title in the tooltip; clicking it should still open the same title/description modal. Keep the globe auto-rotating, keep drag-to-rotate working, and don’t break loading the bundled CSV or uploading a new one. The markers should stay attached to the globe as it turns, and the pulse should keep running smoothly after a new CSV is loaded.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "make each marker gently pulse in size on its own timing, so they don’t all throb together",
    "action": "Load the page and sample the scale of two or more visible markers over a couple of seconds.",
    "expected": "Each sampled marker's scale changes over time, and the pulse phase or timing differs between markers rather than all markers scaling in unison.",
    "observation": "animation",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "When I hover a marker, it should grow noticeably and still show its title in the tooltip",
    "action": "Move the pointer over a visible marker and sample the marker scale and tooltip state.",
    "expected": "The tooltip becomes visible with the marker title, and the hovered marker's scale is larger than its non-hovered pulse scale.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "clicking it should still open the same title/description modal",
    "action": "Click a visible marker after hovering it.",
    "expected": "The modal becomes visible and its title and description match the clicked marker's CSV row.",
    "observation": "ui_state",
    "tolerance": "exact text match",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "Keep the globe auto-rotating, keep drag-to-rotate working",
    "action": "Observe the globe for a few seconds, then drag on the globe surface.",
    "expected": "The globe's rotation.y changes over time, and dragging rotates the view without stopping the marker pulse animation.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "The markers should stay attached to the globe as it turns, and the pulse should keep running smoothly after a new CSV is loaded.",
    "action": "Upload a replacement CSV with at least two rows, then observe the new markers while the globe rotates.",
    "expected": "New markers are attached to the globe and their scales continue to pulse over time after the CSV reload.",
    "observation": "transforms",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
