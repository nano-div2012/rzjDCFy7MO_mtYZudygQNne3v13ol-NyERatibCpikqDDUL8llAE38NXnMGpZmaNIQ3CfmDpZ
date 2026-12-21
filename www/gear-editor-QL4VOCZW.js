import {
  HOLD_ARM_ROTATION
} from "./chunk-HIBEPVNK.js";
import {
  DEFAULT_AVATAR,
  applyAvatarAppearance,
  normalizeAvatar
} from "./chunk-HPZGZVXU.js";
import "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/gear-editor.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
var gearId = "cheezburger";
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var main = document.getElementById("editor-main");
var denied = document.getElementById("editor-denied");
var stage = document.getElementById("editor-stage");
var status = document.getElementById("editor-status");
var poseHost = document.getElementById("gear-pose-controls");
var duration = document.getElementById("gear-use-duration");
var holdButton = document.getElementById("gear-hold-select");
var useButton = document.getElementById("gear-use-select");
var poseFields = {};
var config;
var grip;
var gearModel;
var render = () => {
};
var saveTimer = 0;
var saveQueue = Promise.resolve();
var currentPose = "hold";
var useTimeout = 0;
var resizeObserver;
var axes = ["x", "y", "z"];
function makePoseFields() {
  poseHost.replaceChildren();
  for (const transform of ["position", "rotation", "scale"]) {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = transform === "rotation" ? "Rotation (degrees)" : transform[0].toUpperCase() + transform.slice(1);
    const row = document.createElement("div");
    row.className = "editor-field-row";
    poseFields[transform] = [];
    axes.forEach((axis, index) => {
      const label = document.createElement("label");
      label.textContent = transform === "rotation" ? `${axis.toUpperCase()}\xB0` : axis.toUpperCase();
      const input = document.createElement("input");
      input.type = "number";
      input.step = transform === "rotation" ? "1" : "0.01";
      input.min = transform === "position" ? "-5" : transform === "rotation" ? "-180" : "0.05";
      input.max = transform === "position" ? "5" : transform === "rotation" ? "180" : "10";
      input.dataset.transform = transform;
      input.dataset.axis = axis;
      input.addEventListener("input", () => {
        config[currentPose][transform][index] = Number(input.value);
        applyPose(currentPose);
        scheduleSave();
      });
      label.append(input);
      row.append(label);
      poseFields[transform].push(input);
    });
    fieldset.append(legend, row);
    poseHost.append(fieldset);
  }
}
function fillPoseFields(pose) {
  for (const transform of ["position", "rotation", "scale"]) poseFields[transform].forEach((input, index) => {
    input.value = pose[transform][index];
  });
}
function applyPose(name) {
  if (!grip || !config) return;
  const pose = config[name];
  grip.position.fromArray(pose.position);
  grip.rotation.set(...pose.rotation.map(THREE.MathUtils.degToRad));
  grip.scale.fromArray(pose.scale);
  render();
}
function selectPose(name) {
  currentPose = name;
  holdButton.classList.toggle("active", name === "hold");
  useButton.classList.toggle("active", name === "use");
  fillPoseFields(config[name]);
  applyPose(name);
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveConfig, 500);
}
function saveConfig() {
  saveQueue = saveQueue.catch(() => {
  }).then(async () => {
    if (!config) return;
    status.textContent = "Saving gear settings\u2026";
    const response = await fetch(`/api/catalog/gears/${gearId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ hold: config.hold, use: config.use, useDurationMs: config.useDurationMs })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not save gear settings.");
    config = data.gear;
    status.textContent = "Saved.";
  }).catch((error) => {
    status.textContent = error.message || "Could not save gear settings.";
  });
}
async function loadPreview(modelUrl) {
  const [characterGltf, gearGltf, avatarResponse] = await Promise.all([
    new GLTFLoader().loadAsync("./r6_roblox_noob_animated.glb"),
    new GLTFLoader().loadAsync(modelUrl),
    fetch("/api/avatar").catch(() => null)
  ]);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e8f0f6");
  scene.add(new THREE.HemisphereLight(16777215, 12175315, 2.1));
  const sun = new THREE.DirectionalLight(16777215, 2.4);
  sun.position.set(-5, 9, 7);
  scene.add(sun);
  const avatar = characterGltf.scene;
  avatar.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(avatar);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const factor = 5.1 / size.y;
  avatar.scale.setScalar(factor);
  avatar.position.set(-center.x * factor, 0.45 - bounds.min.y * factor, -center.z * factor);
  scene.add(avatar);
  let appearance = DEFAULT_AVATAR;
  if (avatarResponse?.ok) appearance = normalizeAvatar((await avatarResponse.json()).avatar || DEFAULT_AVATAR);
  await applyAvatarAppearance(avatar, appearance);
  const arm = avatar.getObjectByName("Right Arm_03");
  if (!arm) throw new Error("Character arm is unavailable.");
  arm.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...HOLD_ARM_ROTATION)));
  grip = new THREE.Group();
  arm.add(grip);
  gearModel = gearGltf.scene;
  grip.add(gearModel);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.replaceChildren(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(7, 6.3, 10);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 3, 0);
  controls.enablePan = false;
  controls.minDistance = 5;
  controls.maxDistance = 25;
  controls.update();
  render = () => renderer.render(scene, camera);
  controls.addEventListener("change", render);
  resizeObserver?.disconnect();
  resizeObserver = new ResizeObserver(() => {
    const width = Math.max(1, stage.clientWidth), height = Math.max(1, stage.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  });
  resizeObserver.observe(stage);
  selectPose(currentPose);
}
async function replaceModel() {
  const input = document.getElementById("editor-model-file");
  const button = document.getElementById("editor-model-save");
  const file = input.files?.[0];
  if (!file || !file.name.toLowerCase().endsWith(".glb") || file.size > 8 * 1024 * 1024) {
    status.textContent = "Choose a GLB model under 8 MB.";
    return;
  }
  button.disabled = true;
  status.textContent = "Uploading model\u2026";
  try {
    const response = await fetch(`/api/catalog/gears/${gearId}/model`, { method: "PUT", headers: { "content-type": "model/gltf-binary" }, body: file });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not upload model.");
    config.model = data.model;
    await loadPreview(config.model);
    input.value = "";
    status.textContent = "Model replaced.";
  } catch (error) {
    status.textContent = error.message || "Could not upload model.";
  } finally {
    button.disabled = false;
  }
}
async function startGearEditor() {
  document.title = "Cheezburger Editor";
  document.getElementById("editor-title").textContent = "Edit Cheezburger";
  document.querySelector("#editor-denied p").textContent = "Only the gear creator can edit this item.";
  document.getElementById("editor-back").href = "./catalog-item.html?item=cheezburger";
  document.getElementById("editor-denied-back").href = "./catalog-item.html?item=cheezburger";
  const user = host?.user || await (host?.websim || window.websim)?.getUser();
  if (!user?.id || user.username?.toLowerCase() !== "stearly") {
    denied.hidden = false;
    return;
  }
  try {
    const response = await fetch(`/api/catalog/gears/${gearId}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load gear settings.");
    config = (await response.json()).gear;
    document.getElementById("hat-fit-fields").hidden = true;
    document.getElementById("gear-fit-fields").hidden = false;
    document.getElementById("model-replace-field").hidden = false;
    makePoseFields();
    duration.value = config.useDurationMs;
    duration.addEventListener("input", () => {
      config.useDurationMs = Number(duration.value);
      scheduleSave();
    });
    holdButton.addEventListener("click", () => selectPose("hold"));
    useButton.addEventListener("click", () => selectPose("use"));
    document.getElementById("gear-preview-use").addEventListener("click", () => {
      clearTimeout(useTimeout);
      selectPose("use");
      useTimeout = setTimeout(() => selectPose("hold"), config.useDurationMs);
    });
    const fileInput = document.getElementById("editor-model-file");
    const upload = document.getElementById("editor-model-save");
    fileInput.addEventListener("change", () => {
      upload.disabled = !fileInput.files?.[0];
    });
    upload.addEventListener("click", replaceModel);
    main.hidden = false;
    await loadPreview(config.model);
  } catch (error) {
    if (main.hidden) denied.hidden = false;
    else status.textContent = error.message || "The gear editor could not load.";
  }
}
export {
  startGearEditor
};
