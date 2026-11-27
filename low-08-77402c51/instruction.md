Build a standalone Three.js browser app called “STL Facet Lab.” Use only local Three.js/OrbitControls and procedural materials; make no runtime network requests and load no models, textures, fonts, or data files. Use Y-up world units and numeric tolerance 1e-5. Expose window.stlLab with scene, camera, controls, mesh, baseBox, selected, explode, setExplode, selectFacet, save, reset, and getState.

1. Render an 800×600 canvas with a perspective camera (fov 45, near 0.1, far 100), OrbitControls, ambient light, and directional light. Parse this inline ASCII STL yourself, ignoring its declared normals and computing each normalized geometric normal by cross product:
solid tetra
facet normal 0 0 -1
outer loop
vertex 0 0 0
vertex 0 2 0
vertex 2 0 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 0 0
vertex 2 0 0
vertex 0 0 2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 0 0
vertex 0 0 2
vertex 0 2 0
endloop
endfacet
facet normal 1 1 1
outer loop
vertex 2 0 0
vertex 0 2 0
vertex 0 0 2
endloop
endfacet
endsolid tetra
Create one non-indexed mesh named “tetra”. The mesh must have 12 unindexed vertices, four three-vertex groups, normalized geometric normals, and a base bounding box of min (0,0,0), max (2,2,2). Store that box in baseBox before any explosion.

2. Defaults are selected=-1, explode=0, controls.target=(1,1,1), and camera.position=(7,5,7), looking at the target. Provide an explode range input from 0 to 1 with step 0.01. For facet i, displace all three of its vertices by normal[i] multiplied by explode; do not move the mesh object itself. Update positions and mesh bounding volumes after each change. setExplode clamps finite values to [0,1] and ignores non-finite values.

3. Give unselected facets a gray material and the selected facet a yellow material. A canvas click whose ray hits the mesh must select its faceIndex; clicking empty space sets selected to -1. selectFacet accepts only integers from -1 through 3 and ignores other values. Selection must not alter vertex positions.

4. Persist state automatically after selection, explosion, and orbit-control changes in localStorage key “stlFacetLab.v1”. Store JSON with version:1, selected, explode, cameraPosition:[x,y,z], and target:[x,y,z]. On startup, restore a valid saved state before rendering. getState returns this same state shape.

5. A saved state is valid only if version is 1, selected is an integer in [-1,3], explode is finite and in [0,1], both vectors contain exactly three finite numbers, and cameraPosition is at least 1 unit from target. If parsing or any validation fails, ignore the entire saved state and use every default; do not partially restore it.

6. Provide a “Reset” button. reset must remove the storage key and restore selected=-1, explode=0, camera position (7,5,7), target (1,1,1), original vertex positions, and gray materials, then save those defaults. It must not replace the mesh, camera, controls, or baseBox objects.
