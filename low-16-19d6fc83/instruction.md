Build a standalone Three.js browser app called “Raycast Slice Bench.” Use only the clean starter’s local Three.js and OrbitControls code, procedural geometry, solid-color materials, and ordinary DOM/JavaScript. Make no runtime network requests and load no models, textures, fonts, data files, or voxelization packages.

1. Use Y-up world units. Create a source `THREE.Mesh` named `sourceBox` with `BoxGeometry(6, 4, 4)`, centered at the origin, and show it as a wireframe. Use a fixed 6 × 4 × 4 grid of unit cells. Indices x=0…5, y=0…3, z=0…3 map to centers `(x-2.5, y-1.5, z-1.5)`. Render occupied cells as 0.9-unit cubes, using InstancedMesh or individual meshes.

2. Implement occupancy by casting `THREE.Raycaster` rays against the source triangle mesh from opposing directions along all three axes; do not use a hard-coded occupied-index list. In `surface` mode keep only cells on the outer grid shell (80 voxels); in `solid` mode keep every cell whose center is inside the box (96 voxels). Give index `[x,y,z]` the RGB byte color `[40+30*x, 40+40*y, 40+60*z]`.

3. Provide Surface and Solid buttons plus a clip slider. `clip` is an integer from 0 through 5, initially 5, and displays only voxels with x-index ≤ clip. Changing mode or clip rebuilds the displayed voxels and clears selection. Thus clip 3 shows 52 surface or 64 solid voxels. Display the current mode, clip, and visible count as text.

4. Start with a perspective camera at `(10,8,12)`, OrbitControls target `(0,0,0)`, and camera looking at that target. Clicking a visible voxel must set `state.selected` to its `"x,y,z"` key and visibly highlight that voxel without changing its geometry. Clicking empty space clears the selection. Orbit dragging must not select a voxel.

5. Expose `window.voxelBench` with `state`, `scene`, `camera`, `controls`, `canvas`, `setMode(mode)`, `setClip(k)`, `reset()`, `getVoxels()`, and `exportJSON()`. `getVoxels()` returns visible records. `exportJSON()` must return an object with `dimensions:[6,4,4]`, `mode`, `clip`, and `voxels`; each voxel record is `{index:[x,y,z], center:[cx,cy,cz], color:[r,g,b]}`. Include only visible voxels and sort by x, then y, then z.

6. Invalid modes or clip values must throw `RangeError` without changing state. `reset()` must restore surface mode, clip 5, no selection, and the initial camera and controls target. Keep the scene usable after repeated mode, clip, picking, export, and reset operations.
