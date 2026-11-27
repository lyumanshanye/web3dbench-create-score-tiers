Build a standalone Three.js browser app called “Oblate Planet Tile Foundry.” Use only local Three.js/OrbitControls and procedural colored geometry; make no runtime network requests and load no models, textures, or fonts. Use Y-up world units and numeric tolerance 1e-5. Expose `window.planetFoundry` with `scene`, `camera`, `renderer`, `controls`, `planet`, `tiles`, `sample(i,j)`, `setFlattening(q)`, `setTime(t)`, `step(n)`, `setPlaying(flag)`, `projectTile(k)`, `pick(ndcX,ndcY)`, `getState()`, and `reset()`.

1. Render into an 800×600 canvas. Create a PerspectiveCamera(50,4/3,0.1,200) at (24,18,28), looking at (0,0,0), OrbitControls targeting the origin, and ambient plus directional lighting. Start paused with time 0 and no selection.

2. Build `planet` as an indexed BufferGeometry with 49 longitude columns and 25 latitude rows. For i=0…48 and j=0…24, vertex index j*49+i uses theta=2πi/48, phi=πj/24, and position `(10 sin(phi) cos(theta), 10q cos(phi), 10 sin(phi) sin(theta))`, with default q=0.35. For each j<24 and i<48, let a=j*49+i and b=a+49; append triangles `(a,b,a+1)` and `(a+1,b,b+1)`. Compute vertex normals. `sample(i,j)` returns `{position:[x,y,z], normal:[nx,ny,nz]}`, where the analytic normal is `normalize([x,y/(q*q),z])`.

3. `setFlattening(q)` rebuilds positions and normals without replacing the planet mesh. Accept only finite q in [0.2,0.8]; otherwise ignore the call without changing state. Create six tile groups named `tile-0` through `tile-5` from fixture `[i,j]` pairs `[[0,12],[12,12],[24,12],[36,12],[0,6],[0,18]]`. Place each at its sampled surface position and rotate local +Y onto the sampled normal with `Quaternion.setFromUnitVectors`. Each contains a ConeGeometry(0.35,1.2,4) mesh at local (0,0.6,0). Rebuild tile transforms whenever q changes.

4. At time t seconds, tile k has scale `(1,1+0.25*sin(πt+kπ/3),1)`. `setTime(t)` accepts finite t≥0 and applies it immediately; reject other values. `step(n)` accepts a nonnegative integer and advances exactly n/60 seconds regardless of playing state. `setPlaying` controls only automatic requestAnimationFrame advancement.

5. `projectTile(k)` returns the tile group origin in NDC using the current camera. `pick(ndcX,ndcY)` raycasts only the six cone meshes, selects the nearest hit by tile ID, and returns that ID or null; selection is null on a miss. `getState()` returns `{q,time,playing,selectedId,tileCount,vertexCount,indexCount}`.

6. `reset()` restores q=0.35, time=0, paused playback, null selection, the initial camera and controls target, and all initial geometry and tile transforms.
