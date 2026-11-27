# Click-to-select furniture picking in the orthographic room scene

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 94b19c61-0e8f-5652-94cf-76ad97c01ac0
类型: editing | 变体: casual | 能力: cameras_picking

来源: https://github.com/kwb020312/ChobbyRoom/tree/0d1b2ed36135ffe461e92b55c3a5df13f48c8df9

## 题面

Hey! This is my little 3D room portfolio — a Three.js scene where the whole room is one imported model, and the camera that actually draws everything is the orthographic one. Right now the room just sits there and follows my mouse a bit, but I'd love to actually poke at it.

What I want: when I click a piece of furniture, that object gets a visible highlight and a small on-screen label pops up with the name of whatever I clicked. Clicking empty space clears the highlight and hides the label. While moving the mouse, the cursor should turn into a pointer whenever it's over something clickable.

Please make the clicking line up with what I actually see — the scene is drawn with the orthographic camera, so hit-testing has to use that same camera, not the leftover perspective one. Also expose window.getSelectedName() so I can check what's currently picked (null when nothing is). Don't break the existing scroll animation or theme toggle.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "when I click a piece of furniture, that object gets a visible highlight and a small on-screen label pops up with the name of whatever I clicked",
    "action": "Project a known room mesh's world position to screen coordinates with the orthographic camera, dispatch a pointerdown/click at that point, then read window.getSelectedName() and the DOM label text.",
    "expected": "window.getSelectedName() returns the clicked mesh's name, a visible label element shows that same name, and the selected mesh's material or an added outline object visibly differs from its pre-click state.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Clicking empty space clears the highlight and hides the label.",
    "action": "After a successful selection, dispatch a click at a screen point whose orthographic ray hits no room mesh, then re-read window.getSelectedName() and the label element.",
    "expected": "window.getSelectedName() returns null, the label element is hidden or empty, and the previously highlighted mesh returns to its original material/outline state.",
    "observation": "picking",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T03",
    "requirement_quote": "the cursor should turn into a pointer whenever it's over something clickable",
    "action": "Dispatch pointermove over a mesh's projected screen position, then over an empty screen region, and read the canvas computed cursor style each time.",
    "expected": "The canvas cursor is 'pointer' while over a pickable mesh and reverts to the default cursor over empty space.",
    "observation": "ui_state",
    "tolerance": "qualitative",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "hit-testing has to use that same camera, not the leftover perspective one",
    "action": "Choose a screen point where the orthographic ray and the perspective ray from the unused camera hit different meshes, click it, and compare the selected name against the mesh under the orthographic ray.",
    "expected": "The selected object matches the mesh under the orthographic camera's ray, confirming the raycast is built from the rendered camera rather than the perspective camera.",
    "observation": "camera",
    "tolerance": "qualitative",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "Don't break the existing scroll animation or theme toggle.",
    "action": "Toggle the theme and scroll through the page after adding picking, then observe body theme classes and the scroll-driven room/camera transforms.",
    "expected": "The light/dark theme classes still switch on <body> and the scroll-scrubbed room and camera transforms still update as before.",
    "observation": "runtime",
    "tolerance": "qualitative",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
