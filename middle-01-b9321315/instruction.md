Build a standalone Three.js browser app called “Scene Graph Traversal Lab.” Use only local starter dependencies and procedural geometry; make no runtime network requests. Use Y-up world units, XYZ Euler order, degrees at the API boundary, and numeric tolerance 1e-5. Expose `window.traversalLab` with `scene`, `camera`, `renderer`, `controls`, `nodes`, `meshes`, `setLocal(id,patch)`, `setVisible(id,visible)`, `worldPoint(id,local)`, `localPoint(id,world)`, `getRenderItems()`, `project(id)`, `pick(ndcX,ndcY)`, `getState()`, and `reset()`.

1. Render into an 800×600 canvas with ambient and directional lighting. Create a PerspectiveCamera with FOV 50, aspect 4/3, near 0.1, far 100, position (6,5,8), looking at (0,1,0), plus OrbitControls targeting (0,1,0). Add a 12×12 grid at y=0.

2. Build this exact hierarchy and preorder: `root` at identity; its child `carrier` at position (2,0,0), rotation (0,30,0) degrees; carrier's first child mesh `crate` at (-1,0.5,0), using BoxGeometry(1,1,1); carrier's second child group `boom` at (0,2,0), rotation (0,0,45) degrees; boom's first child mesh `sensor` at (1,0,0), using BoxGeometry(0.4,0.4,0.4); boom's second child mesh `ghost` at (0,1,0), using SphereGeometry(0.3,16,12). All unmentioned rotations are zero and scales are (1,1,1). Every object must have its stated ID as its `name`.

3. Update all world matrices before every query. `worldPoint` transforms a local three-component point by the named object's world matrix; `localPoint` applies its inverse. `setLocal` accepts partial `position`, `rotationDegrees`, and `scale` arrays. Reject the entire patch without changes if any number is non-finite or any scale component is not greater than zero. `getRenderItems()` returns mesh IDs in depth-first preorder, initially exactly `["crate","sensor","ghost"]`.

4. `setVisible` changes only the named object's visibility. A mesh is renderable only when it and every ancestor are visible; hiding a subtree must not prevent world-matrix queries. Thus hiding `boom` yields `["crate"]`, and hiding `carrier` yields `[]`.

5. `project(id)` returns the world origin's NDC `[x,y,z]` using the current camera. `pick` raycasts only currently renderable meshes and returns the nearest mesh ID or null; it must never return an invisible mesh. `getState()` returns serializable local transforms, visibility, render-item IDs, and the latest picked ID.

6. `reset()` restores the complete fixture, all visibilities, camera and controls target, and clears the latest picked ID. Queries must be deterministic and must not depend on frame timing.
