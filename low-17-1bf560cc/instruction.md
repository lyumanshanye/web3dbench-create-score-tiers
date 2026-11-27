Build a standalone Three.js browser page called “Lookup School Lab.” Use only local starter dependencies and procedural geometry/materials; make no runtime network requests and load no models, textures, fonts, shaders from files, or physics libraries. Use Y-up world units and numeric tolerance 1e-6.

1. Render an 800×600 canvas with a PerspectiveCamera(50, 800/600, 0.01, 20) at (0,0,3), looking at the origin. Expose `window.schoolLab` with `scene`, `camera`, `mesh`, `positions`, `previousPositions`, `lookupSize`, `steps`, `selected`, `step(count)`, `reset()`, `setPlaying(boolean)`, and `pick(ndcX,ndcY)`. Store positions and previousPositions as 26 THREE.Vector3 objects.

2. Create one THREE.InstancedMesh named `school` using a 0.04×0.04×0.12 BoxGeometry and 26 instances. Add an InstancedBufferAttribute named `lookup`, with itemSize 2. Let `lookupSize=ceil(sqrt(26))=6`; for instance i, col=i%6 and row=floor(i/6), and set lookup to ((col+0.5)/6,(row+0.5)/6). Use identity instance scales and a solid-color material.

3. Define h=1/60 and initial velocity v0=(0.12+0.01*col,0.08-0.01*row,0.02*(col-row)). Initialize p=((col-2.5)*0.25,(2.5-row)*0.25,0), positions[i]=p, and previousPositions[i]=p-v0*h. Set steps=0, selected=null, and playing=false. Initialize every instance matrix from the position and orientation rules below.

4. `step(count)` advances the deterministic Verlet recurrence count times: d=positions[i]-previousPositions[i], next=positions[i]+0.98*d+a*h*h with constant a=(0,-0.1,0.05); then previousPositions[i]=old positions[i], positions[i]=next. After all substeps, increment steps by count and update matrices. For each instance, z=normalize(d), x=normalize(cross((0,1,0),z)), except use cross((1,0,0),z) when abs(z.y)>0.999, and y=cross(z,x). The matrix basis columns are x,y,z and its translation is positions[i].

5. count must be an integer from 1 through 600; otherwise throw RangeError without changing state. While playing, each animation frame performs exactly step(1); paused rendering performs no simulation. `reset()` restores every initial position, previous position, matrix, color, steps=0, selected=null, and playing=false.

6. Color unselected instances blue (#3388ff) and the selected instance red (#ff3333). `pick(ndcX,ndcY)` raycasts from the camera using normalized device coordinates, selects the nearest hit instanceId, returns that integer, and returns null with selected=null on a miss. Picking must not advance simulation. Include Step, Play/Pause, and Reset buttons calling step(1), toggling play, and reset respectively.
