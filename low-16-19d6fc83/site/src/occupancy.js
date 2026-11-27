import * as THREE from 'three';

export const DIMENSIONS = [6, 4, 4];

export function cellCenter(x, y, z) {
  return [x - 2.5, y - 1.5, z - 1.5];
}

export function cellColor(x, y, z) {
  return [40 + 30 * x, 40 + 40 * y, 40 + 60 * z];
}

/**
 * Closed 6 x 4 x 4 box with every triangle wound counter-clockwise when seen
 * from outside. Three.js's indexed BoxGeometry has inconsistent winding
 * between opposite faces, which defeats front-face ray parity.
 */
export function createSourceBoxGeometry() {
  // Quads in order: +X, -X, +Y, -Y, +Z, -Z. Each table has a fixed winding
  // that is counter-clockwise from the outside.
  const quads = [
    [[3, -2, 2], [3, -2, -2], [3, 2, -2], [3, 2, 2]],
    [[-3, -2, -2], [-3, -2, 2], [-3, 2, 2], [-3, 2, -2]],
    [[-3, 2, 2], [3, 2, 2], [3, 2, -2], [-3, 2, -2]],
    [[-3, -2, -2], [3, -2, -2], [3, -2, 2], [-3, -2, 2]],
    [[-3, -2, 2], [3, -2, 2], [3, 2, 2], [-3, 2, 2]],
    [[3, -2, -2], [-3, -2, -2], [-3, 2, -2], [3, 2, -2]]
  ];
  const positions = [];
  for (const [a, b, c, d] of quads) positions.push(...a, ...b, ...c, ...a, ...c, ...d);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Cast rays at every cell center from both directions of each axis against
 * the source triangle mesh. A point inside a closed mesh is hit an odd number
 * of times from each side (parity rule / one-sided winding).
 */
export function castOccupancy(sourceMesh) {
  sourceMesh.updateWorldMatrix(true, false);
  sourceMesh.geometry.dispose();
  const raycaster = new THREE.Raycaster();
  const axes = [
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, 0, 1)
  ];
  for (const direction of axes) {
    direction.applyQuaternion(sourceMesh.quaternion).normalize();
  }

  const records = [];
  for (let x = 0; x < DIMENSIONS[0]; x += 1) {
    for (let y = 0; y < DIMENSIONS[1]; y += 1) {
      for (let z = 0; z < DIMENSIONS[2]; z += 1) {
        const center = new THREE.Vector3(...cellCenter(x, y, z));
        let inside = true;
        for (const direction of axes) {
          const positiveHits = castToward(raycaster, sourceMesh, direction, center);
          const negativeHits = castToward(raycaster, sourceMesh, direction.clone().negate(), center);
          if (positiveHits % 2 !== 1 || negativeHits % 2 !== 1) {
            inside = false;
            break;
          }
        }
        const onShell =
          x === 0 || x === DIMENSIONS[0] - 1 ||
          y === 0 || y === DIMENSIONS[1] - 1 ||
          z === 0 || z === DIMENSIONS[2] - 1;
        records.push({
          index: [x, y, z],
          center: cellCenter(x, y, z),
          color: cellColor(x, y, z),
          inside,
          onShell
        });
      }
    }
  }
  return records;
}

function castToward(raycaster, mesh, direction, center) {
  const origin = center.clone().addScaledVector(direction, -12);
  raycaster.set(origin, direction);
  raycaster.far = 12 + 1e-6;
  return raycaster.intersectObject(mesh, false).length;
}
