import {
  catalogModelUpload
} from "./chunk-JTJF7JA2.js";
import "./chunk-72LMBLM4.js";
import {
  DEFAULT_AVATAR,
  applyAvatarAppearance,
  createNormalizedHat,
  normalizeAvatar
} from "./chunk-HPZGZVXU.js";
import {
  BASEBALL_CAP,
  CATALOG_HATS
} from "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/catalog-editor.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
var itemId = new URLSearchParams(location.search).get("item");
var item = CATALOG_HATS.find((hat) => hat.id === itemId) || (itemId && /^hat-[0-9a-f-]{36}$/i.test(itemId) ? await fetch(`/api/catalog/hats/${encodeURIComponent(itemId)}`).then((response) => response.ok ? response.json() : null).then((data) => data?.item || null).catch(() => null) : null) || BASEBALL_CAP;
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host) {
  const routes = { "index.html": "home", "games.html": "games", "catalog.html": "catalog", "robux.html": "robux", "promocodes.html": "promocodes", "develop.html": "develop", "avatar.html": "avatar", "profile.html": "profile", "catalog-item.html": "catalog-item" };
  document.querySelectorAll('a[href^="./"]').forEach((link) => {
    const view = routes[link.getAttribute("href").slice(2)];
    if (!view) return;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      host.navigate(view, { query: link.search });
    });
  });
}
var main = document.getElementById("editor-main");
var denied = document.getElementById("editor-denied");
var stage = document.getElementById("editor-stage");
var status = document.getElementById("editor-status");
var fields = [...document.querySelectorAll("[data-transform]")];
document.title = `${item.name} Editor`;
document.getElementById("editor-title").textContent = `Fit ${item.name}`;
for (const id of ["editor-back", "editor-denied-back"]) {
  document.getElementById(id).href = `./catalog-item.html?item=${encodeURIComponent(item.id)}`;
}
var DEFAULT_FIT = {
  position: item.fit.position,
  rotation: item.fit.rotationDegrees,
  scale: item.fit.scale
};
var canReplaceModel = /^hat-[0-9a-f-]{36}$/i.test(item.id);
var canManageListing = canReplaceModel;
var cap;
var editorScene;
var render = () => {
};
var saveTimer;
var pendingFit = null;
var saving = false;
function field(transform, axis) {
  return fields.find((input) => input.dataset.transform === transform && input.dataset.axis === axis);
}
function fitFromFields() {
  const axes = ["x", "y", "z"];
  return Object.fromEntries(["position", "rotation", "scale"].map((transform) => [
    transform,
    axes.map((axis) => Number(field(transform, axis).value))
  ]));
}
function setFields(fit) {
  for (const transform of ["position", "rotation", "scale"]) {
    for (const [index, axis] of ["x", "y", "z"].entries()) {
      const input = field(transform, axis);
      const value = Number(fit?.[transform]?.[index]);
      input.value = Number.isFinite(value) ? String(value) : String(DEFAULT_FIT[transform][index]);
    }
  }
  updateCap();
}
function updateCap() {
  if (!cap) return;
  const fit = fitFromFields();
  if (Object.values(fit).some((values) => values.some((value) => !Number.isFinite(value)))) return;
  cap.position.set(...fit.position);
  cap.rotation.set(...fit.rotation.map(THREE.MathUtils.degToRad));
  cap.scale.set(...fit.scale);
  render();
}
function safeFit(input) {
  const fit = {};
  for (const transform of ["position", "rotation", "scale"]) {
    const values = input?.[transform];
    if (!Array.isArray(values) || values.length !== 3 || values.some((value) => !Number.isFinite(value))) return null;
    fit[transform] = values;
  }
  return fit;
}
async function savedAvatar() {
  let local = null;
  try {
    local = JSON.parse(localStorage.getItem("larpblox-avatar") || "null");
  } catch {
  }
  try {
    const response = await fetch("/api/avatar");
    if (response.ok) {
      const remote = (await response.json()).avatar;
      return normalizeAvatar({ ...local, ...remote, shirt: local?.shirt || null, pants: local?.pants || null });
    }
  } catch (error) {
    console.warn("Could not load saved avatar", error);
  }
  return normalizeAvatar(local || DEFAULT_AVATAR);
}
async function buildEditor() {
  status.textContent = "Loading character\u2026";
  const scene = new THREE.Scene();
  editorScene = scene;
  scene.background = new THREE.Color("#e8f0f6");
  scene.add(new THREE.HemisphereLight(16777215, 12175315, 2.1));
  const sun = new THREE.DirectionalLight(16777215, 2.4);
  sun.position.set(-5, 9, 7);
  scene.add(sun);
  const grid = new THREE.GridHelper(30, 30, 9678531, 13360360);
  grid.position.y = 0;
  scene.add(grid);
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.65, 48),
    new THREE.MeshBasicMaterial({ color: 4152688, transparent: true, opacity: 0.1, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  scene.add(shadow);
  const [gltf, avatarAppearance, loadedCap] = await Promise.all([
    new GLTFLoader().loadAsync("./r6_roblox_noob_animated.glb"),
    savedAvatar(),
    createNormalizedHat(item)
  ]);
  const avatar = gltf.scene;
  avatar.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(avatar);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const factor = 5.1 / size.y;
  avatar.scale.setScalar(factor);
  avatar.position.set(-center.x * factor, 0.45 - bounds.min.y * factor, -center.z * factor);
  const idle = gltf.animations.find((clip) => clip.name.includes("Idle") && !clip.name.includes("Idle2"));
  if (idle) {
    const mixer = new THREE.AnimationMixer(avatar);
    mixer.clipAction(idle).play();
    mixer.setTime(0.15);
  }
  scene.add(avatar);
  await applyAvatarAppearance(avatar, { ...avatarAppearance, hats: [], hat: null });
  cap = loadedCap;
  scene.add(cap);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.replaceChildren(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(7, 6.3, 10);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 3, 0);
  controls.enablePan = false;
  controls.minDistance = 5;
  controls.maxDistance = 25;
  controls.maxPolarAngle = Math.PI * 0.68;
  controls.update();
  render = () => renderer.render(scene, camera);
  controls.addEventListener("change", render);
  const resize = () => {
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  };
  new ResizeObserver(resize).observe(stage);
  setFields({ position: DEFAULT_FIT.position, rotation: DEFAULT_FIT.rotation, scale: DEFAULT_FIT.scale });
  resize();
  document.getElementById("editor-reset").disabled = false;
  document.getElementById("editor-save").disabled = false;
  status.textContent = "";
}
async function replaceModel() {
  const input = document.getElementById("editor-model-file");
  const button = document.getElementById("editor-model-save");
  const file = input.files?.[0];
  if (!file || !/\.(?:glb|rbxm|rbxmx)$/i.test(file.name)) {
    status.textContent = "Choose a GLB, RBXM, or RBXMX model file first.";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    status.textContent = "Models must be 8 MB or smaller.";
    return;
  }
  button.disabled = true;
  button.textContent = "Uploading\u2026";
  status.textContent = "Uploading model\u2026";
  try {
    const model = await catalogModelUpload(file);
    const response = await fetch(`/api/catalog/hats/${encodeURIComponent(item.id)}/model`, {
      method: "PUT",
      headers: { "content-type": "model/gltf-binary" },
      body: model
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not replace model.");
    item.model = data.model;
    item.updatedAt = data.updatedAt?.slice(0, 10) || item.updatedAt;
    const nextCap = await createNormalizedHat(item);
    editorScene.remove(cap);
    cap = nextCap;
    editorScene.add(cap);
    updateCap();
    status.textContent = "Model replaced and saved.";
    input.value = "";
  } catch (error) {
    status.textContent = error.message || "Could not replace model.";
  } finally {
    button.textContent = "Upload model";
    button.disabled = !input.files?.[0];
  }
}
async function saveFit() {
  clearTimeout(saveTimer);
  const fit = safeFit(fitFromFields());
  if (!fit || fields.some((input) => !input.validity.valid)) {
    status.textContent = "Enter valid position, rotation, and size values.";
    return;
  }
  pendingFit = fit;
  if (saving) return;
  saving = true;
  while (pendingFit) {
    const next = pendingFit;
    pendingFit = null;
    status.textContent = "Saving\u2026";
    try {
      const response = await fetch(`/api/catalog/hats/${encodeURIComponent(item.id)}/fit`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(next)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save fit.");
      status.textContent = pendingFit ? "Saving\u2026" : "Saved.";
    } catch (error) {
      status.textContent = error.message || "Could not save fit.";
    }
  }
  saving = false;
}
for (const input of fields) {
  input.addEventListener("input", () => {
    updateCap();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveFit, 650);
  });
  input.addEventListener("change", saveFit);
}
document.getElementById("editor-reset").addEventListener("click", () => {
  setFields({ position: DEFAULT_FIT.position, rotation: DEFAULT_FIT.rotation, scale: DEFAULT_FIT.scale });
  saveFit();
});
document.getElementById("editor-save").addEventListener("click", saveFit);
var modelField = document.getElementById("model-replace-field");
var modelFile = document.getElementById("editor-model-file");
var modelSave = document.getElementById("editor-model-save");
if (canReplaceModel) modelField.hidden = false;
modelFile.addEventListener("change", () => {
  modelSave.disabled = !modelFile.files?.[0];
  if (modelFile.files?.[0]) status.textContent = `${modelFile.files[0].name} ready to upload.`;
});
modelSave.addEventListener("click", replaceModel);
var listingField = document.getElementById("listing-manage-field");
var listingState = document.getElementById("listing-state");
var listingToggle = document.getElementById("listing-toggle");
var listingDelete = document.getElementById("listing-delete");
function updateListingControls() {
  listingState.textContent = item.deleted ? "Deleted from the catalog" : item.isOnSale === false ? "Off sale" : "For sale";
  listingToggle.textContent = item.isOnSale === false ? "Put on sale" : "Take off sale";
  listingToggle.disabled = !!item.deleted;
  listingDelete.disabled = !!item.deleted;
}
if (canManageListing) {
  listingField.hidden = false;
  updateListingControls();
}
listingToggle.addEventListener("click", async () => {
  listingToggle.disabled = true;
  try {
    const response = await fetch(`/api/catalog/hats/${encodeURIComponent(item.id)}/status`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ isOnSale: item.isOnSale === false })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not update this listing.");
    item.isOnSale = data.isOnSale;
    item.updatedAt = data.updatedAt?.slice(0, 10) || item.updatedAt;
    updateListingControls();
    status.textContent = item.isOnSale ? "Hat is back on sale." : "Hat taken off sale.";
  } catch (error) {
    listingToggle.disabled = false;
    status.textContent = error.message || "Could not update this listing.";
  }
});
listingDelete.addEventListener("click", async () => {
  if (!window.confirm(`Delete ${item.name} from the catalog? Every buyer will automatically receive a refund for the full amount they paid, including multiple limited copies. You will not receive a refund.`)) return;
  listingDelete.disabled = true;
  listingToggle.disabled = true;
  try {
    const response = await fetch(`/api/catalog/hats/${encodeURIComponent(item.id)}`, {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ confirmDelete: true })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not delete this listing.");
    item.deleted = true;
    item.isOnSale = false;
    item.updatedAt = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const catalogIndex = CATALOG_HATS.findIndex((hat) => hat.id === item.id);
    if (catalogIndex >= 0) CATALOG_HATS.splice(catalogIndex, 1);
    updateListingControls();
    status.textContent = `Deleted from catalog. ${data.refundedBuyers || 0} buyer${data.refundedBuyers === 1 ? "" : "s"} refunded.`;
  } catch (error) {
    listingDelete.disabled = false;
    listingToggle.disabled = false;
    status.textContent = error.message || "Could not delete this listing.";
  }
});
try {
  const user = host?.user || await (host?.websim || window.websim)?.getUser();
  if (!user?.id || user.username?.toLowerCase() !== item.creator?.toLowerCase()) {
    denied.hidden = false;
  } else {
    document.getElementById("sidebar-username").textContent = user.username;
    main.hidden = false;
    await buildEditor();
  }
} catch (error) {
  console.error("Could not open catalog item editor", error);
  if (main.hidden) denied.hidden = false;
  else status.textContent = `The 3D editor could not load: ${error?.message || "unknown error"}`;
}
