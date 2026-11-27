# Weapon Inspection Bay

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: 86c53bbd-6efb-5df4-8fd8-c7490d1c0e4b
类型: creation | 变体: technical | 能力: cameras_picking

来源: https://github.com/muonlineph/webgl-jsonloader/tree/9d488070aa067180494100a36a3c4f224cad30c7

## 题面

Build a self-contained Three.js browser app called “Weapon Inspection Bay” for inspecting three procedural weapons on a display rack. Use a clean starter with Three.js available locally; do not fetch models, textures, fonts, or other remote assets. The world is Y-up and uses meters, with the floor at y = 0. The app must run from a single HTML page plus a module script and must render continuously.

1. Scene and weapons: Create three weapon groups at x = -2, 0, and 2, all resting on the floor. Each group contains three named child meshes: `blade`, `guard`, and `grip`. Use simple procedural geometry (boxes, cylinders, or cones) and give each weapon a distinct material color. Name the groups `weapon-1`, `weapon-2`, and `weapon-3` from left to right.

2. Camera: Use a PerspectiveCamera with fov 50, initial position (0, 2.2, 6), and lookAt target (0, 1, 0). Implement drag-to-orbit around that target while keeping the camera at a constant distance from the target equal to the initial distance. Horizontal drag changes yaw; vertical drag changes pitch. Clamp pitch to [-0.2, 1.2] radians. Do not use OrbitControls; implement the orbit math directly.

3. Picking: On a click that is not a drag, raycast from the pointer through the camera against only the `blade`, `guard`, and `grip` meshes. Treat pointer movement of more than 5 CSS pixels between pointerdown and pointerup as a drag. Select the nearest hit. Highlight the selected mesh with an emissive color and show a DOM label with the selected weapon name and part name. Clicking empty space clears the selection and hides the label. A drag must not select anything.

4. Projection label: Position the DOM label at the selected mesh's world position projected to screen coordinates, updated every frame. The label's center must stay within 2 CSS pixels of that projected point.

5. Reset and state: Add a button with id `reset-view` that restores the initial camera position, target, yaw, and pitch, and clears the selection. Expose `window.getInspectionState()` returning a JSON object with `selectedWeapon`, `selectedPart`, `cameraPosition` as [x,y,z], `yaw`, and `pitch`. Use `null` for no selection.

Keep the scene responsive to window resize and use basic lighting so the weapons are visible.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Use a PerspectiveCamera with fov 50, initial position (0, 2.2, 6), and lookAt target (0, 1, 0).",
    "action": "Load the page, read window.getInspectionState(), and inspect the live camera.",
    "expected": "cameraPosition is [0, 2.2, 6] within 0.01 m, fov is 50, and the camera looks at (0, 1, 0) within 0.01 m.",
    "observation": "camera",
    "tolerance": "0.01 m; 0.01 fov",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Select the nearest hit.",
    "action": "Click the projected screen position of the center weapon's `blade` mesh.",
    "expected": "selectedWeapon is 'weapon-2', selectedPart is 'blade', and the blade mesh has a non-zero emissive highlight.",
    "observation": "picking",
    "tolerance": "exact IDs; emissive > 0",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Clamp pitch to [-0.2, 1.2] radians.",
    "action": "Drag vertically far beyond both clamp limits and read yaw and pitch from window.getInspectionState().",
    "expected": "pitch never goes below -0.2 or above 1.2, and horizontal drag changes yaw.",
    "observation": "camera",
    "tolerance": "0.01 rad",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "The label's center must stay within 2 CSS pixels of that projected point.",
    "action": "Select a part, orbit the camera, and compare the label's bounding-box center to the projected world position of the selected mesh.",
    "expected": "the center distance is at most 2 CSS pixels after orbit and window resize.",
    "observation": "camera",
    "tolerance": "2 CSS px",
    "critical": false
  },
  {
    "id": "T05",
    "requirement_quote": "Clicking empty space clears the selection and hides the label.",
    "action": "Select a part, then click a background pixel away from all weapons.",
    "expected": "selectedWeapon and selectedPart are null, and the label is hidden.",
    "observation": "picking",
    "tolerance": "exact null and hidden",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Add a button with id `reset-view` that restores the initial camera position, target, yaw, and pitch, and clears the selection.",
    "action": "Orbit and select a part, then click #reset-view.",
    "expected": "cameraPosition returns to [0, 2.2, 6] within 0.01 m, yaw and pitch return to their initial values, and selection is null.",
    "observation": "camera",
    "tolerance": "0.01 m; 0.01 rad",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "A drag must not select anything.",
    "action": "Press on a weapon part, drag 80 CSS pixels, and release.",
    "expected": "the selection remains unchanged and no new part is selected.",
    "observation": "picking",
    "tolerance": "exact",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
