import {
  DEFAULT_AVATAR,
  applyAvatarAppearance,
  normalizeAvatar
} from "./chunk-HPZGZVXU.js";
import {
  sharedJson
} from "./chunk-F6VRFQJT.js";

// larpblox_v8/game-friend-avatar.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var previewPromise;
var renderQueue = Promise.resolve();
function fallbackFriendAvatar(input) {
  const { colors, hat } = normalizeAvatar(input || DEFAULT_AVATAR);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 80">
    <rect x="18" y="4" width="12" height="16" rx="2" fill="${colors.Head_01}"/>
    <rect x="11" y="21" width="26" height="29" rx="2" fill="${colors.Torso_00}"/>
    <rect x="2" y="22" width="9" height="29" rx="2" fill="${colors["Left Arm_02"]}"/>
    <rect x="37" y="22" width="9" height="29" rx="2" fill="${colors["Right Arm_03"]}"/>
    <rect x="12" y="50" width="11" height="27" rx="1" fill="${colors["Left Leg_04"]}"/>
    <rect x="25" y="50" width="11" height="27" rx="1" fill="${colors["Right Leg_05"]}"/>
    <circle cx="21" cy="11" r="1" fill="#272727"/><circle cx="27" cy="11" r="1" fill="#272727"/>
    <path d="M21 15q3 3 6 0" fill="none" stroke="#272727" stroke-width="1"/>
    ${hat ? '<path d="M15 5q9-9 18 0v2H15Z" fill="#242424"/>' : ""}
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
async function preview() {
  if (!previewPromise) previewPromise = (async () => {
    const { scene: model, animations } = await new GLTFLoader().loadAsync("r6_roblox_noob_animated.glb");
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const factor = 5.1 / bounds.getSize(new THREE.Vector3()).y;
    model.scale.setScalar(factor);
    model.position.set(-center.x * factor, -bounds.min.y * factor, -center.z * factor);
    const idle = animations.find((clip) => clip.name.includes("Idle") && !clip.name.includes("Idle2"));
    if (idle) {
      const mixer = new THREE.AnimationMixer(model);
      mixer.clipAction(idle).play();
      mixer.setTime(0.15);
    }
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(16777215, 14868434, 2));
    const sunlight = new THREE.DirectionalLight(16777215, 2.1);
    sunlight.position.set(-4, 9, 8);
    scene.add(sunlight, model);
    const fullCamera = new THREE.PerspectiveCamera(34, 0.72, 0.1, 100);
    fullCamera.position.set(6.2, 5.5, 12.5);
    fullCamera.lookAt(0, 2.45, 0);
    const portraitCamera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    portraitCamera.position.set(4.2, 4.8, 8.2);
    portraitCamera.lookAt(0, 3.8, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(16777215, 0);
    return { model, scene, fullCamera, portraitCamera, renderer };
  })().catch((error) => {
    previewPromise = null;
    throw error;
  });
  return previewPromise;
}
async function renderFriendAvatar(username, appearance, portrait = false) {
  let avatar = appearance;
  if (!avatar) {
    try {
      avatar = (await sharedJson(`/api/public-avatar/${encodeURIComponent(username)}`, 12e4)).avatar;
    } catch {
    }
  }
  const task = renderQueue.then(async () => {
    const { model, scene, fullCamera, portraitCamera, renderer } = await preview();
    await applyAvatarAppearance(model, normalizeAvatar(avatar || DEFAULT_AVATAR));
    renderer.setSize(portrait ? 128 : 72, portrait ? 128 : 100, false);
    scene.updateMatrixWorld(true);
    renderer.render(scene, portrait ? portraitCamera : fullCamera);
    return renderer.domElement.toDataURL("image/png");
  });
  renderQueue = task.catch(() => {
  });
  return task;
}

export {
  fallbackFriendAvatar,
  renderFriendAvatar
};
