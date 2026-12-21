import {
  BODY_SLOTS,
  DEFAULT_AVATAR,
  applyAvatarAppearance
} from "./chunk-HPZGZVXU.js";

// larpblox_v8/clothing-preview.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
var source = new GLTFLoader().loadAsync("./r6_roblox_noob_animated.glb");
var cache = /* @__PURE__ */ new Map();
var queue = Promise.resolve();
function renderAvatarPreview(target, key, appearance) {
  if (cache.has(key)) {
    target.src = cache.get(key);
    return Promise.resolve();
  }
  queue = queue.catch(() => {
  }).then(async () => {
    if (cache.has(key)) {
      target.src = cache.get(key);
      return;
    }
    const gltf = await source;
    const model = clone(gltf.scene);
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 5.1 / bounds.getSize(new THREE.Vector3()).y;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    await applyAvatarAppearance(model, appearance);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(16777215, 14868434, 2));
    const sunlight = new THREE.DirectionalLight(16777215, 2);
    sunlight.position.set(-4, 9, 8);
    scene.add(sunlight, model);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(6.2, 5.5, 12.5);
    camera.lookAt(0, 2.45, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(280, 280);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(16777215, 0);
    renderer.render(scene, camera);
    const image = renderer.domElement.toDataURL("image/png");
    cache.set(key, image);
    target.src = image;
    renderer.dispose();
    model.traverse((object) => {
      if (object.isMesh) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of materials) material?.dispose?.();
      }
    });
  });
  return queue;
}
function previewAvatar(overrides = {}) {
  return {
    ...DEFAULT_AVATAR,
    face: "default",
    hat: null,
    shirt: null,
    pants: null,
    tshirt: null,
    ...overrides,
    colors: Object.fromEntries(Object.keys(DEFAULT_AVATAR.colors).map((part) => [part, "#CFCFCF"]))
  };
}
function renderClothingPreview(target, item) {
  const key = `${item.kind}:${item.url}`;
  return renderAvatarPreview(target, key, previewAvatar({
    shirt: item.kind === "shirt" ? item.url : null,
    pants: item.kind === "pants" ? item.url : null,
    tshirt: item.kind === "tshirt" ? item.url : null
  }));
}
function renderBodyBundlePreview(target, bundleId) {
  return renderAvatarPreview(target, `bundle:${bundleId}`, previewAvatar({ bodyBundle: bundleId }));
}
function renderBodyPartPreview(target, slot, bundleId = null) {
  const bodyParts = Object.fromEntries(BODY_SLOTS.map((part) => [part, part === slot ? bundleId : null]));
  const key = `body-part:${slot}:${bundleId || "default"}`;
  return renderAvatarPreview(target, key, previewAvatar({ bodyParts }));
}

export {
  renderClothingPreview,
  renderBodyBundlePreview,
  renderBodyPartPreview
};
