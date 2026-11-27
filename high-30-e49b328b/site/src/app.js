import * as THREE from '../vendor/three.module.js';

const canvas = document.getElementById('lab-canvas');
const WIDTH = 800;
const HEIGHT = 600;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(WIDTH, HEIGHT, false);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111830);

const camera = new THREE.PerspectiveCamera(50, 4 / 3, 0.1, 100);
const cameras = {
  front: { position: new THREE.Vector3(0, 0, 12), name: 'front' },
  oblique: { position: new THREE.Vector3(6, 3, 10), name: 'oblique' },
};
let cameraName = 'front';

const ambient = new THREE.AmbientLight(0xffffff, 1.4);
const directional = new THREE.DirectionalLight(0xffffff, 2.5);
directional.position.set(2, 5, 6);
scene.add(ambient, directional);

const card = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 2.25, 0.1),
  new THREE.MeshStandardMaterial({ color: 0xf4b942, roughness: 0.42, metalness: 0.05 }),
);
card.name = 'card';
card.position.set(0, -1, 0);
scene.add(card);

const bandMaterial = new THREE.MeshStandardMaterial({ color: 0x3ed6b0, roughness: 0.5 });
let band = new THREE.Mesh(new THREE.BufferGeometry(), bandMaterial);
band.name = 'band';
scene.add(band);

const A = new THREE.Vector3(0, 3, 0);
let curve = null;
let dragging = false;
let hover = false;
let grabOffset = new THREE.Vector3();

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const intersection = new THREE.Vector3();

function setCursor() {
  canvas.style.cursor = dragging ? 'grabbing' : hover ? 'grab' : 'default';
}

function getControlPoints() {
  const T = card.position.clone().add(new THREE.Vector3(0, 1.125, 0));
  return [
    A.clone(),
    A.clone().lerp(T, 1 / 3).add(new THREE.Vector3(0, -0.35, 0)),
    A.clone().lerp(T, 2 / 3).add(new THREE.Vector3(0, -0.35, 0)),
    T,
  ];
}

function rebuildBand() {
  curve = new THREE.CatmullRomCurve3(getControlPoints(), false, 'chordal');
  if (window.lanyardLab) window.lanyardLab.curve = curve;
  band.geometry.dispose();
  band.geometry = new THREE.TubeGeometry(curve, 32, 0.06, 6, false);
  updateReadouts();
}

function setCamera(name) {
  if (name !== 'front' && name !== 'oblique') return false;
  cameraName = name;
  camera.position.copy(cameras[name].position);
  camera.up.set(0, 1, 0);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld(true);
  rebuildBand();
  return true;
}

function pick(ndcX, ndcY) {
  pointer.set(ndcX, ndcY);
  raycaster.setFromCamera(pointer, camera);
  return raycaster.intersectObject(card, false).length > 0;
}

function projectCardCenter() {
  const projected = card.position.clone().project(camera);
  return { x: projected.x, y: projected.y, z: projected.z };
}

function rayOnDragPlane(ndcX, ndcY) {
  pointer.set(ndcX, ndcY);
  raycaster.setFromCamera(pointer, camera);
  return raycaster.ray.intersectPlane(dragPlane, intersection) ? intersection : null;
}

function beginDrag(ndcX, ndcY) {
  pointer.set(ndcX, ndcY);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(card, false);
  if (hits.length === 0) return false;
  dragging = true;
  grabOffset = hits[0].point.clone().sub(card.position);
  setCursor();
  updateReadouts();
  return true;
}

function moveDrag(ndcX, ndcY) {
  if (!dragging) return;
  const hit = rayOnDragPlane(ndcX, ndcY);
  if (!hit) return;
  const desired = hit.clone().sub(grabOffset);
  const x = THREE.MathUtils.clamp(desired.x, -3, 3);
  const y = THREE.MathUtils.clamp(desired.y, -2.5, 1.5);
  card.position.set(x, y, 0);
  updateHover(ndcX, ndcY);
  rebuildBand();
}

function endDrag() {
  dragging = false;
  setCursor();
  updateReadouts();
}

function reset() {
  endDrag();
  hover = false;
  grabOffset = new THREE.Vector3();
  card.position.set(0, -1, 0);
  setCamera('front');
  setCursor();
  updateReadouts();
}

function updateHover(ndcX, ndcY) {
  hover = pick(ndcX, ndcY);
  setCursor();
}

function canvasNdc(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
    y: -((event.clientY - rect.top) / rect.height) * 2 + 1,
  };
}

const readoutCamera = document.getElementById('readout-camera');
const readoutCard = document.getElementById('readout-card');
const readoutDragging = document.getElementById('readout-dragging');
const readoutNdc = document.getElementById('readout-ndc');
const fmt = (vector) => `(${vector.x.toFixed(3)}, ${vector.y.toFixed(3)}, ${vector.z.toFixed(3)})`;

function updateReadouts() {
  const ndc = projectCardCenter();
  readoutCamera.textContent = cameraName;
  readoutCard.textContent = fmt(card.position);
  readoutDragging.textContent = String(dragging);
  readoutNdc.textContent = `(${ndc.x.toFixed(4)}, ${ndc.y.toFixed(4)}, ${ndc.z.toFixed(4)})`;
}

function getState() {
  return {
    cameraName,
    cameraPosition: camera.position.clone(),
    cardPosition: card.position.clone(),
    dragging,
    hover,
    grabOffset: grabOffset.clone(),
    controlPoints: getControlPoints(),
  };
}

document.getElementById('front').addEventListener('click', () => setCamera('front'));
document.getElementById('oblique').addEventListener('click', () => setCamera('oblique'));
document.getElementById('reset').addEventListener('click', reset);

canvas.addEventListener('pointerdown', (event) => {
  const ndc = canvasNdc(event);
  if (beginDrag(ndc.x, ndc.y)) {
    canvas.setPointerCapture(event.pointerId);
    event.preventDefault();
  }
});
canvas.addEventListener('pointermove', (event) => {
  const ndc = canvasNdc(event);
  if (dragging) {
    moveDrag(ndc.x, ndc.y);
  } else {
    updateHover(ndc.x, ndc.y);
    updateReadouts();
  }
});
canvas.addEventListener('pointerup', (event) => {
  if (!dragging) return;
  endDrag();
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  const ndc = canvasNdc(event);
  updateHover(ndc.x, ndc.y);
  updateReadouts();
});
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', () => {
  if (dragging) return;
  hover = false;
  setCursor();
  updateReadouts();
});

renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});

setCamera('front');

window.lanyardLab = {
  scene,
  camera,
  card,
  band,
  curve,
  setCamera,
  reset,
  pick,
  projectCardCenter,
  beginDrag,
  moveDrag,
  endDrag,
  getState,
};
