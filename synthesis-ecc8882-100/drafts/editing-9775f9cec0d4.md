# Animated bar growth and click-to-pin selection in ThreeGraphs bar chart

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 9775f9ce-c0d4-58b0-85c3-0236ed43c025
类型: editing | 变体: casual | 能力: animation_data

来源: https://github.com/frenski/threegraphs-lib/tree/b366c41e8004956044b0411202d3d38a59246ff8

## 题面

I’d like the bar chart demo to feel more alive. When the page loads, please make the bars grow up from the ground instead of just appearing at full height — a smooth ease-out over about 0.8 seconds is fine. Keep the existing value-to-height mapping and the current bar positions, so the tallest bar still ends up at the same height as before. I also want clicking a bar to select it: the selected bar should stay highlighted and its tooltip should stay pinned even after the mouse moves away. Clicking empty space should clear the selection and hide the tooltip. Orbiting and zooming should still work normally. Please also expose a tiny `window.getBarChartState()` that returns the current bar heights in the same order as the sample data, the selected bar index (or -1), and whether the grow animation is still running. Don’t change the data schema or the demo’s sample values.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "make the bars grow up from the ground instead of just appearing at full height",
    "action": "Load demos/barchart.html, call window.getBarChartState() on the first frame and again after about 1.2 s, and record the barHeights and animating values.",
    "expected": "On the first frame barHeights are near zero and animating is true; after the animation barHeights reach the baseline final heights and animating is false. The six sample bars animate together with an ease-out over about 0.8 s.",
    "observation": "animation",
    "tolerance": "initial heights < 10% of final; final heights within ±1 unit; completion time 0.8 s ±0.3 s",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Keep the existing value-to-height mapping and the current bar positions",
    "action": "After the grow animation finishes, inspect each of the six bar meshes' geometry height, world x/z position, and world y position; compare against the unmodified baseline for the same sample data.",
    "expected": "Each bar's final height equals the baseline value-to-height result, x/z positions are unchanged, and y remains h/2 so the bar base sits on the ground plane. The tallest bar still reaches the same final height as before.",
    "observation": "geometry",
    "tolerance": "±1 unit for heights and positions",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "clicking a bar to select it: the selected bar should stay highlighted and its tooltip should stay pinned even after the mouse moves away",
    "action": "Project the center of a known bar to screen coordinates, dispatch a click there, then move the pointer to a different screen position. Read window.getBarChartState().selectedIndex and inspect the bar material and the HTML label element.",
    "expected": "selectedIndex equals the clicked bar's index, the selected bar keeps the dark highlight emissive, and the tooltip remains visible with the correct column, row, and value text after the pointer moves away.",
    "observation": "picking",
    "tolerance": "exact index; label visible; emissive hex exact",
    "critical": true
  },
  {
    "id": "T04",
    "requirement_quote": "Clicking empty space should clear the selection and hide the tooltip.",
    "action": "After selecting a bar, dispatch a click on a background pixel that does not intersect any bar, then read window.getBarChartState() and inspect the label element.",
    "expected": "selectedIndex becomes -1, no bar retains the selection highlight, and the tooltip is hidden.",
    "observation": "picking",
    "tolerance": "exact",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Orbiting and zooming should still work normally.",
    "action": "Drag across the canvas and use the mouse wheel, then compare the camera position and quaternion before and after.",
    "expected": "The camera position or quaternion changes in response to drag and wheel input, and no runtime errors are thrown.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
