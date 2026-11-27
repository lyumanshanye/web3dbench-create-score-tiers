Build a standalone Three.js browser app called “Hex Prism Foundry.” Use only local Three.js/OrbitControls and procedural geometry; make no runtime network requests and load no models, textures, or fonts. Use Y-up world units and numeric tolerance 1e-5. Expose `window.hexFoundry` with `scene`, `camera`, `renderer`, `controls`, `root`, `cells`, `marker`, `setScale(k)`, `setTime(t)`, `step(n)`, `setPlaying(flag)`, `pick(ndcX,ndcY)`, `getState()`, and `reset()`.

1. Render into an 800×600 canvas. Create a PerspectiveCamera(45, 4/3, 0.1, 200) at (18,22,26), looking at (0,3,0), OrbitControls targeting (0,3,0), ambient and directional lighting, and a 40×40 ground plane at y=0. Put all prisms in a THREE.Group named `hexRoot` with identity transform.

2. Use this inline fixture in order: `[{id:"hex-0",q:0,r:0,value:80},{id:"hex-1",q:1,r:0,value:40},{id:"hex-2",q:0,r:1,value:20},{id:"hex-3",q:-1,r:1,value:10},{id:"hex-4",q:-1,r:0,value:60},{id:"hex-5",q:0,r:-1,value:30},{id:"hex-6",q:1,r:-1,value:15}]`. For radius R=2, place each cell at x=R√3(q+r/2), z=1.5Rr. Its height is h=value*k/10, where k initially equals 1. Build a closed CylinderGeometry(R,R,h,6,1,false), rotate the mesh π/6 around Y, and position it at (x,h/2,z). Give each mesh its fixture ID as `name` and store `value`, `q`, `r`, and `height` in `userData`.

3. `setScale(k)` accepts finite values from 0.25 through 3 inclusive, rebuilds or replaces every prism geometry using the formula above, updates each mesh’s Y position and `userData.height`, and preserves XZ positions, selection, and time. Ignore invalid or out-of-range input without changing state.

4. `pick(ndcX,ndcY)` raycasts recursively against the prism meshes, selects the nearest hit or null on a miss, and returns that ID or null. Selection must set the chosen material’s emissive to 0x224488 and restore every other prism’s emissive to 0x000000. Initially select `hex-0`.

5. Add a SphereGeometry(0.3,16,12) marker named `orbitMarker`. At time t seconds, its selected-cell center is (x,z), its selected height is h, a=2π(t mod 4)/4, and its position is (x+2.5cos(a),h+0.5,z+2.5sin(a)). `setTime(t)` accepts finite t≥0 and updates immediately; ignore other values. `step(n)` advances exactly n/60 seconds only while playing, for integer n from 0 through 600. Start paused at t=0.

6. `getState()` returns scale, time, playing, selectedId, each cell’s position and height, and markerPosition. `reset()` restores scale 1, time 0, paused playback, selection `hex-0`, all prism geometry and materials, the marker, and the initial camera and controls target.
