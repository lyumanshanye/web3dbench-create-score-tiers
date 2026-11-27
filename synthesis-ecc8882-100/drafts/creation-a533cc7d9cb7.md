# Procedural Panorama Hotspot Inspector

本页为生成草稿，通过生成器 JSON Schema 与字面引用检查。静态复审与自动修订由同一模型执行，状态逐题列示；未经独立数学验证、离线启动或正式入库验收。

ID: a533cc7d-9cb7-5b56-87f4-4538711ed248
类型: creation | 变体: technical | 能力: parametric_geometry

来源: https://github.com/inannan423/csspano/tree/3e01bf06e2d048a8856ef84e9018bb6e69af9f97

## 题面

Build a standalone Three.js single-page app called “Panorama Hotspot Inspector” from the clean starter. Use only local code and procedural geometry; do not load images, models, audio, or network resources. The app must render a live 3D scene with a full-window canvas and a small HTML control panel.

1. Create a sphere named `panoramaSphere` centered at the origin with radius 10, widthSegments 64, heightSegments 32, and a `MeshBasicMaterial` with color `0x1e3a5f` and `side: THREE.BackSide`. Add a second wireframe sphere named `wireOverlay` at the same center with radius 10.01, widthSegments 24, heightSegments 12, and color `0x88ccff`.

2. Add three hotspot markers as small spheres of radius 0.25 named `hotspot-H1`, `hotspot-H2`, and `hotspot-H3`. Place them on the sphere surface at radius 9.5 using spherical coordinates: `x = r * cos(elevation) * sin(azimuth)`, `y = r * sin(elevation)`, `z = r * cos(elevation) * cos(azimuth)`. Use (azimuth, elevation) = (180°, 0°), (90°, 0°), and (0°, 30°) for H1, H2, H3 respectively. Give each a `MeshBasicMaterial` with color `0xffffff`.

3. Use a `PerspectiveCamera` with fov 75, near 0.1, far 100, positioned at (0, 0, 0.1) and looking at the origin. Use `OrbitControls` with `enablePan = false`, `enableZoom = false`, `minPolarAngle = 0`, and `maxPolarAngle = Math.PI`. Run a requestAnimationFrame render loop.

4. On a pointer click, convert the pointer position to normalized device coordinates using the canvas bounding rectangle, call `raycaster.setFromCamera`, and intersect only the three hotspot meshes. If a hotspot is hit, set the status text to its name and set its material color to `0xffcc00`; reset the other two hotspots to `0xffffff`. If no hotspot is hit, clear the status text and reset all hotspots to `0xffffff`.

5. Add a checkbox labeled “Auto-rotate”. Give it `id='autoRotate'`. When checked, set `controls.autoRotate = true` and `controls.autoRotateSpeed = 2.0`; when unchecked, set `controls.autoRotate = false`. Add a “Reset view” button that restores the camera position to (0, 0, 0.1), the controls target to (0, 0, 0), and clears the selected hotspot. Give the button `id='resetView'`.

6. Add range inputs for radius (5 to 15, step 0.5), widthSegments (16 to 128, step 8), and heightSegments (8 to 64, step 8). Give these inputs `id='radiusInput'`, `id='widthInput'`, and `id='heightInput'`. These segment inputs control `panoramaSphere`; `wireOverlay` keeps its 24×12 segments. Changing radius must rebuild `panoramaSphere` and `wireOverlay` and reposition all hotspots to radius `radius - 0.5` using the same spherical coordinates. Changing either segment count must rebuild the corresponding sphere geometry. Show the current radius and segment counts in the status area. Give the status area `id='status'`.

## 验收检查

```json
[
  {
    "id": "T01",
    "requirement_quote": "Create a sphere named `panoramaSphere` centered at the origin with radius 10, widthSegments 64, heightSegments 32",
    "action": "Inspect the scene graph for the mesh named panoramaSphere and read its geometry parameters and material.",
    "expected": "geometry.parameters.radius is 10, widthSegments is 64, heightSegments is 32; material.side equals THREE.BackSide (1) and material.color.getHex() is 0x1e3a5f.",
    "observation": "geometry",
    "tolerance": "radius ±0.001; integer segment counts exact; color and side exact.",
    "critical": true
  },
  {
    "id": "T02",
    "requirement_quote": "Use (azimuth, elevation) = (180°, 0°), (90°, 0°), and (0°, 30°) for H1, H2, H3 respectively.",
    "action": "Read the world positions of hotspot-H1, hotspot-H2, and hotspot-H3 at the default radius.",
    "expected": "H1 is approximately (0, 0, -9.5), H2 is approximately (9.5, 0, 0), and H3 is approximately (0, 4.75, 8.227).",
    "observation": "transforms",
    "tolerance": "±0.01 units on each coordinate.",
    "critical": true
  },
  {
    "id": "T03",
    "requirement_quote": "Use a `PerspectiveCamera` with fov 75, near 0.1, far 100, positioned at (0, 0, 0.1) and looking at the origin.",
    "action": "Inspect the camera and OrbitControls state after initialization.",
    "expected": "camera.fov is 75, near is 0.1, far is 100, position is (0, 0, 0.1); controls.target is (0, 0, 0); enablePan is false; enableZoom is false; minPolarAngle is 0; maxPolarAngle is Math.PI.",
    "observation": "camera",
    "tolerance": "position ±0.001; numeric control values exact.",
    "critical": false
  },
  {
    "id": "T04",
    "requirement_quote": "If a hotspot is hit, set the status text to its name and set its material color to `0xffcc00`; reset the other two hotspots to `0xffffff`.",
    "action": "Dispatch a pointer click at the canvas center where hotspot-H1 projects, then read the status text and hotspot material colors.",
    "expected": "status text is 'hotspot-H1'; hotspot-H1 material color is 0xffcc00; hotspot-H2 and hotspot-H3 remain 0xffffff.",
    "observation": "picking",
    "tolerance": "exact string and exact color values.",
    "critical": true
  },
  {
    "id": "T05",
    "requirement_quote": "When checked, set `controls.autoRotate = true` and `controls.autoRotateSpeed = 2.0`; when unchecked, set `controls.autoRotate = false`.",
    "action": "Toggle the Auto-rotate checkbox on and off and inspect the controls object.",
    "expected": "checked: controls.autoRotate is true and controls.autoRotateSpeed is 2.0; unchecked: controls.autoRotate is false.",
    "observation": "animation",
    "tolerance": "boolean and numeric values exact.",
    "critical": false
  },
  {
    "id": "T06",
    "requirement_quote": "Changing radius must rebuild `panoramaSphere` and `wireOverlay` and reposition all hotspots to radius `radius - 0.5` using the same spherical coordinates.",
    "action": "Set the radius range input to 12, dispatch an input/change event, then read sphere geometry and hotspot-H1 position.",
    "expected": "panoramaSphere geometry radius is 12; wireOverlay geometry radius is 12.01; hotspot-H1 z is approximately -11.5; hotspot-H2 x is approximately 11.5; hotspot-H3 y is approximately 5.75 and z is approximately 9.959.",
    "observation": "geometry",
    "tolerance": "radii ±0.01; hotspot coordinates ±0.01.",
    "critical": false
  },
  {
    "id": "T07",
    "requirement_quote": "Add range inputs for radius (5 to 15, step 0.5), widthSegments (16 to 128, step 8), and heightSegments (8 to 64, step 8).",
    "action": "Inspect the three range inputs by id.",
    "expected": "radiusInput has min=5, max=15, step=0.5; widthInput has min=16, max=128, step=8; heightInput has min=8, max=64, step=8.",
    "observation": "ui_state",
    "tolerance": "exact attribute values.",
    "critical": false
  }
]
```

静态复审: minor_revision
自动修订: corrected
