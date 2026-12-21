import {
  BASEBALL_CAP,
  CATALOG_FACES,
  CATALOG_HATS
} from "./chunk-BBEVJAKD.js";

// larpblox_v8/catalog-model.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
var sourcePromises = /* @__PURE__ */ new Map();
var pngPreviews = /* @__PURE__ */ new Map();
async function hatSource(item) {
  const sourceKey = `${item.id}:${item.model}`;
  if (!sourcePromises.has(sourceKey)) {
    sourcePromises.set(sourceKey, new GLTFLoader().loadAsync(item.model).then((gltf) => {
      const source = gltf.scene;
      if (item.id === "shaggy") {
        source.traverse((object) => {
          if (!object.isMesh || !object.material) return;
          const makeOpaque = (material) => {
            material.transparent = false;
            material.depthWrite = true;
            material.needsUpdate = true;
            return material;
          };
          object.material = Array.isArray(object.material) ? object.material.map(makeOpaque) : makeOpaque(object.material);
        });
      }
      return source;
    }));
  }
  return sourcePromises.get(sourceKey);
}
async function createNormalizedHat(item) {
  const source = (await hatSource(item)).clone(true);
  source.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(source);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const factor = 2.35 / Math.max(size.x, size.z);
  source.scale.setScalar(factor);
  source.position.copy(center).multiplyScalar(-factor);
  const pivot = new THREE.Group();
  pivot.add(source);
  return pivot;
}
async function renderCapPreview(target, { interactive = false, item = BASEBALL_CAP, png = false } = {}) {
  const previewKey = `${item.id}:${item.model}:${target.clientWidth || 75}x${target.clientHeight || 75}`;
  if (png && pngPreviews.has(previewKey)) {
    const image = new Image();
    image.src = pngPreviews.get(previewKey);
    image.alt = `3D preview of ${item.name}`;
    target.replaceChildren(image);
    return;
  }
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(16777215, 13687008, 2.1));
  const light = new THREE.DirectionalLight(16777215, 2.4);
  light.position.set(-4, 7, 7);
  scene.add(light);
  scene.add(await createNormalizedHat(item));
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(2.2, 1.5, 3.5);
  camera.lookAt(0, 0, 0);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(16777215, 0);
  renderer.domElement.setAttribute("aria-label", `3D preview of ${item.name}`);
  if (png) {
    const width = Math.max(1, target.clientWidth || 75);
    const height = Math.max(1, target.clientHeight || 75);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
    const image = new Image();
    image.src = renderer.domElement.toDataURL("image/png");
    image.alt = `3D preview of ${item.name}`;
    pngPreviews.set(previewKey, image.src);
    renderer.forceContextLoss();
    renderer.dispose();
    target.replaceChildren(image);
    return;
  }
  target.replaceChildren(renderer.domElement);
  const draw = () => renderer.render(scene, camera);
  const resize = () => {
    const width = Math.max(1, target.clientWidth);
    const height = Math.max(1, target.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(target);
  if (interactive) {
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 3;
    controls.maxDistance = 10;
    controls.addEventListener("change", draw);
    renderer.domElement.style.cursor = "grab";
  } else {
    renderer.domElement.style.pointerEvents = "none";
  }
  resize();
}

// larpblox_v8/avatar-appearance.js
import * as THREE3 from "three";

// larpblox_v8/avatar-clothing.js
import * as THREE2 from "three";
var WIDTH = 585;
var HEIGHT = 559;
var TORSO = {
  top: [231, 8, 128, 64],
  left: [165, 74, 64, 128],
  front: [231, 74, 128, 128],
  right: [361, 74, 64, 128],
  back: [427, 74, 128, 128],
  bottom: [231, 204, 128, 64]
};
var LEFT_LIMB = {
  top: [217, 289, 64, 64],
  right: [19, 355, 64, 128],
  back: [85, 355, 64, 128],
  left: [151, 355, 64, 128],
  front: [217, 355, 64, 128],
  bottom: [217, 484, 64, 64]
};
var RIGHT_LIMB = {
  top: [308, 289, 64, 64],
  front: [308, 355, 64, 128],
  right: [373, 355, 64, 128],
  back: [439, 355, 64, 128],
  left: [505, 355, 64, 128],
  bottom: [308, 484, 64, 64]
};
var PANELS = [null, TORSO, LEFT_LIMB, RIGHT_LIMB, LEFT_LIMB, RIGHT_LIMB];
function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}
function faceOf(a, b, c) {
  const ab = new THREE2.Vector3().subVectors(b, a);
  const ac = new THREE2.Vector3().subVectors(c, a);
  const normal = ab.cross(ac);
  const x = Math.abs(normal.x), y = Math.abs(normal.y), z = Math.abs(normal.z);
  if (y >= x && y >= z) return normal.y >= 0 ? "top" : "bottom";
  if (x >= z) return normal.x >= 0 ? "right" : "left";
  return normal.z >= 0 ? "front" : "back";
}
function coordinates(face, p, min, max) {
  const along = (value, a, b) => clamp01((value - a) / (b - a || 1));
  const x = along(p.x, min.x, max.x);
  const y = along(p.y, min.y, max.y);
  const z = along(p.z, min.z, max.z);
  if (face === "front") return [x, 1 - y];
  if (face === "back") return [1 - x, 1 - y];
  if (face === "right") return [1 - z, 1 - y];
  if (face === "left") return [z, 1 - y];
  if (face === "top") return [x, z];
  return [x, 1 - z];
}
function mapClassicClothingUvs(geometry) {
  const result = geometry.toNonIndexed();
  const position = result.getAttribute("position");
  const uv = result.getAttribute("uv");
  const a = new THREE2.Vector3(), b = new THREE2.Vector3(), c = new THREE2.Vector3();
  for (const group of result.groups) {
    const panel = PANELS[group.materialIndex];
    if (!panel) continue;
    const min = new THREE2.Vector3(Infinity, Infinity, Infinity);
    const max = new THREE2.Vector3(-Infinity, -Infinity, -Infinity);
    for (let i = group.start; i < group.start + group.count; i++) {
      a.fromBufferAttribute(position, i);
      min.min(a);
      max.max(a);
    }
    for (let i = group.start; i < group.start + group.count; i += 3) {
      a.fromBufferAttribute(position, i);
      b.fromBufferAttribute(position, i + 1);
      c.fromBufferAttribute(position, i + 2);
      const face = faceOf(a, b, c);
      const [left, top, width, height] = panel[face];
      for (let j = i; j < i + 3; j++) {
        a.fromBufferAttribute(position, j);
        const [u, v] = coordinates(face, a, min, max);
        uv.setXY(j, (left + u * width) / WIDTH, (top + v * height) / HEIGHT);
      }
    }
  }
  uv.needsUpdate = true;
  return result;
}
function makeClothingTexture(color, shirt, pants, tshirt, part) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const garment = part === "Torso_00" ? shirt || pants : part.includes("Arm") ? shirt : pants;
  if (garment) ctx.drawImage(garment, 0, 0, WIDTH, HEIGHT);
  if (part === "Torso_00" && tshirt) ctx.drawImage(tshirt, TORSO.front[0], TORSO.front[1], TORSO.front[2], TORSO.front[3]);
  const texture = new THREE2.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE2.SRGBColorSpace;
  texture.magFilter = THREE2.LinearFilter;
  return texture;
}

// larpblox_v8/avatar-appearance.js
var BODY_PARTS = [
  "Head_01",
  "Torso_00",
  "Left Arm_02",
  "Right Arm_03",
  "Left Leg_04",
  "Right Leg_05"
];
var BODY_BUNDLES = Object.freeze({
  "robloxian-2-0": { name: "Robloxian 2.0", description: "A smooth, athletic R6 body bundle." }
});
var BODY_SLOTS = Object.freeze(BODY_PARTS.slice(1));
var DEFAULT_AVATAR = Object.freeze({
  face: "default",
  gear: null,
  hats: [],
  hat: null,
  bodyBundle: null,
  bodyParts: Object.fromEntries(BODY_SLOTS.map((part) => [part, null])),
  shirt: null,
  pants: null,
  tshirt: "data:image/png;base64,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",
  colors: {
    Head_01: "#F5CD30",
    Torso_00: "#0D69AC",
    "Left Arm_02": "#F5CD30",
    "Right Arm_03": "#F5CD30",
    "Left Leg_04": "#A4BD47",
    "Right Leg_05": "#A4BD47"
  }
});
var GUEST_AVATAR = Object.freeze({
  face: "default",
  hat: "roblox-r-baseball-cap",
  shirt: "guestshirt.png",
  pants: null,
  tshirt: "data:image/png;base64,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",
  colors: Object.freeze({
    Head_01: "#FFFFFF",
    Torso_00: "#FFFFFF",
    "Left Arm_02": "#FFFFFF",
    "Right Arm_03": "#FFFFFF",
    "Left Leg_04": "#000000",
    "Right Leg_05": "#000000"
  })
});
var FACES = {
  default: { name: "Default Face", image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOy8QAAAAQHRSTlMA+ksxcbHPkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1lO1wAAALVJREFUeNrtlcEOwzAIQ4sh8P9/vGRqVtT0MKi2aRI+cWheShLsbSuVSh8Wy1FDEgAle7GI4gQQ0ayNqIUB0gHY6+Zgb8t+Dhgt8B0Au0WSOcS+rbgrReYluZJrsEqlf82Eq/GNWALplcdZALB+3C1OI6m0eFgLpROW7aK+2k5NsDP5VBMajleQJ1joBI9o2zflFm5g5pkKbxioVLAMwhRSD9rmcs0GE54/oXJnqgCUt5RKX9EDzqAB1CxoqLUAAAAASUVORK5CYII=" },
  johnny: { name: "Johnny Face", image: "man.png" },
  smile: { name: "Smile Face", image: "data:image/webp;base64,UklGRrgBAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSDoBAAABkHNb27FHd8zKtp3Wtm07pd3atp30Wd8/iDX2dLY9cw0+rfsrvyYiJoDklxM7zESF99jJgOtDDCkJs7yKZTV+NcA9c2FFv/DYiZ3CHPA2UFgv8CWBneou8DlRiOIM8KOQndI68CFKCI0C37LYURfw1FVYPfDOm1/0Zwi0hPm8xr4OP82xKxEkXLXjRirJoIY+iVYzIPlq9wZr6Vg3eHAZQ7l0yjDOpRl72tLQ2kMLF6dHXzKkkf7lsTMXxQHsG0lmtI9BRS5kfxu9KpIo9+COPfHN//KpWpKqT18KiLFyL55lKYijkPkMfcqcSGcHL9t1ROm0vcSuLvE23AYEESr/qYQLfmPbiLjrDXzCy8W82KD0lZf4NKBH/JUyTgB8efsTOMlUIpk0KFy8fPfx+nKRAcmusYeXGck5AlZQOCBYAAAAUAQAnQEqQABAAD8lirNVrimkIyoJccAkiWkAA+HJtiUYyRoEjWE8/eoYAAD+7/wCxS5IQHCmrbHSJBtq/kcGWaxFfqEmetrHafgM5Jofl5wywXd8haAAAA==" },
  ...Object.fromEntries(CATALOG_FACES.map(({ id, name, image }) => [id.slice(5), { name, image }]))
};
function normalizeAvatar(input) {
  const colors = {};
  for (const part of BODY_PARTS) {
    const value = input?.colors?.[part];
    colors[part] = typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toUpperCase() : DEFAULT_AVATAR.colors[part];
  }
  const clothing = (value) => typeof value === "string" && (value.length <= 2048 && (value.startsWith("https://") || /^\.?\/?[\w./-]+\.png$/.test(value)) || value.length <= 4 * 1024 * 1024 && value.startsWith("data:image/png;base64,")) ? value : null;
  const legacyBundle = Object.hasOwn(BODY_BUNDLES, input?.bodyBundle) ? input.bodyBundle : null;
  const savedParts = input?.bodyParts || {};
  const bodyParts = Object.fromEntries(BODY_SLOTS.map((part) => [
    part,
    savedParts[part] === "robloxian-2-0" || !Object.hasOwn(savedParts, part) && legacyBundle === "robloxian-2-0" ? "robloxian-2-0" : null
  ]));
  const requestedHats = Array.isArray(input?.hats) ? input.hats : input?.hat ? [input.hat] : [];
  const hats = [...new Set(requestedHats.filter(
    (id) => CATALOG_HATS.some((item) => item.id === id) || /^hat-[0-9a-f-]{36}$/i.test(id)
  ))].slice(0, 3);
  return {
    face: Object.hasOwn(FACES, input?.face) ? input.face : "default",
    gear: input?.gear === "cheezburger" ? input.gear : null,
    hats,
    hat: hats[0] || null,
    bodyBundle: Object.values(bodyParts).some(Boolean) ? "robloxian-2-0" : null,
    bodyParts,
    colors,
    shirt: clothing(input?.shirt),
    pants: clothing(input?.pants),
    tshirt: Object.hasOwn(input || {}, "tshirt") ? clothing(input.tshirt) : Object.hasOwn(input?.colors || {}, "__tshirt") ? clothing(input.colors.__tshirt) : "data:image/png;base64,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"
  };
}
var loadedFaces = /* @__PURE__ */ new Map();
var loadedClothing = /* @__PURE__ */ new Map();
var headTextures = /* @__PURE__ */ new WeakMap();
var versions = /* @__PURE__ */ new WeakMap();
var hatVersions = /* @__PURE__ */ new WeakMap();
var baseGeometries = /* @__PURE__ */ new WeakMap();
var bundleGeometries = /* @__PURE__ */ new WeakMap();
var robloxianMeshUrls = Object.freeze({
  "Torso_00": "./assets/robloxian-2.0/torso.mesh",
  // These legacy mesh files use the opposite side convention from our R6
  // arm slots, so cross-assign them to keep the avatar's arms on the right side.
  "Left Arm_02": "./assets/robloxian-2.0/right-arm.mesh",
  "Right Arm_03": "./assets/robloxian-2.0/left-arm.mesh",
  "Left Leg_04": "./assets/robloxian-2.0/left-leg.mesh",
  "Right Leg_05": "./assets/robloxian-2.0/right-leg.mesh"
});
var loadedRobloxianMeshes = /* @__PURE__ */ new Map();
var canonicalParts = new Map(BODY_PARTS.map((part) => [part.replace(/[^a-z0-9]/gi, "").toLowerCase(), part]));
function loadFace(face) {
  if (!loadedFaces.has(face)) {
    loadedFaces.set(face, loadImage(FACES[face].image).catch((error) => {
      loadedFaces.delete(face);
      throw error;
    }));
  }
  return loadedFaces.get(face);
}
function loadClothing(src) {
  if (!src) return Promise.resolve(null);
  if (!loadedClothing.has(src)) {
    loadedClothing.set(src, loadImage(src, true).catch((error) => {
      loadedClothing.delete(src);
      throw error;
    }));
  }
  return loadedClothing.get(src);
}
function loadImage(src, crossOrigin = false) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    if (crossOrigin) image.crossOrigin = "anonymous";
    const timeout = setTimeout(() => finish(new Error(`Timed out loading image: ${src}`)), 8e3);
    function finish(error) {
      clearTimeout(timeout);
      image.onload = null;
      image.onerror = null;
      if (error) reject(error);
      else resolve(image);
    }
    image.onload = () => finish();
    image.onerror = () => finish(new Error(`Could not load image: ${src}`));
    image.src = src;
  });
}
function meshOf(model) {
  let mesh;
  model.traverse((object) => {
    if (object.isSkinnedMesh) mesh = object;
  });
  return mesh;
}
function captureAvatarHatAnchor(model) {
  const head = meshOf(model)?.skeleton.bones.find((bone) => bone.name === "Head_01");
  if (!head) return;
  model.updateMatrixWorld(true);
  model.userData.hatAnchor = head.matrixWorld.clone().invert().multiply(model.matrixWorld).toArray();
}
function prepareAvatarModel(model) {
  const mesh = meshOf(model);
  if (!mesh) return;
  const fresh = !baseGeometries.has(model);
  if (fresh && !mesh.geometry.userData.avatarGrouped) {
    const geometry = mesh.geometry.clone();
    const indices = geometry.index.array;
    const skin = geometry.getAttribute("skinIndex");
    const groups = new Map(BODY_PARTS.map((part) => [part, []]));
    for (let i = 0; i < indices.length; i += 3) {
      const bone = mesh.skeleton.bones[skin.getX(indices[i])];
      const part = canonicalParts.get(String(bone?.name || "").replace(/[^a-z0-9]/gi, "").toLowerCase());
      if (part) groups.get(part).push(indices[i], indices[i + 1], indices[i + 2]);
    }
    const sorted = [];
    geometry.clearGroups();
    for (const [slot, part] of BODY_PARTS.entries()) {
      const partIndices = groups.get(part);
      geometry.addGroup(sorted.length, partIndices.length, slot);
      sorted.push(...partIndices);
    }
    geometry.setIndex(sorted);
    const mapped = mapClassicClothingUvs(geometry);
    geometry.dispose();
    mapped.userData.avatarGrouped = true;
    mesh.geometry = mapped;
    baseGeometries.set(model, mapped);
  } else if (fresh) {
    mesh.geometry = mesh.geometry.clone();
    baseGeometries.set(model, mesh.geometry);
  }
  if (fresh && Array.isArray(mesh.material) && mesh.material.every((material) => material.userData.avatarPart)) {
    mesh.material = mesh.material.map((material) => material.clone());
  } else if (!Array.isArray(mesh.material) || !mesh.material.every((material) => material.userData.avatarPart)) {
    mesh.material = BODY_PARTS.map((part) => {
      const material = new THREE3.MeshStandardMaterial({
        color: part === "Head_01" ? "#FFFFFF" : DEFAULT_AVATAR.colors[part],
        roughness: 0.46,
        metalness: 0,
        side: THREE3.DoubleSide
      });
      material.userData.avatarPart = part;
      return material;
    });
  }
}
async function loadRobloxianMesh(part) {
  if (!loadedRobloxianMeshes.has(part)) {
    const task = (async () => {
      const response = await fetch(robloxianMeshUrls[part]);
      if (!response.ok) throw new Error(`Robloxian mesh failed to load (${response.status})`);
      const data = new DataView(await response.arrayBuffer());
      const header = new TextDecoder().decode(new Uint8Array(data.buffer, 0, 13));
      if (header !== "version 2.00\n") throw new Error(`Unsupported Roblox mesh format: ${header}`);
      const headerSize = data.getUint16(13, true);
      const vertexStride = data.getUint8(15), faceStride = data.getUint8(16);
      const vertexCount = data.getUint32(17, true), faceCount = data.getUint32(21, true);
      if (headerSize !== 12 || vertexStride < 32 || faceStride !== 12 || !vertexCount || !faceCount || vertexCount > 1e5 || faceCount > 1e5) {
        throw new Error("Invalid Roblox mesh header");
      }
      const vertexOffset = 25;
      const faceOffset = vertexOffset + vertexCount * vertexStride;
      if (faceOffset + faceCount * faceStride > data.byteLength) throw new Error("Truncated Roblox mesh data");
      const vertices = new Array(vertexCount);
      for (let i = 0; i < vertexCount; i++) {
        const offset = vertexOffset + i * vertexStride;
        vertices[i] = Array.from({ length: 8 }, (_, j) => data.getFloat32(offset + j * 4, true));
      }
      const faces = new Uint32Array(faceCount * 3);
      for (let i = 0; i < faces.length; i++) faces[i] = data.getUint32(faceOffset + i * 4, true);
      return { vertices, faces };
    })();
    loadedRobloxianMeshes.set(part, task);
    task.catch(() => loadedRobloxianMeshes.delete(part));
  }
  return loadedRobloxianMeshes.get(part);
}
async function bundleGeometry(model, bodyParts) {
  if (!Object.values(bodyParts || {}).some(Boolean)) return baseGeometries.get(model);
  let cache = bundleGeometries.get(model);
  if (!cache) {
    cache = /* @__PURE__ */ new Map();
    bundleGeometries.set(model, cache);
  }
  const cacheKey = JSON.stringify(bodyParts);
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  const mesh = meshOf(model), source = baseGeometries.get(model);
  if (!mesh || !source) return source;
  const bodyMeshes = await Promise.all(BODY_PARTS.slice(1).map((part) => loadRobloxianMesh(part)));
  const out = new THREE3.BufferGeometry();
  const positions = [], normals = [], uvs = [], skinIndices = [], skinWeights = [];
  let groupStart = 0;
  for (let slot = 0; slot < BODY_PARTS.length; slot++) {
    const part = BODY_PARTS[slot], group = source.groups[slot];
    if (slot === 0) {
      const pos = source.getAttribute("position"), uv = source.getAttribute("uv");
      const normal = source.getAttribute("normal"), si = source.getAttribute("skinIndex"), sw = source.getAttribute("skinWeight");
      for (let i = group.start; i < group.start + group.count; i++) {
        positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
        normals.push(normal.getX(i), normal.getY(i), normal.getZ(i));
        uvs.push(uv.getX(i), uv.getY(i));
        skinIndices.push(si.getX(i), si.getY(i), si.getZ(i), si.getW(i));
        skinWeights.push(sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i));
      }
    } else {
      const pos = source.getAttribute("position");
      const min = new THREE3.Vector3(Infinity, Infinity, Infinity), max = new THREE3.Vector3(-Infinity, -Infinity, -Infinity);
      for (let i = group.start; i < group.start + group.count; i++) {
        const p = new THREE3.Vector3().fromBufferAttribute(pos, i);
        min.min(p);
        max.max(p);
      }
      const asset = bodyParts[part] ? bodyMeshes[slot - 1] : null;
      if (!asset) {
        const uv = source.getAttribute("uv"), normal = source.getAttribute("normal");
        const si = source.getAttribute("skinIndex"), sw = source.getAttribute("skinWeight");
        for (let i = group.start; i < group.start + group.count; i++) {
          positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
          normals.push(normal.getX(i), normal.getY(i), normal.getZ(i));
          uvs.push(uv.getX(i), uv.getY(i));
          skinIndices.push(si.getX(i), si.getY(i), si.getZ(i), si.getW(i));
          skinWeights.push(sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i));
        }
        const groupCount2 = positions.length / 3 - groupStart;
        out.addGroup(groupStart, groupCount2, slot);
        groupStart += groupCount2;
        continue;
      }
      const assetBounds = new THREE3.Box3();
      for (const vertex of asset.vertices) assetBounds.expandByPoint(new THREE3.Vector3(vertex[0], vertex[1], vertex[2]));
      const assetSize = assetBounds.getSize(new THREE3.Vector3()), targetSize = max.clone().sub(min);
      const center = min.clone().add(max).multiplyScalar(0.5);
      const assetCenter = assetBounds.getCenter(new THREE3.Vector3());
      const fitScale = new THREE3.Vector3(
        targetSize.x / (assetSize.x || 1),
        targetSize.y / (assetSize.y || 1),
        targetSize.z / (assetSize.z || 1)
      );
      const reverseLeg = part.includes("Leg");
      const fitScaleX = fitScale.x * (reverseLeg ? 0.92 : 1);
      const arm = part.includes("Arm");
      const armScaleX = fitScale.x * (arm ? 1.06 : reverseLeg ? 0.92 : 1);
      const armScaleZ = fitScale.z * (arm ? 0.82 : 1);
      const lowerArm = part.includes("Arm") ? targetSize.y * 0.045 : 0;
      const shoulderOverlap = arm ? -Math.sign(center.x) * targetSize.x * 0.03 : 0;
      const boneIndex = Math.max(0, mesh.skeleton.bones.findIndex((bone) => canonicalParts.get(String(bone.name).replace(/[^a-z0-9]/gi, "").toLowerCase()) === part));
      for (let face = 0; face < asset.faces.length; face += 3) {
        for (const vertexIndex of [asset.faces[face], asset.faces[face + 1], asset.faces[face + 2]]) {
          const vertex = asset.vertices[vertexIndex];
          const localX = vertex[0] - assetCenter.x;
          const localZ = vertex[2] - assetCenter.z;
          const rotatedX = reverseLeg ? -localX : localX;
          const rotatedZ = reverseLeg ? -localZ : localZ;
          positions.push(
            center.x + shoulderOverlap + rotatedX * (arm ? armScaleX : fitScaleX),
            center.y - lowerArm + (vertex[1] - assetCenter.y) * fitScale.y,
            center.z + rotatedZ * armScaleZ
          );
          const normal = new THREE3.Vector3(
            (reverseLeg ? -vertex[3] : vertex[3]) / (arm ? armScaleX : fitScaleX),
            vertex[4] / fitScale.y,
            (reverseLeg ? -vertex[5] : vertex[5]) / armScaleZ
          ).normalize();
          normals.push(normal.x, normal.y, normal.z);
          uvs.push(vertex[6], vertex[7]);
          skinIndices.push(boneIndex, 0, 0, 0);
          skinWeights.push(1, 0, 0, 0);
        }
      }
    }
    const groupCount = positions.length / 3 - groupStart;
    out.addGroup(groupStart, groupCount, slot);
    groupStart += groupCount;
  }
  out.setAttribute("position", new THREE3.Float32BufferAttribute(positions, 3));
  out.setAttribute("normal", new THREE3.Float32BufferAttribute(normals, 3));
  out.setAttribute("uv", new THREE3.Float32BufferAttribute(uvs, 2));
  out.setAttribute("skinIndex", new THREE3.Uint16BufferAttribute(skinIndices, 4));
  out.setAttribute("skinWeight", new THREE3.Float32BufferAttribute(skinWeights, 4));
  out.userData.avatarGrouped = true;
  const mapped = mapClassicClothingUvs(out);
  if (mapped !== out) out.dispose();
  mapped.userData.avatarGrouped = true;
  cache.set(cacheKey, mapped);
  return mapped;
}
function getHeadTexture(model) {
  let entry = headTextures.get(model);
  if (entry) return entry;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const texture = new THREE3.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE3.SRGBColorSpace;
  texture.magFilter = THREE3.LinearFilter;
  entry = { canvas, texture };
  headTextures.set(model, entry);
  return entry;
}
function drawFace(ctx, image) {
  ctx.save();
  ctx.translate(0, 896);
  ctx.scale(1, -1);
  ctx.drawImage(image, 903, 392, 112, 112);
  ctx.restore();
}
async function applyAvatarHats(model, hatIds) {
  const revision = (hatVersions.get(model) || 0) + 1;
  hatVersions.set(model, revision);
  const wornHats = [];
  model.traverse((child) => {
    if (child.userData.avatarHat) wornHats.push(child);
  });
  const currentIds = wornHats.map((hat) => hat.userData.avatarHatId).sort();
  const desiredIds = [...hatIds].sort();
  if (currentIds.length === desiredIds.length && currentIds.every((id, index) => id === desiredIds[index])) return;
  for (const hat of wornHats) hat.removeFromParent();
  const head = meshOf(model)?.skeleton.bones.find((bone) => bone.name === "Head_01");
  if (!head || !hatIds.length) return;
  await Promise.all(hatIds.map(async (hatId) => {
    const item = CATALOG_HATS.find((hat) => hat.id === hatId);
    if (!item) return;
    try {
      const fit = item.fit;
      const avatarScale = model.scale;
      if (!model.userData.hatAnchor) captureAvatarHatAnchor(model);
      const fitPosition = new THREE3.Vector3(
        (fit.position[0] - model.position.x) / avatarScale.x,
        (fit.position[1] - 0.45 - model.position.y) / avatarScale.y,
        (fit.position[2] - model.position.z) / avatarScale.z
      );
      const fitRotation = new THREE3.Quaternion().setFromEuler(
        new THREE3.Euler(...fit.rotationDegrees.map(THREE3.MathUtils.degToRad))
      );
      const fitScale = new THREE3.Vector3(...fit.scale.map((value, index) => value / avatarScale.getComponent(index)));
      const hatMatrix = new THREE3.Matrix4().fromArray(model.userData.hatAnchor).multiply(
        new THREE3.Matrix4().compose(fitPosition, fitRotation, fitScale)
      );
      const hat = await createNormalizedHat(item);
      if (hatVersions.get(model) !== revision) return;
      hatMatrix.decompose(hat.position, hat.quaternion, hat.scale);
      hat.userData.avatarHat = true;
      hat.userData.avatarHatId = item.id;
      head.add(hat);
    } catch (error) {
      console.warn("Could not load worn hat", error);
    }
  }));
}
async function applyAvatarAppearance(model, input) {
  const avatar = normalizeAvatar(input);
  prepareAvatarModel(model);
  const mesh = meshOf(model);
  if (!mesh) return;
  const revision = (versions.get(model) || 0) + 1;
  versions.set(model, revision);
  const selectedGeometry = await bundleGeometry(model, avatar.bodyParts);
  if (versions.get(model) !== revision) return;
  mesh.geometry = selectedGeometry;
  const customFace = model.userData.faceImage;
  const faceUrl = /^lrpblxassetid:\/\/[0-9a-f-]{36}$/i.test(customFace || "") ? `/api/decal-assets/${customFace.slice("lrpblxassetid://".length)}` : customFace;
  const [face, shirt, pants, tshirt] = await Promise.all([
    (faceUrl ? loadImage(faceUrl, true) : loadFace(avatar.face)).catch((error) => {
      console.warn("Face image could not load", error);
      return null;
    }),
    loadClothing(avatar.shirt).catch((error) => {
      console.warn(error);
      return null;
    }),
    loadClothing(avatar.pants).catch((error) => {
      console.warn(error);
      return null;
    }),
    loadClothing(avatar.tshirt).catch((error) => {
      console.warn(error);
      return null;
    }),
    applyAvatarHats(model, avatar.hats)
  ]);
  if (versions.get(model) !== revision) return;
  const { canvas, texture } = getHeadTexture(model);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = avatar.colors.Head_01;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (face) drawFace(ctx, face);
  texture.needsUpdate = true;
  for (const material of mesh.material) {
    const part = material.userData.avatarPart;
    if (material.userData.clothingTexture) {
      material.userData.clothingTexture.dispose();
      material.userData.clothingTexture = null;
    }
    if (part === "Head_01") {
      material.color.set("#FFFFFF");
      material.map = texture;
      material.needsUpdate = true;
    } else {
      const dressed = part === "Torso_00" ? shirt || pants || tshirt : part.includes("Arm") ? shirt : pants;
      material.color.set(dressed ? "#FFFFFF" : avatar.colors[part]);
      material.map = dressed ? makeClothingTexture(avatar.colors[part], shirt, pants, tshirt, part) : null;
      material.userData.clothingTexture = material.map;
      material.needsUpdate = true;
    }
  }
}

export {
  createNormalizedHat,
  renderCapPreview,
  BODY_PARTS,
  BODY_BUNDLES,
  BODY_SLOTS,
  DEFAULT_AVATAR,
  FACES,
  normalizeAvatar,
  captureAvatarHatAnchor,
  prepareAvatarModel,
  applyAvatarAppearance
};
