Build a standalone Three.js browser app called “Meridian Packet Switchyard.” Use only local Three.js/OrbitControls code, procedural geometry, solid-color materials, and ordinary DOM controls. Make no runtime network requests and load no textures, models, fonts, or data files. Use Y-up world units and numeric tolerance 1e-6.

1. Create a sphere named `earth` of radius 4 centered at the origin, plus a perspective camera initially at `(0,6,14)` looking at the origin. Provide OrbitControls, ambient and directional lighting, and a canvas that resizes with its container. Do not autorotate the earth. Expose `window.packetLab` with `scene`, `camera`, `earth`, `routes`, `tick`, `playing`, `selectedId`, `step(count)`, `reset()`, and `getState()`.

2. Convert latitude/longitude at radius `r` using `phi=lat*Math.PI/180`, `theta=(lng+90)*Math.PI/180`, and `(x,y,z)=(r*cos(phi)*sin(theta), r*sin(phi), r*cos(phi)*cos(theta))`. Create these routes in order: A `(0,-90)` to `(0,0)`; B `(90,0)` to `(0,90)`; C `(0,0)` to `(45,90)`. Give every route source and destination sphere markers of radius 0.09 at `r=4.02`, with IDs such as `A-src` and `A-des`.

3. For each route, let `S` and `D` be endpoint vectors at radius 4, `M=(S+D)/2`, and `H=5+0.25*S.distanceTo(D)`. Set `mid=M.clone().setLength(H)`. Construct `C1=S.clone().add(mid).setLength(H)` and `C2=D.clone().add(mid).setLength(H)`, then use `THREE.CubicBezierCurve3(S,C1,C2,D)`. Store the curve on its route and add a static line containing exactly the 65 points from `curve.getPoints(64)`.

4. Start paused at tick 0. Each route has a mover sphere of radius 0.12. At integer tick `n`, route index `i` uses `t=((n*0.005+i*0.2)%1)` and its mover position is `curve.getPoint(t)`. Each route also has a 12-vertex trail whose vertex `j=0..11` is `curve.getPoint(Math.max(0,t-j*0.01))`. `step(count)` advances exactly `count` ticks and updates movers and trails immediately; while playing, advance one tick per rendered frame, and while paused advance none.

5. Provide Play, Pause, Step, and Reset buttons. Clicking a route's source marker using Three.js raycasting sets `selectedId` to that route ID and displays its ID and current `t` in a DOM readout. Reset sets tick 0, paused state, and `selectedId=null`, restores all movers and trails, clears the readout, and leaves the camera unchanged.

6. `getState()` returns `{tick,playing,selectedId,phases}` with phases in A,B,C order. `step(count)` accepts only integers from 0 through 10000 inclusive; any other input throws `RangeError` without changing tick, playing, selection, movers, or trails.
