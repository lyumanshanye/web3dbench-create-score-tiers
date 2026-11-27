Build a standalone Three.js browser app called “Volume Sequence Lab.” Use only local starter dependencies and procedural geometry/materials; make no runtime network requests and load no models, textures, fonts, data files, or animation libraries. Use Y-up world units and numeric tolerance 1e-5. Expose `window.volumeSequence` with `scene`, `camera`, `controls`, `voxels`, `play()`, `pause()`, `seek(ms)`, `setThreshold(value)`, `reset()`, and `getState()`.

1. Create a perspective camera at (4,3,5) looking at the origin, OrbitControls, ambient and directional lighting, and eight separate unit BoxGeometry meshes named `voxel-0` through `voxel-7`. For index n, set x=(n%2?1:-1), y=(Math.floor(n/2)%2?1:-1), z=(Math.floor(n/4)?1:-1). Keep these positions fixed. Store the meshes in `voxels` in index order.

2. Use inline frame arrays A=[0,1,2,3,4,5,6,7].map(v=>v/7) and B=[7,6,5,4,3,2,1,0].map(v=>v/7). The transition duration is 1200 ms and exponent is 2. At time t, define u=Math.pow(Math.min(1,Math.max(0,t/1200)),2) and value[n]=A[n]*(1-u)+B[n]*u. Set every voxel’s uniform scale to s=0.2+0.4*value[n], and set `visible` exactly when value[n] >= threshold. The initial threshold is 0.5.

3. Provide Play/Pause, Restart, and Reset buttons plus a numeric threshold input. Playback uses elapsed real time from the current displayed time; Pause freezes it. Restart seeks to 0 and starts playback without clearing the completion counter. Calling Play at 1200 ms does nothing. `seek(ms)` pauses, clamps finite input to [0,1200], updates all values/scales/visibility, and sets completed only when the result is 1200; seeking does not change the completion counter.

4. During playback, crossing or reaching 1200 ms must clamp time to 1200, stop playback, set completed=true, and increment completionCount exactly once. Further render frames must not increment it again. `getState()` must return `{time,playing,completed,completionCount,threshold,values}`, where values is a new eight-number array.

5. Ignore non-finite or negative seek inputs and non-finite threshold inputs without changing state. Clamp finite thresholds to [0,1], immediately recompute visibility, and leave animation time unchanged. Threshold equality is visible.

6. Reset stops playback, restores time=0, threshold=0.5, completed=false, completionCount=0, the initial camera position/target, and all initial voxel transforms and visibility. It must not recreate the scene or voxel objects. Display the current time, threshold, and completion count as text.
