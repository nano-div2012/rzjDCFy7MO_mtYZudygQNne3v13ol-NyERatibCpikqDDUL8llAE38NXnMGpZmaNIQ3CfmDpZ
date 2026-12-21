import {
  renderClothingPreview
} from "./chunk-25XT6FMM.js";
import {
  BODY_PARTS,
  DEFAULT_AVATAR,
  FACES,
  applyAvatarAppearance,
  normalizeAvatar,
  renderCapPreview
} from "./chunk-HPZGZVXU.js";
import {
  CATALOG_FACES,
  CATALOG_HATS
} from "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/xbox-avatar.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var partNames = {
  Head_01: "Head",
  Torso_00: "Torso",
  "Left Arm_02": "Left Arm",
  "Right Arm_03": "Right Arm",
  "Left Leg_04": "Left Leg",
  "Right Leg_05": "Right Leg"
};
var collectionRow = document.getElementById("avatar-collection");
var catalogRow = document.getElementById("avatar-catalog");
var bodyColors = document.getElementById("xbox-body-colors");
var avatarItems = document.getElementById("avatar-items");
var avatarCollectionGroup = document.querySelector(".avatar-collection-group");
var avatarCatalogGroup = document.querySelector(".avatar-catalog-group");
var status = document.getElementById("xbox-avatar-status");
var categoryButtons = [...document.querySelectorAll("[data-avatar-category]")];
var characterImages = [
  document.getElementById("xbox-home-character"),
  document.getElementById("xbox-avatar-character")
];
var avatar = normalizeAvatar(DEFAULT_AVATAR);
var accountId = "guest";
var signedIn = false;
var category = null;
var ownedHats = /* @__PURE__ */ new Set();
var ownedFaces = /* @__PURE__ */ new Set();
var ownedClothing = [];
var BLOXXER_TSHIRT = { id: "bloxxer-tshirt", username: "stearly", kind: "tshirt", name: "Bloxxer", price: 0, url: "data:image/png;base64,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", owned: true };
var catalogClothing = [];
var outfits = [];
var previewQueue = Promise.resolve();
var saveQueue = Promise.resolve();
var renderModel = null;
var renderScene = null;
var renderCamera = null;
var renderEngine = null;
var renderVersion = 0;
var loadComplete = false;
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var thumbnailObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    thumbnailObserver.unobserve(entry.target);
    const item = entry.target.item;
    if (!item) continue;
    const art = entry.target.querySelector(".avatar-card-art");
    if (item.type === "hat") {
      renderCapPreview(art, { item: item.data, png: true }).catch(() => {
        art.textContent = "\u25A3";
      });
    } else if (item.type === "shirt" || item.type === "pants" || item.type === "tshirt") {
      const image = document.createElement("img");
      image.alt = "";
      art.replaceChildren(image);
      renderClothingPreview(image, { kind: item.type, url: item.data.url }).catch(() => {
        image.src = item.data.url;
      });
    }
  }
}, { rootMargin: "120px" });
function setStatus(message = "") {
  status.textContent = message;
}
function catalogItems() {
  return [
    ...CATALOG_HATS.map((data) => ({ type: "hat", data })),
    ...CATALOG_FACES.map((data) => ({ type: "face", data })),
    ...catalogClothing.map((data) => ({ type: data.kind, data }))
  ];
}
function collectionItems() {
  if (category === "outfits") return outfits.map((data) => ({ type: "outfit", data }));
  return [
    ...CATALOG_HATS.filter((data) => ownedHats.has(data.id)).map((data) => ({ type: "hat", data })),
    ...ownedClothing.map((data) => ({ type: data.kind, data })),
    ...["default", "johnny", "smile", ...ownedFaces].filter((id, index, list) => list.indexOf(id) === index).map((id) => ({
      type: "face",
      data: { id: "face-" + id, name: FACES[id]?.name || id, image: FACES[id]?.image || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOy8QAAAAQHRSTlMA+ksxcbHPkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1lO1wAAALVJREFUeNrtlcEOwzAIQ4sh8P9/vGRqVtT0MKi2aRI+cWheShLsbSuVSh8Wy1FDEgAle7GI4gQQ0ayNqIUB0gHY6+Zgb8t+Dhgt8B0Au0WSOcS+rbgrReYluZJrsEqlf82Eq/GNWALplcdZALB+3C1OI6m0eFgLpROW7aK+2k5NsDP5VBMajleQJ1joBI9o2zflFm5g5pkKbxioVLAMwhRSD9rmcs0GE54/oXJnqgCUt5RKX9EDzqAB1CxoqLUAAAAASUVORK5CYII=" }
    }))
  ];
}
function visibleInCategory(item) {
  if (!category || category === "body") return true;
  if (category === "outfits") return item.type === "outfit";
  if (category === "hats") return item.type === "hat";
  if (category === "faces") return item.type === "face";
  if (category === "shirts") return item.type === "shirt";
  if (category === "tshirts") return item.type === "tshirt";
  if (category === "pants") return item.type === "pants";
  return true;
}
function isOwned(item) {
  if (item.type === "hat") return ownedHats.has(item.data.id);
  if (item.type === "face") {
    const key = item.data.id.slice(5);
    return ["default", "johnny", "smile"].includes(key) || ownedFaces.has(key);
  }
  return ownedClothing.some((owned) => owned.id === item.data.id);
}
function isWorn(item) {
  if (item.type === "hat") return avatar.hats.includes(item.data.id);
  if (item.type === "shirt" || item.type === "pants" || item.type === "tshirt") return avatar[item.type] === item.data.url;
  if (item.type === "face") return avatar.face === item.data.id.slice(5);
  return false;
}
function makeCard(item, source) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "avatar-card selectable" + (source === "catalog" ? " catalog-card" : "");
  card.item = item;
  const owned = source === "collection" || isOwned(item);
  const worn = isWorn(item);
  card.classList.toggle("worn", worn);
  card.setAttribute("aria-pressed", worn ? "true" : "false");
  card.setAttribute("aria-label", item.data.name + (worn ? ", wearing" : owned ? ", owned" : ", view in catalog"));
  const art = document.createElement("span");
  art.className = "avatar-card-art";
  if (item.type === "face") {
    const image = document.createElement("img");
    image.src = item.data.image;
    image.alt = "";
    art.append(image);
  } else if (item.type === "outfit") {
    art.classList.add("outfit-art");
    art.style.setProperty("--outfit-head", item.data.avatar.colors.Head_01);
    art.style.setProperty("--outfit-torso", item.data.avatar.colors.Torso_00);
    art.innerHTML = '<span class="outfit-head"></span><span class="outfit-torso"></span>';
  } else {
    art.textContent = item.type === "hat" ? "\u25A3" : "\u25E9";
    thumbnailObserver.observe(card);
  }
  const name = document.createElement("span");
  name.className = "avatar-card-name";
  name.textContent = item.data.name;
  card.append(art, name);
  if (source === "catalog" && !owned) {
    const price = document.createElement("span");
    price.className = "price";
    price.textContent = item.data.price ? "R$ " + Number(item.data.price).toLocaleString() : "R$ 0";
    card.append(price);
  }
  card.addEventListener("click", () => activateItem(item, owned));
  return card;
}
function renderRows() {
  thumbnailObserver.disconnect();
  const bodyMode = category === "body";
  avatarItems.hidden = bodyMode;
  bodyColors.hidden = !bodyMode;
  if (bodyMode) {
    collectionRow.replaceChildren();
    catalogRow.replaceChildren();
    return;
  }
  const collection = collectionItems().filter(visibleInCategory);
  const catalog = category === "outfits" ? [] : catalogItems().filter(visibleInCategory);
  avatarCollectionGroup.hidden = false;
  avatarCatalogGroup.hidden = category === "outfits";
  collectionRow.replaceChildren(...collection.map((item) => makeCard(item, "collection")));
  catalogRow.replaceChildren(...catalog.map((item) => makeCard(item, "catalog")));
  if (!collection.length) collectionRow.append(emptyMessage(category === "outfits" ? "No saved outfits" : "Your collection is empty"));
  if (!catalog.length) catalogRow.append(emptyMessage(category === "outfits" ? "Choose an outfit above" : "No items available"));
}
function emptyMessage(message) {
  const empty = document.createElement("span");
  empty.className = "avatar-row-empty";
  empty.textContent = message;
  return empty;
}
function activateItem(item, owned) {
  if (item.type === "outfit") {
    avatar = normalizeAvatar(item.data.avatar);
    setStatus("Outfit equipped.");
    changed();
    return;
  }
  if (!owned) {
    const query = "?item=" + encodeURIComponent(item.data.id);
    if (host?.navigate) host.navigate("catalog-item", { query });
    else window.location.href = "./catalog-item.html" + query;
    return;
  }
  if (item.type === "hat") {
    const hats = avatar.hats.slice();
    if (isWorn(item)) hats.splice(hats.indexOf(item.data.id), 1);
    else if (hats.length < 3) hats.push(item.data.id);
    else {
      setStatus("You can wear up to 3 hats.");
      return;
    }
    avatar.hats = hats;
    avatar.hat = hats[0] || null;
  } else if (item.type === "shirt" || item.type === "pants" || item.type === "tshirt") avatar[item.type] = isWorn(item) ? null : item.data.url;
  else if (item.type === "face") avatar.face = isWorn(item) ? "default" : item.data.id.slice(5);
  setStatus(isWorn(item) ? item.data.name + " equipped." : item.data.name + " removed.");
  changed();
}
function renderBodyColors() {
  bodyColors.replaceChildren();
  for (const part of BODY_PARTS) {
    const label = document.createElement("label");
    label.className = "body-color-choice";
    const name = document.createElement("span");
    name.textContent = partNames[part];
    const input = document.createElement("input");
    input.type = "color";
    input.value = avatar.colors[part];
    input.setAttribute("aria-label", partNames[part] + " color");
    input.addEventListener("input", () => {
      avatar.colors[part] = input.value.toUpperCase();
      queuePreview();
    });
    input.addEventListener("change", () => {
      setStatus(partNames[part] + " color saved.");
      saveAvatar();
    });
    label.append(input, name);
    bodyColors.append(label);
  }
}
function setCategory(next) {
  category = category === next ? null : next;
  categoryButtons.forEach((button) => {
    const active = button.dataset.avatarCategory === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  collectionRow.scrollLeft = 0;
  catalogRow.scrollLeft = 0;
  renderRows();
}
function changed() {
  renderRows();
  renderBodyColors();
  queuePreview();
  saveAvatar();
}
function saveAvatar() {
  const snapshot = normalizeAvatar(avatar);
  saveQueue = saveQueue.catch(() => {
  }).then(async () => {
    try {
      if (signedIn) {
        const response = await fetch("/api/avatar", {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(snapshot)
        });
        if (!response.ok) throw new Error("Could not save character");
      } else {
        localStorage.setItem("larpblox-avatar", JSON.stringify(snapshot));
      }
      const channel = new BroadcastChannel("larpblox-avatar");
      channel.postMessage({ accountId, avatar: snapshot });
      channel.close();
    } catch (error) {
      setStatus("Could not save character. Please try again.");
      console.warn("Could not save XBOX avatar", error);
    }
  });
}
async function makePreviewModel() {
  const gltf = await new GLTFLoader().loadAsync("./r6_roblox_noob_animated.glb");
  renderModel = gltf.scene;
  renderModel.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(renderModel);
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = 5.1 / bounds.getSize(new THREE.Vector3()).y;
  renderModel.scale.setScalar(scale);
  renderModel.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  const idle = gltf.animations.find((clip) => clip.name.includes("Idle") && !clip.name.includes("Idle2"));
  if (idle) {
    const mixer = new THREE.AnimationMixer(renderModel);
    mixer.clipAction(idle).play();
    mixer.setTime(0.15);
  }
  renderScene = new THREE.Scene();
  renderScene.add(new THREE.HemisphereLight(16777215, 14868434, 2));
  const sunlight = new THREE.DirectionalLight(16777215, 2.1);
  sunlight.position.set(-4, 9, 8);
  renderScene.add(sunlight, renderModel);
  renderCamera = new THREE.PerspectiveCamera(34, 360 / 400, 0.1, 100);
  renderCamera.position.set(6.2, 5.5, 12.5);
  renderCamera.lookAt(0, 2.45, 0);
  renderEngine = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderEngine.setPixelRatio(1);
  renderEngine.setSize(360, 400);
  renderEngine.outputColorSpace = THREE.SRGBColorSpace;
  renderEngine.setClearColor(16777215, 0);
  queuePreview();
}
function queuePreview() {
  const snapshot = normalizeAvatar(avatar);
  const version = ++renderVersion;
  previewQueue = previewQueue.catch(() => {
  }).then(async () => {
    if (!renderModel) return;
    await applyAvatarAppearance(renderModel, snapshot);
    renderScene.updateMatrixWorld(true);
    renderEngine.render(renderScene, renderCamera);
    if (version === renderVersion) {
      const src = renderEngine.domElement.toDataURL("image/png");
      for (const image of characterImages) image.src = src;
    }
  });
}
async function loadJson(path, fallback) {
  try {
    const response = await fetch(path);
    return response.ok ? await response.json() : fallback;
  } catch {
    return fallback;
  }
}
async function initXboxAvatar() {
  categoryButtons.forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.avatarCategory)));
  makePreviewModel().catch((error) => console.warn("Could not render XBOX character", error));
  let user = null;
  try {
    user = host?.user || await (host?.userPromise || (host?.websim || window.websim)?.getUser());
  } catch (error) {
    console.warn("Could not read the Websim account in the launcher", error);
  }
  signedIn = Boolean(user?.id && user.username && user.username !== "anonymous");
  if (!signedIn) {
    try {
      const response = await fetch("/api/settings", { cache: "no-store" });
      const account = response.ok ? await response.json() : null;
      if (account?.signedIn && account.username && account.username !== "anonymous") {
        user = { id: account.username, username: account.username, avatar_url: null };
        signedIn = true;
      }
    } catch (error) {
      console.warn("Could not resolve the LARPBLOX account in the launcher", error);
    }
  }
  accountId = user?.id || "guest";
  const username = signedIn ? user.username : "Guest";
  document.getElementById("home-player-name").textContent = username;
  document.getElementById("avatar-player-name").textContent = username;
  if (signedIn) {
    const result = await loadJson("/api/avatar", null);
    avatar = normalizeAvatar(result?.avatar);
  } else {
    try {
      avatar = normalizeAvatar(JSON.parse(localStorage.getItem("larpblox-avatar") || "null"));
    } catch {
      avatar = normalizeAvatar(DEFAULT_AVATAR);
    }
  }
  queuePreview();
  renderBodyColors();
  const [hats, faces, mine, all, savedOutfits] = await Promise.all([
    signedIn ? loadJson("/api/inventory/hats", { hats: [] }) : Promise.resolve({ hats: [] }),
    signedIn ? loadJson("/api/inventory/faces", { faces: [] }) : Promise.resolve({ faces: [] }),
    signedIn ? loadJson("/api/clothing?mine=1", { items: [] }) : Promise.resolve({ items: [] }),
    loadJson("/api/clothing", { items: [] }),
    signedIn ? loadJson("/api/outfits", { outfits: [] }) : Promise.resolve(null)
  ]);
  ownedHats = new Set(hats.hats || []);
  for (const item of CATALOG_HATS) {
    try {
      if (localStorage.getItem(`larpblox-owned:${item.id}:${accountId}`) === "true") ownedHats.add(item.id);
    } catch {
    }
  }
  ownedFaces = new Set(faces.faces || []);
  ownedClothing = [BLOXXER_TSHIRT, ...(mine.items || []).filter((item) => item.id !== BLOXXER_TSHIRT.id)];
  catalogClothing = [BLOXXER_TSHIRT, ...(all.items || []).filter((item) => item.id !== BLOXXER_TSHIRT.id)];
  if (signedIn) outfits = savedOutfits?.outfits || [];
  else {
    try {
      outfits = JSON.parse(localStorage.getItem("larpblox-outfits") || "[]");
    } catch {
      outfits = [];
    }
  }
  outfits = outfits.filter((item) => item?.avatar && item?.name).map((item) => ({ ...item, avatar: normalizeAvatar(item.avatar) }));
  loadComplete = true;
  renderRows();
  try {
    const channel = new BroadcastChannel("larpblox-avatar");
    channel.onmessage = (event) => {
      if (event.data?.accountId !== accountId || !event.data.avatar) return;
      avatar = normalizeAvatar(event.data.avatar);
      renderRows();
      renderBodyColors();
      queuePreview();
    };
  } catch {
  }
}
renderRows();
initXboxAvatar();

// larpblox_v8/xbox-gamepad.js
var launcher = document.getElementById("launcher");
var quitDialog = document.getElementById("quit-dialog");
var quitSure = document.getElementById("quit-sure");
var quitNo = document.getElementById("quit-no");
var notice = document.getElementById("launcher-notice");
var noticeClose = document.getElementById("launcher-notice-close");
var DPAD_KEYS = { 12: "ArrowUp", 13: "ArrowDown", 14: "ArrowLeft", 15: "ArrowRight" };
var STICK_THRESHOLD = 0.6;
var REPEAT_DELAY = 380;
var REPEAT_RATE = 140;
var previousPressed = /* @__PURE__ */ new Set();
var heldDirection = null;
var nextRepeat = 0;
function press(key) {
  window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
}
function isBegun() {
  return !launcher.hidden;
}
function moveInQuitDialog(key) {
  if (key !== "ArrowLeft" && key !== "ArrowRight") return;
  (document.activeElement === quitSure ? quitNo : quitSure).focus();
}
function handleDialogButton(index) {
  if (quitDialog.open) {
    if (index === 0 && quitDialog.contains(document.activeElement)) document.activeElement.click();
    else if (index === 1) quitNo.click();
  } else if (notice.open && (index === 0 || index === 1)) {
    noticeClose.click();
  }
}
function poll(now) {
  requestAnimationFrame(poll);
  const pads = [...navigator.getGamepads ? navigator.getGamepads() : []].filter((pad) => pad?.connected);
  if (!pads.length) {
    previousPressed.clear();
    heldDirection = null;
    return;
  }
  const pressed = /* @__PURE__ */ new Set();
  let direction = null;
  for (const pad of pads) {
    pad.buttons.forEach((button, index) => {
      if (button.pressed) pressed.add(index);
    });
    const x = pad.axes[0] || 0;
    const y = pad.axes[1] || 0;
    if (Math.max(Math.abs(x), Math.abs(y)) > STICK_THRESHOLD) {
      direction = Math.abs(x) > Math.abs(y) ? x > 0 ? "ArrowRight" : "ArrowLeft" : y > 0 ? "ArrowDown" : "ArrowUp";
    }
  }
  for (const [index, key] of Object.entries(DPAD_KEYS)) {
    if (pressed.has(Number(index))) direction = key;
  }
  if (direction && (direction !== heldDirection || now >= nextRepeat)) {
    nextRepeat = now + (direction === heldDirection ? REPEAT_RATE : REPEAT_DELAY);
    if (quitDialog.open) moveInQuitDialog(direction);
    else if (!notice.open) press(direction);
  }
  heldDirection = direction;
  const fresh = [...pressed].filter((index) => !previousPressed.has(index));
  previousPressed.clear();
  pressed.forEach((index) => previousPressed.add(index));
  for (const index of fresh) {
    if (!isBegun()) press("Enter");
    else if (quitDialog.open || notice.open) handleDialogButton(index);
    else if (index === 0) press("Enter");
    else if (index === 1) press("Escape");
    else if (index === 3) press("q");
  }
}
window.addEventListener("gamepaddisconnected", () => {
  heldDirection = null;
});
requestAnimationFrame(poll);

// larpblox_v8/xbox.js
var splash = document.getElementById("splash");
var launcher2 = document.getElementById("launcher");
var beginButton = document.getElementById("begin-button");
var pages = [...document.querySelectorAll(".launcher-page")];
var navButtons = [...document.querySelectorAll(".nav-button")];
var music = document.getElementById("xbox-music");
var quitDialog2 = document.getElementById("quit-dialog");
var quitSureButton = document.getElementById("quit-sure");
var quitNoButton = document.getElementById("quit-no");
var launcherHost = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var sounds = {
  press: new Audio("./01. Button Press.mp3"),
  move: new Audio("./03. Move Selection.mp3"),
  screen: new Audio("./07. Screen Change.mp3")
};
music.volume = 0.48;
sounds.press.volume = 0.65;
sounds.move.volume = 0.48;
sounds.screen.volume = 0.62;
var begun = false;
var currentPage = "home";
var lastMenuPage = "home";
var selected = null;
var switching = false;
var switchTimer = 0;
var games = [];
var gamesById = /* @__PURE__ */ new Map();
var currentPreviewGameId = "";
var favoriteRequestId = 0;
var favoritePending = false;
var favoriteState = { favorite: false, canFavorite: false, count: 0 };
function play(name) {
  const sound = sounds[name].cloneNode();
  sound.volume = sounds[name].volume;
  sound.play().catch(() => {
  });
}
function select(element, sound = true) {
  if (!element || element === selected) return;
  selected?.classList.remove("selected");
  selected = element;
  selected.classList.add("selected");
  if (sound) play("move");
}
function visibleChoices() {
  const page = document.getElementById("page-" + currentPage);
  return [...page.querySelectorAll(".selectable:not([disabled])")].filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
}
function gameArt(game) {
  return game.id === "baseplate" ? "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ic2t5IiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjNTZjOWZmIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U4ZjhmZiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZ3JvdW5kIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjODdjYTYyIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM5N2M0ZCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIzMiIgZmlsbD0idXJsKCNza3kpIi8+CiAgPGNpcmNsZSBjeD0iMzg1IiBjeT0iMTEyIiByPSI0OCIgZmlsbD0iI2ZmZjNiMCIvPgogIDxwYXRoIGQ9Ik0wIDMxMCA1MTIgMjUwdjI2MkgwWiIgZmlsbD0idXJsKCNncm91bmQpIi8+CiAgPHBhdGggZD0ibTAgMzEwIDUxMi02MHY0MkwwIDM1NVoiIGZpbGw9IiNiOWUxN2IiLz4KICA8ZyBzdHJva2U9IiMyNDU0M2MiIHN0cm9rZS13aWR0aD0iOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICA8cGF0aCBkPSJtODAgMzUyIDE0NS00NSAxMTYgMzYtMTQ1IDQ4WiIgZmlsbD0iI2M1ZThmNCIvPgogICAgPHBhdGggZD0ibTgwIDM1MiAxMTYgMzl2NjZMODAgNDE0WiIgZmlsbD0iIzc4YjdkMiIvPgogICAgPHBhdGggZD0ibTE5NiAzOTEgMTQ1LTQ4djY4bC0xNDUgNDZaIiBmaWxsPSIjNTk5OWI5Ii8+CiAgICA8cGF0aCBkPSJtMjEzIDI5NCA3Mi0yMyA1OCAxOS03MyAyNFoiIGZpbGw9IiNmMmY3ZjYiLz4KICAgIDxwYXRoIGQ9Im0yMTMgMjk0IDU3IDIwdjQzbC01Ny0yMFoiIGZpbGw9IiNkMmU2ZTYiLz4KICAgIDxwYXRoIGQ9Im0yNzAgMzE0IDczLTI0djQzbC03MyAyNFoiIGZpbGw9IiNhZWNmY2UiLz4KICA8L2c+CiAgPHBhdGggZD0ibTAgNDU4IDUxMi04NnYxNDBIMFoiIGZpbGw9IiMyODY3NDYiIG9wYWNpdHk9Ii43MiIvPgogIDx0ZXh0IHg9IjI1NiIgeT0iNDgwIiBmaWxsPSIjZmZmIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNyIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPkJBU0VQTEFURTwvdGV4dD4KPC9zdmc+Cg==" : game.iconUrl || "";
}
function gameCard(game, className = "games-card") {
  const card = document.createElement("button");
  card.type = "button";
  card.className = className + " selectable";
  card.dataset.preview = game.id;
  card.setAttribute("aria-label", "View " + game.name);
  if (!gameArt(game)) {
    const fallback = document.createElement("span");
    fallback.className = "game-card-fallback";
    fallback.textContent = game.name;
    card.append(fallback);
    return card;
  }
  const image = document.createElement("img");
  image.className = "game-card-image";
  image.alt = "";
  image.src = gameArt(game);
  image.onerror = () => {
    const fallback = document.createElement("span");
    fallback.className = "game-card-fallback";
    fallback.textContent = game.name;
    image.replaceWith(fallback);
  };
  card.append(image);
  return card;
}
function renderGameRows() {
  const featured = [...games].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const popular = [...games].sort((a, b) => (b.weeklyPlays || 0) - (a.weeklyPlays || 0));
  const rated = [...games].sort((a, b) => (b.likes || 0) - (a.likes || 0));
  const groups = { featured, popular, rated };
  for (const [name, list] of Object.entries(groups)) {
    const grid = document.querySelector(`.games-grid[data-group="${name}"]`);
    grid.replaceChildren(...list.map((game) => gameCard(game)));
  }
  const favorites = document.getElementById("xbox-favorites");
  favorites.replaceChildren(...popular.slice(0, 3).map((game) => gameCard(game, "home-game-card")));
  const homeFeatured = document.getElementById("xbox-featured");
  homeFeatured.replaceChildren(...featured.slice(0, 6).map((game) => gameCard(game, "featured-tile selectable")));
}
async function loadGames() {
  try {
    const response = await fetch("/api/game-rankings");
    if (!response.ok) throw new Error("Could not load games");
    const data = await response.json();
    games = Array.isArray(data.games) ? data.games : [];
  } catch (error) {
    console.warn("Could not load launcher game icons", error);
    games = [{ id: "baseplate", username: "LARPBLOX", name: "Baseplate", description: "", iconUrl: "", createdAt: "", visits: 0, weeklyPlays: 0, likes: 0 }];
  }
  gamesById = new Map(games.map((game) => [game.id, game]));
  renderGameRows();
}
function openGamePreview(id) {
  const selectedGame = gamesById.get(id) || games[0] || null;
  if (selectedGame) {
    currentPreviewGameId = selectedGame.id;
    document.getElementById("xbox-preview-title").textContent = selectedGame.name;
    const art = document.getElementById("xbox-preview-art");
    art.src = gameArt(selectedGame) || "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ic2t5IiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjNTZjOWZmIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U4ZjhmZiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZ3JvdW5kIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjODdjYTYyIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM5N2M0ZCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIzMiIgZmlsbD0idXJsKCNza3kpIi8+CiAgPGNpcmNsZSBjeD0iMzg1IiBjeT0iMTEyIiByPSI0OCIgZmlsbD0iI2ZmZjNiMCIvPgogIDxwYXRoIGQ9Ik0wIDMxMCA1MTIgMjUwdjI2MkgwWiIgZmlsbD0idXJsKCNncm91bmQpIi8+CiAgPHBhdGggZD0ibTAgMzEwIDUxMi02MHY0MkwwIDM1NVoiIGZpbGw9IiNiOWUxN2IiLz4KICA8ZyBzdHJva2U9IiMyNDU0M2MiIHN0cm9rZS13aWR0aD0iOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICA8cGF0aCBkPSJtODAgMzUyIDE0NS00NSAxMTYgMzYtMTQ1IDQ4WiIgZmlsbD0iI2M1ZThmNCIvPgogICAgPHBhdGggZD0ibTgwIDM1MiAxMTYgMzl2NjZMODAgNDE0WiIgZmlsbD0iIzc4YjdkMiIvPgogICAgPHBhdGggZD0ibTE5NiAzOTEgMTQ1LTQ4djY4bC0xNDUgNDZaIiBmaWxsPSIjNTk5OWI5Ii8+CiAgICA8cGF0aCBkPSJtMjEzIDI5NCA3Mi0yMyA1OCAxOS03MyAyNFoiIGZpbGw9IiNmMmY3ZjYiLz4KICAgIDxwYXRoIGQ9Im0yMTMgMjk0IDU3IDIwdjQzbC01Ny0yMFoiIGZpbGw9IiNkMmU2ZTYiLz4KICAgIDxwYXRoIGQ9Im0yNzAgMzE0IDczLTI0djQzbC03MyAyNFoiIGZpbGw9IiNhZWNmY2UiLz4KICA8L2c+CiAgPHBhdGggZD0ibTAgNDU4IDUxMi04NnYxNDBIMFoiIGZpbGw9IiMyODY3NDYiIG9wYWNpdHk9Ii43MiIvPgogIDx0ZXh0IHg9IjI1NiIgeT0iNDgwIiBmaWxsPSIjZmZmIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNyIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPkJBU0VQTEFURTwvdGV4dD4KPC9zdmc+Cg==";
    art.onerror = () => {
      art.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0ic2t5IiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjNTZjOWZmIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U4ZjhmZiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZ3JvdW5kIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjODdjYTYyIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM5N2M0ZCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIzMiIgZmlsbD0idXJsKCNza3kpIi8+CiAgPGNpcmNsZSBjeD0iMzg1IiBjeT0iMTEyIiByPSI0OCIgZmlsbD0iI2ZmZjNiMCIvPgogIDxwYXRoIGQ9Ik0wIDMxMCA1MTIgMjUwdjI2MkgwWiIgZmlsbD0idXJsKCNncm91bmQpIi8+CiAgPHBhdGggZD0ibTAgMzEwIDUxMi02MHY0MkwwIDM1NVoiIGZpbGw9IiNiOWUxN2IiLz4KICA8ZyBzdHJva2U9IiMyNDU0M2MiIHN0cm9rZS13aWR0aD0iOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICA8cGF0aCBkPSJtODAgMzUyIDE0NS00NSAxMTYgMzYtMTQ1IDQ4WiIgZmlsbD0iI2M1ZThmNCIvPgogICAgPHBhdGggZD0ibTgwIDM1MiAxMTYgMzl2NjZMODAgNDE0WiIgZmlsbD0iIzc4YjdkMiIvPgogICAgPHBhdGggZD0ibTE5NiAzOTEgMTQ1LTQ4djY4bC0xNDUgNDZaIiBmaWxsPSIjNTk5OWI5Ii8+CiAgICA8cGF0aCBkPSJtMjEzIDI5NCA3Mi0yMyA1OCAxOS03MyAyNFoiIGZpbGw9IiNmMmY3ZjYiLz4KICAgIDxwYXRoIGQ9Im0yMTMgMjk0IDU3IDIwdjQzbC01Ny0yMFoiIGZpbGw9IiNkMmU2ZTYiLz4KICAgIDxwYXRoIGQ9Im0yNzAgMzE0IDczLTI0djQzbC03MyAyNFoiIGZpbGw9IiNhZWNmY2UiLz4KICA8L2c+CiAgPHBhdGggZD0ibTAgNDU4IDUxMi04NnYxNDBIMFoiIGZpbGw9IiMyODY3NDYiIG9wYWNpdHk9Ii43MiIvPgogIDx0ZXh0IHg9IjI1NiIgeT0iNDgwIiBmaWxsPSIjZmZmIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNyIgZm9udC13ZWlnaHQ9IjcwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPkJBU0VQTEFURTwvdGV4dD4KPC9zdmc+Cg==";
    };
    art.alt = selectedGame.name + " game icon";
    document.getElementById("xbox-preview-description").textContent = selectedGame.description || "";
    document.getElementById("xbox-preview-creator").textContent = selectedGame.username || "LARPBLOX";
    document.getElementById("xbox-preview-date").textContent = selectedGame.createdAt ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(selectedGame.createdAt)) : "\u2014";
    document.getElementById("xbox-preview-visits").textContent = Number(selectedGame.visits || 0).toLocaleString();
    document.getElementById("xbox-preview-likes").textContent = Number(selectedGame.likes || 0).toLocaleString();
    document.getElementById("xbox-preview-join").href = selectedGame.id === "baseplate" ? "./game.html" : "./game.html?place=" + encodeURIComponent(selectedGame.id);
    loadGameFavorite(selectedGame.id);
  }
  showPage("preview");
}
var favoriteButton = document.getElementById("favorite-button");
var favoriteCount = document.getElementById("xbox-preview-favorite-count");
var favoriteFeedback = document.getElementById("xbox-favorite-feedback");
function renderGameFavorite() {
  favoriteButton.disabled = !favoriteState.canFavorite || favoritePending;
  favoriteButton.setAttribute("aria-pressed", String(favoriteState.favorite));
  favoriteButton.setAttribute("aria-label", favoriteState.favorite ? "Remove from favorites" : "Add to favorites");
  favoriteButton.title = favoriteState.canFavorite ? favoriteState.favorite ? "Remove from favorites" : "Add to favorites" : "Sign in to favorite games";
  favoriteCount.textContent = Number(favoriteState.count || 0).toLocaleString();
}
async function loadGameFavorite(gameId) {
  const requestId = ++favoriteRequestId;
  favoritePending = false;
  favoriteState = { favorite: false, canFavorite: false, count: 0 };
  favoriteCount.textContent = "\u2026";
  renderGameFavorite();
  favoriteButton.disabled = true;
  favoriteFeedback.textContent = "";
  try {
    const response = await fetch("/api/game-favorites?gameId=" + encodeURIComponent(gameId), { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load favorites.");
    if (requestId !== favoriteRequestId || gameId !== currentPreviewGameId) return;
    favoriteState = { favorite: Boolean(result.favorite), canFavorite: Boolean(result.canFavorite), count: Number(result.count || 0) };
    renderGameFavorite();
  } catch (error) {
    if (requestId === favoriteRequestId) favoriteFeedback.textContent = error.message;
  }
}
function selectFirst() {
  select(visibleChoices()[0], false);
}
function begin() {
  if (begun) return;
  begun = true;
  play("press");
  music.play().catch(() => {
  });
  launcher2.hidden = false;
  launcher2.classList.add("entering");
  splash.classList.add("is-leaving");
  setTimeout(() => {
    splash.hidden = true;
    launcher2.classList.remove("entering");
    selectFirst();
  }, 460);
}
function showPage(next) {
  if (!begun || switching || next === currentPage) return;
  const outgoing = document.getElementById("page-" + currentPage);
  const incoming = document.getElementById("page-" + next);
  if (!incoming) return;
  if (currentPage !== "preview") lastMenuPage = currentPage;
  selected?.classList.remove("selected");
  selected = null;
  switching = true;
  play("screen");
  outgoing.classList.add("leaving");
  clearTimeout(switchTimer);
  switchTimer = setTimeout(() => {
    outgoing.hidden = true;
    outgoing.classList.remove("active", "leaving");
    incoming.hidden = false;
    incoming.classList.add("active", "arriving");
    currentPage = next;
    navButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.page === (next === "preview" ? lastMenuPage : next));
    });
    selectFirst();
    setTimeout(() => {
      incoming.classList.remove("arriving");
      switching = false;
    }, 360);
  }, 140);
}
function showNotice(message) {
  const dialog = document.getElementById("launcher-notice");
  document.getElementById("launcher-notice-text").textContent = message;
  dialog.showModal();
  document.getElementById("launcher-notice-close").focus();
}
beginButton.addEventListener("click", begin);
splash.addEventListener("click", begin);
launcher2.addEventListener("pointerover", (event) => {
  const target = event.target.closest(".selectable, .nav-button");
  if (target && target !== selected) select(target);
});
launcher2.addEventListener("focusin", (event) => {
  const target = event.target.closest(".selectable, .nav-button");
  if (target) select(target);
});
launcher2.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;
  play("press");
  if (target.dataset.page) showPage(target.dataset.page);
  else if (target.dataset.preview) openGamePreview(target.dataset.preview);
  else if (target.id === "preview-back") showPage(lastMenuPage);
  else if (target.id === "games-search-button") showNotice("Search games on the LARPBLOX website.");
  else if (target.dataset.robux) showNotice("Robux purchases are available on the LARPBLOX website.");
});
navButtons.forEach((button) => button.addEventListener("click", () => showPage(button.dataset.page)));
favoriteButton.addEventListener("click", async () => {
  if (!favoriteState.canFavorite || favoritePending || !currentPreviewGameId) return;
  const gameId = currentPreviewGameId;
  favoritePending = true;
  renderGameFavorite();
  favoriteFeedback.textContent = "";
  try {
    const response = await fetch("/api/game-favorites?gameId=" + encodeURIComponent(gameId), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ favorite: !favoriteState.favorite })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not update favorite.");
    if (gameId === currentPreviewGameId) {
      favoriteState = { favorite: Boolean(result.favorite), canFavorite: Boolean(result.canFavorite), count: Number(result.count || 0) };
      favoriteFeedback.textContent = result.favorite ? "Added to favorites." : "Removed from favorites.";
    }
  } catch (error) {
    if (gameId === currentPreviewGameId) favoriteFeedback.textContent = error.message;
  } finally {
    if (gameId === currentPreviewGameId) {
      favoritePending = false;
      renderGameFavorite();
    }
  }
});
document.getElementById("launcher-notice-close").addEventListener("click", () => {
  play("press");
  document.getElementById("launcher-notice").close();
});
quitNoButton.addEventListener("click", () => {
  play("press");
  quitDialog2.close();
});
quitSureButton.addEventListener("click", () => {
  play("press");
  quitDialog2.close();
  if (launcherHost?.navigate) launcherHost.navigate("home");
  else window.location.href = "./index.html";
});
function moveSelection(direction) {
  if (selected && (direction === "left" || direction === "right")) {
    const row = selected.closest(".avatar-row, .games-grid");
    if (row) {
      const siblings = [...row.querySelectorAll(".selectable")].filter((item) => !item.disabled);
      const index = siblings.indexOf(selected);
      const nextIndex = index + (direction === "right" ? 1 : -1);
      if (nextIndex >= 0 && nextIndex < siblings.length) {
        select(siblings[nextIndex]);
        selected.scrollIntoView({ block: "nearest", inline: "center" });
        return;
      }
    }
  }
  const choices = [...visibleChoices(), ...navButtons.filter((button) => !button.disabled)];
  if (!choices.length) return;
  if (!selected || !choices.includes(selected)) {
    select(choices[0]);
    return;
  }
  const origin = selected.getBoundingClientRect();
  const ox = origin.left + origin.width / 2;
  const oy = origin.top + origin.height / 2;
  let best = null;
  let bestScore = Infinity;
  for (const choice of choices) {
    if (choice === selected) continue;
    const rect = choice.getBoundingClientRect();
    const dx = rect.left + rect.width / 2 - ox;
    const dy = rect.top + rect.height / 2 - oy;
    const primary = direction === "left" ? -dx : direction === "right" ? dx : direction === "up" ? -dy : dy;
    const secondary = direction === "left" || direction === "right" ? Math.abs(dy) : Math.abs(dx);
    if (primary <= 8) continue;
    const score = primary + secondary * 2.1;
    if (score < bestScore) {
      best = choice;
      bestScore = score;
    }
  }
  if (best) {
    select(best);
    best.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}
window.addEventListener("keydown", (event) => {
  if (!begun) {
    if (event.key !== "Tab" && event.key !== "Shift" && event.key !== "Control" && event.key !== "Alt" && event.key !== "Meta") {
      event.preventDefault();
      begin();
    }
    return;
  }
  if (document.getElementById("launcher-notice").open) return;
  if (quitDialog2.open) {
    if (event.key === "Escape" || event.key === "Backspace") {
      event.preventDefault();
      quitDialog2.close();
      play("press");
    }
    return;
  }
  if (currentPage === "home" && event.key.toLowerCase() === "q") {
    event.preventDefault();
    play("press");
    quitDialog2.showModal();
    quitSureButton.focus();
    return;
  }
  if (event.key === "Escape" || event.key === "Backspace") {
    if (currentPage === "preview") {
      event.preventDefault();
      play("press");
      showPage(lastMenuPage);
    }
    return;
  }
  const arrow = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[event.key];
  if (arrow) {
    event.preventDefault();
    moveSelection(arrow);
    return;
  }
  if (event.key === "Enter" || event.key === " ") {
    if (selected) {
      event.preventDefault();
      selected.click();
    }
  }
});
loadGames();
