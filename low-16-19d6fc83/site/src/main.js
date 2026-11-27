import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { castOccupancy, createSourceBoxGeometry, DIMENSIONS } from './occupancy.js';

const canvas = document.getElementById('viewport');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x17191d);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
const INITIAL_CAMERA = new THREE.Vector3(10, 8, 12);
const CAMERA_DIRECTION = INITIAL_CAMERA.clone().normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.5);
const homeCamera = new THREE.Vector3().copy(INITIAL_CAMERA);
const currentHome = new THREE.Vector3().copy(INITIAL_CAMERA);
fitHomeCamera();
camera.position.copy(homeCamera);
camera.lookAt(0, 0, 0);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.12;
controls.autoRotate = false;
controls.minDistance = 4;
controls.maxDistance = 40;

scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3f49, 1.8));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
keyLight.position.set(8, 14, 10);
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0x9ab7d9, 0.7);
fillLight.position.set(-10, -4, -8);
scene.add(fillLight);

// The source box is shown as a wireframe and drives all raycast classification.
const sourceGeometry = createSourceBoxGeometry();
const sourceBox = new THREE.Mesh(
  sourceGeometry,
  new THREE.MeshBasicMaterial({
    color: 0xcbd3dc,
    wireframe: true,
    transparent: true,
    opacity: 0.45
  })
);
// The box is classified by rays only; its edges are drawn by sourceOutline.
sourceBox.name = 'sourceBox';
scene.add(sourceBox);

const occupancy = castOccupancy(sourceBox);

const cellGeometry = new THREE.BoxGeometry(0.9, 0.9, 0.9);
const voxelMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
let voxelMesh = new THREE.InstancedMesh(cellGeometry, voxelMaterial, occupancy.length);
voxelMesh.name = 'voxels';
voxelMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
voxelMesh.instanceColor = new THREE.InstancedBufferAttribute(
  new Float32Array(occupancy.length * 3).fill(1),
  3
);
voxelMesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
scene.add(voxelMesh);

const highlight = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(0.98, 0.98, 0.98)),
  new THREE.LineBasicMaterial({ color: 0xffffff })
);
highlight.visible = false;
scene.add(highlight);

const state = { mode: 'surface', clip: 5, selected: null, voxelCount: 0 };
let visible = [];
const listeners = new Set();

function isValidMode(mode) {
  return mode === 'surface' || mode === 'solid';
}

function isValidClip(clip) {
  return Number.isInteger(clip) && clip >= 0 && clip <= 5;
}

function computeVisible() {
  return occupancy
    .filter(({ index, inside, onShell }) => {
      if (index[0] > state.clip) return false;
      return state.mode === 'solid' ? inside : inside && onShell;
    })
    .sort((a, b) =>
      a.index[0] - b.index[0] || a.index[1] - b.index[1] || a.index[2] - b.index[2]
    );
}

function clearSelection() {
  state.selected = null;
  highlight.visible = false;
}

const instanceMatrix = new THREE.Matrix4();
const instanceColor = new THREE.Color();

function rebuild() {
  visible = computeVisible();
  voxelMesh.count = visible.length;
  visible.forEach((record, i) => {
    const [cx, cy, cz] = record.center;
    instanceMatrix.makeTranslation(cx, cy, cz);
    voxelMesh.setMatrixAt(i, instanceMatrix);
    const [r, g, b] = record.color;
    instanceColor.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
    voxelMesh.instanceColor.setXYZ(i, instanceColor.r, instanceColor.g, instanceColor.b);
  });
  voxelMesh.instanceMatrix.needsUpdate = true;
  voxelMesh.instanceColor.needsUpdate = true;
  voxelMesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
  state.voxelCount = visible.length;
  clearSelection();
  syncUI();
  for (const listener of listeners) listener();
}

function syncUI() {
  document.getElementById('clip-value').textContent = String(state.clip);
  document.getElementById('stat-mode').textContent = state.mode;
  document.getElementById('stat-clip').textContent = String(state.clip);
  document.getElementById('stat-count').textContent = String(state.voxelCount);
  document.getElementById('stat-selected').textContent = state.selected ?? 'none';
  document.getElementById('clip').value = String(state.clip);
  for (const button of document.querySelectorAll('[data-mode]')) {
    const active = button.dataset.mode === state.mode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
}

function setMode(mode) {
  if (!isValidMode(mode)) throw new RangeError(`Invalid mode: ${String(mode)}`);
  state.mode = mode;
  rebuild();
}

function setClip(clip) {
  if (!isValidClip(clip)) throw new RangeError(`Invalid clip: ${String(clip)}`);
  state.clip = clip;
  rebuild();
}

function reset() {
  state.mode = 'surface';
  state.clip = 5;
  camera.up.set(0, 1, 0);
  settleAtInitialView();
  rebuild();
}

// OrbitControls may still be applying damped motion after a drag. Temporarily
// disable damping while resetting so the camera and target settle exactly.
function settleAtInitialView() {
  const damping = controls.enableDamping;
  controls.enableDamping = false;
  camera.position.copy(homeCamera);
  controls.target.set(0, 0, 0);
  camera.lookAt(controls.target);
  controls.update();
  controls.enableDamping = damping;
  camera.position.copy(homeCamera);
  controls.target.set(0, 0, 0);
  camera.lookAt(controls.target);
  camera.updateMatrixWorld(true);
}

function getVoxels() {
  return visible.map(({ index, center, color }) => ({
    index: [...index],
    center: [...center],
    color: [...color]
  }));
}

function exportJSON() {
  return {
    dimensions: [...DIMENSIONS],
    mode: state.mode,
    clip: state.clip,
    voxels: getVoxels()
  };
}

function selectAt(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const pointer = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObject(voxelMesh, false)[0];
  if (!hit || hit.instanceId == null) {
    clearSelection();
    syncUI();
    return;
  }
  const record = visible[hit.instanceId];
  if (!record) return;
  state.selected = record.index.join(',');
  highlight.position.set(...record.center);
  highlight.visible = true;
  syncUI();
}

// Picking fires only for a press/release that did not become an orbit drag.
let pointerDown = null;
canvas.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  pointerDown = { x: event.clientX, y: event.clientY, id: event.pointerId };
});
canvas.addEventListener('pointerup', (event) => {
  if (!pointerDown || event.pointerId !== pointerDown.id) return;
  const moved = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
  pointerDown = null;
  if (moved > 5) return;
  selectAt(event.clientX, event.clientY);
});
canvas.addEventListener('pointercancel', () => {
  pointerDown = null;
});

document.querySelectorAll('[data-mode]').forEach((button) => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
});
document.getElementById('clip').addEventListener('input', (event) => {
  setClip(Number(event.target.value));
});
document.getElementById('reset').addEventListener('click', reset);

function fitHomeCamera() {
  const width = Math.max(canvas.clientWidth, 1);
  const height = Math.max(canvas.clientHeight, 1);
  const verticalFov = THREE.MathUtils.degToRad(camera.fov);
  const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * (width / height));
  const radius = 4.6;
  const fitDistance =
    radius / Math.sin(verticalFov / 2) + radius / Math.sin(horizontalFov / 2);
  homeCamera.copy(CAMERA_DIRECTION).multiplyScalar(
    Math.max(INITIAL_CAMERA.length(), fitDistance)
  );
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(height, 1);
  camera.updateProjectionMatrix();

  // Keep the bench framed while preserving the initial viewing direction.
  const previousHome = currentHome.clone();
  const atHome =
    camera.position.distanceTo(previousHome) < 0.001 * previousHome.length();
  fitHomeCamera();
  currentHome.copy(homeCamera);
  if (atHome) {
    camera.position.copy(homeCamera);
    camera.lookAt(controls.target);
    camera.updateMatrixWorld(true);
  }
}
window.addEventListener('resize', resize);

function frame() {
  controls.update();
  camera.updateMatrixWorld();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

window.voxelBench = {
  state,
  scene,
  camera,
  controls,
  canvas,
  setMode,
  setClip,
  reset,
  getVoxels,
  exportJSON,
  occupancy,
  sourceBox,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
};

controls.update();
camera.updateMatrixWorld(true);
rebuild();
frame();
