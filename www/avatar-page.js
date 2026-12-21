import {
  HOLD_ARM_ROTATION
} from "./chunk-HIBEPVNK.js";
import {
  renderBodyBundlePreview,
  renderBodyPartPreview,
  renderClothingPreview
} from "./chunk-25XT6FMM.js";
import {
  BODY_BUNDLES,
  BODY_PARTS,
  BODY_SLOTS,
  DEFAULT_AVATAR,
  FACES,
  applyAvatarAppearance,
  normalizeAvatar,
  renderCapPreview
} from "./chunk-HPZGZVXU.js";
import {
  CATALOG_FACES,
  CATALOG_GEARS,
  CATALOG_HATS
} from "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/avatar-page.js
import * as THREE2 from "three";
import { GLTFLoader as GLTFLoader2 } from "three/addons/loaders/GLTFLoader.js";
import { clone as cloneSkeleton } from "three/addons/utils/SkeletonUtils.js";

// larpblox_v8/r15-avatar.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var R15_BODY_PARTS = [
  "Head",
  "UpperTorso",
  "LowerTorso",
  "LeftUpperArm",
  "LeftLowerArm",
  "LeftHand",
  "RightUpperArm",
  "RightLowerArm",
  "RightHand",
  "LeftUpperLeg",
  "LeftLowerLeg",
  "LeftFoot",
  "RightUpperLeg",
  "RightLowerLeg",
  "RightFoot"
];
var DEFAULT_R15_AVATAR = Object.freeze({
  face: "default",
  colors: Object.freeze(Object.fromEntries(R15_BODY_PARTS.map((part) => [
    part,
    part === "UpperTorso" || part === "LowerTorso" ? "#0D69AC" : part.includes("Leg") || part.includes("Foot") ? "#A4BD47" : "#F5CD30"
  ])))
});
function normalizeR15Avatar(input) {
  const colors = Object.fromEntries(R15_BODY_PARTS.map((part) => {
    const value = input?.colors?.[part];
    return [part, typeof value === "string" && /^#[\da-f]{6}$/i.test(value) ? value.toUpperCase() : DEFAULT_R15_AVATAR.colors[part]];
  }));
  return { face: ["default", "johnny", "smile"].includes(input?.face) ? input.face : "default", colors };
}
var colorsByNode = new Map(R15_BODY_PARTS.map((part) => [part.toLowerCase(), part]));
var loadedFaceTextures = /* @__PURE__ */ new Map();
function loadFaceTexture(face) {
  const source = { default: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOy8QAAAAQHRSTlMA+ksxcbHPkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1lO1wAAALVJREFUeNrtlcEOwzAIQ4sh8P9/vGRqVtT0MKi2aRI+cWheShLsbSuVSh8Wy1FDEgAle7GI4gQQ0ayNqIUB0gHY6+Zgb8t+Dhgt8B0Au0WSOcS+rbgrReYluZJrsEqlf82Eq/GNWALplcdZALB+3C1OI6m0eFgLpROW7aK+2k5NsDP5VBMajleQJ1joBI9o2zflFm5g5pkKbxioVLAMwhRSD9rmcs0GE54/oXJnqgCUt5RKX9EDzqAB1CxoqLUAAAAASUVORK5CYII=", johnny: "./man.png", smile: "data:image/webp;base64,UklGRrgBAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSDoBAAABkHNb27FHd8zKtp3Wtm07pd3atp30Wd8/iDX2dLY9cw0+rfsrvyYiJoDklxM7zESF99jJgOtDDCkJs7yKZTV+NcA9c2FFv/DYiZ3CHPA2UFgv8CWBneou8DlRiOIM8KOQndI68CFKCI0C37LYURfw1FVYPfDOm1/0Zwi0hPm8xr4OP82xKxEkXLXjRirJoIY+iVYzIPlq9wZr6Vg3eHAZQ7l0yjDOpRl72tLQ2kMLF6dHXzKkkf7lsTMXxQHsG0lmtI9BRS5kfxu9KpIo9+COPfHN//KpWpKqT18KiLFyL55lKYijkPkMfcqcSGcHL9t1ROm0vcSuLvE23AYEESr/qYQLfmPbiLjrDXzCy8W82KD0lZf4NKBH/JUyTgB8efsTOMlUIpk0KFy8fPfx+nKRAcmusYeXGck5AlZQOCBYAAAAUAQAnQEqQABAAD8lirNVrimkIyoJccAkiWkAA+HJtiUYyRoEjWE8/eoYAAD+7/wCxS5IQHCmrbHSJBtq/kcGWaxFfqEmetrHafgM5Jofl5wywXd8haAAAA==" }[face] || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOy8QAAAAQHRSTlMA+ksxcbHPkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1lO1wAAALVJREFUeNrtlcEOwzAIQ4sh8P9/vGRqVtT0MKi2aRI+cWheShLsbSuVSh8Wy1FDEgAle7GI4gQQ0ayNqIUB0gHY6+Zgb8t+Dhgt8B0Au0WSOcS+rbgrReYluZJrsEqlf82Eq/GNWALplcdZALB+3C1OI6m0eFgLpROW7aK+2k5NsDP5VBMajleQJ1joBI9o2zflFm5g5pkKbxioVLAMwhRSD9rmcs0GE54/oXJnqgCUt5RKX9EDzqAB1CxoqLUAAAAASUVORK5CYII=";
  if (!loadedFaceTextures.has(source)) loadedFaceTextures.set(source, new THREE.TextureLoader().load(source, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
  }));
  return loadedFaceTextures.get(source);
}
function applyR15Appearance(model, input) {
  const avatar2 = normalizeR15Avatar(input);
  model.traverse((object) => {
    if (!object.isMesh) return;
    let parent = object;
    let part = null;
    while (parent && !part) {
      part = colorsByNode.get(String(parent.name || "").replace(/_Geo$/i, "").toLowerCase());
      parent = parent.parent;
    }
    if (!part) return;
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      material.color.set(avatar2.colors[part]);
      material.needsUpdate = true;
    }
  });
  const faceAnchor = model.getObjectByName("FaceFront_Att");
  if (faceAnchor) {
    let decal = model.userData.r15FaceDecal;
    if (!decal) {
      const headMesh = model.getObjectByName("Head_Geo");
      headMesh?.geometry.computeBoundingBox();
      const size = headMesh?.geometry.boundingBox?.getSize(new THREE.Vector3()) || new THREE.Vector3(0.012, 0.01, 0);
      const material = new THREE.MeshBasicMaterial({ map: loadFaceTexture(avatar2.face), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
      decal = new THREE.Mesh(new THREE.PlaneGeometry(size.x * 0.72, size.y * 0.38), material);
      decal.position.z = 2e-4;
      decal.renderOrder = 2;
      faceAnchor.add(decal);
      model.userData.r15FaceDecal = decal;
      model.userData.r15Face = avatar2.face;
    } else if (model.userData.r15Face !== avatar2.face) {
      decal.material.map = loadFaceTexture(avatar2.face);
      decal.material.needsUpdate = true;
      model.userData.r15Face = avatar2.face;
    }
  }
}

// larpblox_v8/avatar-page.js
var paidFaceKeys = CATALOG_FACES.map((item) => item.id.slice(5));
for (const item of CATALOG_FACES) {
  const key = item.id.slice(5);
  if (!FACES[key]) FACES[key] = { name: item.name, image: item.image };
}
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host) {
  const routes = { "index.html": "home", "games.html": "games", "catalog.html": "catalog", "robux.html": "robux", "promocodes.html": "promocodes", "develop.html": "develop", "avatar.html": "avatar", "profile.html": "profile" };
  document.querySelectorAll('a[href^="./"]').forEach((link) => {
    const view = routes[link.getAttribute("href").slice(2)];
    if (!view) return;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      host.navigate(view);
    });
  });
}
var usernameLabel = document.getElementById("sidebar-username");
var previewImage = document.getElementById("character-preview");
var inventory = document.getElementById("face-inventory");
var hatInventory = document.getElementById("hat-inventory");
var packageInventory = document.getElementById("package-inventory");
var bodyPartInventory = document.getElementById("body-part-inventory");
var gearInventory = document.getElementById("gear-inventory");
var worn = document.getElementById("worn-face");
var colorPicker = document.getElementById("body-color-picker");
var saveStatus = document.getElementById("avatar-save-status");
var avatarShell = document.querySelector(".avatar-shell");
var r15ColorList = document.getElementById("r15-color-list");
var rigSaveStatus = document.getElementById("rig-save-status");
var r15FacePicker = document.querySelector(".r15-face-picker");
var r15FaceSelect = document.getElementById("r15-face-select");
var wardrobeTab = document.getElementById("wardrobe-tab");
var outfitsTab = document.getElementById("outfits-tab");
var robloxImportTab = document.getElementById("roblox-import-tab");
var wardrobePanel = document.getElementById("wardrobe-panel");
var outfitsPanel = document.getElementById("outfits-panel");
var robloxImportPanel = document.getElementById("roblox-import-panel");
var clothingPanel = document.getElementById("clothing-panel");
var clothingImage = document.getElementById("clothing-image");
var clothingUploadButton = document.getElementById("clothing-upload-button");
var clothingRemoveButton = document.getElementById("clothing-remove-button");
var clothingTemplateDownload = document.getElementById("clothing-template-download");
var clothingFile = document.getElementById("clothing-file");
var clothingStatus = document.getElementById("clothing-status");
var clothingName = document.getElementById("clothing-name");
var ownedClothingHost = document.getElementById("owned-clothing");
var createOutfitButton = document.getElementById("create-outfit-button");
var outfitGrid = document.getElementById("outfit-grid");
var outfitStatus = document.getElementById("outfit-status");
var outfitPageCount = document.getElementById("outfit-page-count");
var outfitPrev = document.getElementById("outfit-prev");
var outfitNext = document.getElementById("outfit-next");
var outfitDialogBackdrop = document.getElementById("outfit-dialog-backdrop");
var outfitDialogTitle = document.getElementById("outfit-dialog-title");
var outfitDialogDescription = document.getElementById("outfit-dialog-description");
var outfitNameLabel = document.getElementById("outfit-name-label");
var outfitNameInput = document.getElementById("outfit-name");
var outfitDialogError = document.getElementById("outfit-dialog-error");
var outfitDialogSubmit = document.getElementById("outfit-dialog-submit");
var OUTFITS_PER_PAGE = 8;
var avatar = normalizeAvatar(DEFAULT_AVATAR);
var r15Avatar = normalizeR15Avatar(DEFAULT_R15_AVATAR);
var avatarRig = "R6";
var r15PreviewModel = null;
var r6PreviewModel = null;
var r15PreviewAnimator = null;
var signedIn = false;
var accountId = "guest";
var ownedHatIds = /* @__PURE__ */ new Set();
var ownedGearIds = /* @__PURE__ */ new Set();
var ownedBodyBundleIds = /* @__PURE__ */ new Set();
var ownedFaceIds = /* @__PURE__ */ new Set();
var BLOXXER_TSHIRT = { id: "bloxxer-tshirt", username: "stearly", creator: false, kind: "tshirt", name: "Bloxxer", price: 0, url: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEWfXSLZm1oTGyHZkyxZHAvlZ0sdDwzi05wjFg5qUSFeEAuhKRPZJBXt0WjHZitLDwvbqIupomLt6tAuGg4AdHSxhC2KGg6gfUcAAH8A//8AAP93eUwAAACxBQHJCALNFguRAwH9+879+LDvJxPxpy73NyP99JXRJRTrFwj26ox0AgL9/ub3Ry70tkz3NBu1EwjzZkkBAgvSRyz3VDovCgoGGBj1szf32Gn85ngXFQ5xCAaQKBLNZS8IBwkoJhhRCAfX1HCJAAAAQHRSTlP9/xz/5P9o/6HqpPb///9t//z/3AL/r/4CAQH4AP7//v3////////+///6//////r/Lf7/TQ////9xzvz/VIiT86JVuwAABJdJREFUeNrtl2dz4kgQhmc0yglw2t07jzSAshFCItjk//+vrnuEAzZcwbrq6j5sV4ELcD/qfjuMRB6/aeQP4L8BzOffA8xWjj2b//U7gFq+iyDgXNgdRbkWUN/u8E+VZWEIDL5SrgTsvB4QlHCIBgxxHWCmWkkCBOXBQUCaZdX87gpApxAOHSS95eNPpfPgpAJsZe+VSwG2gKQdYzAAApipcsFBh0K/DDBbcZBeBOuWsLU8Ah8ByQvlPOBnB37UzW0N4XMEwEvGYPWS3AkCCRD7X2cB+6rqPJq09/etaP05DwMykEYDjAi+F8XsHMDm4Tjt7HKDcOkMjCoMU6PfAlwIQZp6p3TmJwAzHgzHI0f/sRbt1cGlCtOQ9pHgu1nWfs3tTljZyleAzavxaGTrhTik77pw/TR1DSQ0GbSjBNhKOh7y/ReAsgrCeNSYoi0XpIwNnA7TtNsHo/gJCYWprwEg5l8AIkhHU6d4TT8IwWMYg2kIMLCXsZvv6T0Zj0Pe+QyYcQ4ZiFa/1j8dxyM0DGGgDVOMgDx7JXMhhNX8E2AfgATNO+DgP9W0KZU5pC7x/R/Pz17ESDyuhH4MAAmy4cgp3hKQ/tPpZDLp3sgcDCPP85cXAEQACLl9dwywcerVAntFAobor00m1Hh6Av+upuUDCSijyEqHGX+t5FsZlY6t1K8AWAExAPDyTwjoTqYjLU9ySrwyYqb9YOvKiWHaWSqKEHBcIVIAuDwCupDJZERz6nDCIqs+3cq65eWqHBj0RwXpzcFfg1y0UeNDKfma7E7PAoyslxMBI1NlGEDcdJ9a6xsUCNOpK3uBF9szw6T3vIRAI4oQAUMIv9/692+6GEETx7KZ+PE8ftBA7yU/BKqIKWiyeAczQATNjeNUAo4JH0XUe0Q2AjRBt39kkAQEIAFyLelnVpopq4i78Nh/MADCOyDg6hmAE8iZJznukI/+QAAAjGYbAVeXpwB3+3aTua7R7rF3dwDEqCHWEeZdEKKfAMwEjJskNPngkyU0jsethqBzQYh5AqBIALzCz4QkMRoEwI4M5WK9fevkIw0wBZznMNzkyZF/4rnxGIpbtZtZrU+LWIsglLu8yZOPhnNMGzwfQ9EClDNV6HBMIHM98Hl1xjWQP5cl3aRhVXEMQezPHW27NSSQpfTl5QUJOaWbpnmGJULBSubIEoKG+hlATRiMc+iXpQdedOPKGwPqlTBMU99nEZFddJTBEcCEfyE+g3BpSfEkkICmLDfxdDpKnWjhr51itTLnpwFz3VQtixBGS/DJMnkUwOHESgb6VcE6AmPWo/Lr3473equbplWy9hjiSNggDjpMAiJSX3B/YDJHHPyhrg4tFz7na9YCthcAloy0J4Q81EO2WIA4bCFTYPoFAP0+Ug93CFC1YIOulmqhwozZFwBqsiDYca1xHwBkifqYpqrezi+4R7IWTIWGKQqJ8TGA14l7/HTDegYQLQg4CwTwgkTR/fK6m20bYlYPSagOew/gUoBpqctZIQpVtXWVtQpcBdhirXRTx3xrlTGr/s7zQq2+L7Dfe2KpTeWbz0zKn8e+/zngH7l1zLFmDRlLAAAAAElFTkSuQmCC", owned: true };
var ownedClothing = [BLOXXER_TSHIRT];
var previewModel;
var previewRenderer;
var previewScene;
var previewCamera;
var previewGearGrip = null;
var previewGearArm = null;
var previewGearArmRotation = null;
var previewGearModels = /* @__PURE__ */ new Map();
var renderVersion = 0;
var renderQueue = Promise.resolve();
var saveVersion = 0;
var saveQueue = Promise.resolve();
var changedByUser = false;
var outfits = [];
var outfitPage = 0;
var outfitBusy = false;
var dialogMode = "create";
var dialogOutfitId = null;
var dialogReturnFocus = null;
var clothingCategory = "faces";
var clothingBusy = false;
var wardrobePages = /* @__PURE__ */ new Map();
var wardrobePageSize = 8;
var wardrobePager = document.getElementById("wardrobe-pagination");
var wardrobeNumbers = wardrobePager.querySelector(".wardrobe-page-numbers");
var wardrobeJump = document.getElementById("wardrobe-page-jump");
var thumbnailCache = /* @__PURE__ */ new Map();
function pageFor(category) {
  return wardrobePages.get(category) || 0;
}
function drawPaged(category, items, makeCard, container) {
  const totalPages = Math.max(1, Math.ceil(items.length / wardrobePageSize));
  const page = Math.min(pageFor(category), totalPages - 1);
  wardrobePages.set(category, page);
  const visible = items.slice(page * wardrobePageSize, (page + 1) * wardrobePageSize);
  container.replaceChildren(...visible.map(makeCard));
  if (category === clothingCategory) renderWardrobePager(totalPages, page);
}
function renderWardrobePager(totalPages, page) {
  wardrobePager.hidden = totalPages <= 1;
  if (wardrobePager.hidden) return;
  const start = totalPages <= 5 ? 0 : Math.min(Math.max(0, page - 2), totalPages - 5);
  const end = Math.min(totalPages, start + 5);
  wardrobeNumbers.replaceChildren();
  for (let index = start; index < end; index++) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(index + 1);
    button.className = index === page ? "is-current" : "";
    button.setAttribute("aria-current", index === page ? "page" : "false");
    button.addEventListener("click", () => setWardrobePage(clothingCategory, index));
    wardrobeNumbers.append(button);
  }
  wardrobeJump.hidden = totalPages <= 5;
  wardrobeJump.max = String(totalPages);
  wardrobeJump.value = "";
  wardrobeJump.setAttribute("aria-label", `Go to page, 1 to ${totalPages}`);
  wardrobePager.querySelector('[data-page-action="first"]').disabled = page === 0;
  wardrobePager.querySelector('[data-page-action="previous"]').disabled = page === 0;
  wardrobePager.querySelector('[data-page-action="next"]').disabled = page === totalPages - 1;
  wardrobePager.querySelector('[data-page-action="last"]').disabled = page === totalPages - 1;
}
function wardrobeItemCount(category) {
  if (category === "faces") return ["default", "johnny", "smile", ...paidFaceKeys.filter((key) => ownedFaceIds.has(key))].length;
  if (category === "hats") return CATALOG_HATS.filter((item) => ownedHatIds.has(item.id)).length;
  if (category === "packages") return [...ownedBodyBundleIds].length;
  if (["shirt", "pants", "tshirt"].includes(category)) return ownedClothing.filter((item) => item.kind === category).length;
  return BODY_SLOTS.includes(category) ? 1 + (ownedBodyBundleIds.has("robloxian-2-0") ? 1 : 0) : 0;
}
function jumpPage(category, input) {
  const requested = Number(input.value);
  const pages = Math.ceil(wardrobeItemCount(category) / wardrobePageSize);
  if (Number.isInteger(requested) && requested >= 1 && requested <= pages) setWardrobePage(category, requested - 1);
  else input.value = "";
}
for (const button of wardrobePager.querySelectorAll("[data-page-action]")) {
  button.addEventListener("click", () => {
    const current = pageFor(clothingCategory);
    const pages = Math.max(1, Math.ceil(wardrobeItemCount(clothingCategory) / wardrobePageSize));
    const action = button.dataset.pageAction;
    const target = action === "first" ? 0 : action === "previous" ? current - 1 : action === "next" ? current + 1 : pages - 1;
    setWardrobePage(clothingCategory, target);
  });
}
wardrobeJump.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    jumpPage(clothingCategory, wardrobeJump);
  }
});
wardrobeJump.addEventListener("change", () => jumpPage(clothingCategory, wardrobeJump));
function setWardrobePage(category, page) {
  const pages = Math.max(1, Math.ceil(wardrobeItemCount(category) / wardrobePageSize));
  wardrobePages.set(category, Math.max(0, Math.min(pages - 1, page)));
  if (category === "hats") renderHatInventory();
  else if (category === "faces" || category === "packages" || BODY_SLOTS.includes(category)) updateUI();
  else renderOwnedClothing();
}
function itemImageLink(preview, itemId) {
  if (!itemId) return preview;
  const link = document.createElement("a");
  link.className = "inventory-item-image-link";
  link.href = `./catalog-item.html?item=${encodeURIComponent(itemId)}`;
  link.setAttribute("aria-label", "View item");
  if (host) link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate("catalog-item", { query: link.search });
  });
  link.append(preview);
  return link;
}
function faceCard(key, wornCard = false) {
  const face = FACES[key];
  const card = document.createElement("div");
  card.className = "face-card";
  const action = document.createElement("button");
  action.className = "face-action";
  action.type = "button";
  const image = document.createElement("img");
  image.src = face.image;
  image.alt = "";
  const name = document.createElement("span");
  name.className = "face-name";
  name.textContent = face.name;
  if (wornCard) {
    action.textContent = key === "default" ? "Default" : "Remove";
    action.disabled = key === "default";
    if (key !== "default") action.addEventListener("click", () => setFace("default"));
  } else {
    action.textContent = key === "default" ? "Default" : avatar.face === key ? "Wearing" : "Wear";
    action.disabled = key === "default" || avatar.face === key;
    if (key !== "default") action.addEventListener("click", () => setFace(key));
  }
  const catalogFace = CATALOG_FACES.find((item) => item.id === `face-${key}`);
  card.append(action, itemImageLink(image, catalogFace?.id), name);
  return card;
}
function wornHatCard(item) {
  const card = document.createElement("div");
  card.className = "face-card";
  const remove = document.createElement("button");
  remove.className = "face-action";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.addEventListener("click", () => setHat(item.id));
  const preview = document.createElement("div");
  preview.className = "worn-hat-preview";
  const name = document.createElement("span");
  name.className = "face-name";
  name.textContent = item.name;
  card.append(remove, itemImageLink(preview, item.id), name);
  renderCapPreview(preview, { item, png: true }).catch((error) => {
    console.warn("Could not load worn hat preview", error);
    preview.textContent = "Preview unavailable";
  });
  return card;
}
function bundleCard(bundleId, wornCard = false) {
  const bundle = BODY_BUNDLES[bundleId];
  if (!bundle) return null;
  const fullyWearing = BODY_SLOTS.every((part) => avatar.bodyParts[part] === bundleId);
  const card = document.createElement("div");
  card.className = "face-card";
  const action = document.createElement("button");
  action.className = "face-action";
  action.type = "button";
  action.textContent = wornCard ? "Remove" : fullyWearing ? "Wearing" : "Wear";
  action.disabled = !wornCard && fullyWearing;
  action.addEventListener("click", () => setBodyBundle(wornCard ? null : bundleId));
  const preview = new Image();
  preview.className = "body-bundle-preview";
  preview.alt = "";
  renderBodyBundlePreview(preview, bundleId).catch((error) => {
    console.warn("Could not render body bundle preview", error);
    preview.alt = `${bundle.name} preview unavailable`;
  });
  const name = document.createElement("span");
  name.className = "face-name";
  name.textContent = bundle.name;
  card.append(action, itemImageLink(preview, bundleId ? "robloxian-2-0" : null), name);
  return card;
}
function bodyPartCard(slot, bundleId = null, wornCard = false) {
  const card = document.createElement("div");
  card.className = "face-card";
  const action = document.createElement("button");
  action.className = "face-action";
  action.type = "button";
  const wearing = avatar.bodyParts[slot] === bundleId;
  action.textContent = wornCard ? "Remove" : wearing ? "Wearing" : "Wear";
  action.disabled = !wornCard && wearing;
  action.addEventListener("click", () => setBodyPart(slot, wornCard ? null : bundleId));
  const preview = new Image();
  preview.className = "body-bundle-preview";
  preview.alt = "";
  renderBodyPartPreview(preview, slot, bundleId).catch((error) => {
    console.warn("Could not render body part preview", error);
    preview.alt = "3D preview unavailable";
  });
  const name = document.createElement("span");
  name.className = "face-name";
  const slotName = slot.replace(/_\d+$/, "");
  name.textContent = `${BODY_BUNDLES[bundleId]?.name || "Default"} ${slotName}`;
  card.append(action, itemImageLink(preview, bundleId ? "robloxian-2-0" : null), name);
  return card;
}
function renderBodyPartInventory() {
  if (!BODY_SLOTS.includes(clothingCategory)) return;
  const options = [null, ...ownedBodyBundleIds.has("robloxian-2-0") ? ["robloxian-2-0"] : []];
  drawPaged(clothingCategory, options, (bundleId) => bodyPartCard(clothingCategory, bundleId), bodyPartInventory);
}
function wornBodyPartCard(slot) {
  if (!avatar.bodyParts[slot]) return null;
  return bodyPartCard(slot, avatar.bodyParts[slot], true);
}
function wornClothingCard(kind) {
  const url = avatar[kind];
  if (!url) return null;
  const item = ownedClothing.find((entry) => entry.kind === kind && entry.url === url);
  const card = document.createElement("div");
  card.className = "face-card";
  const remove = document.createElement("button");
  remove.className = "face-action";
  remove.type = "button";
  remove.textContent = "Unwear";
  remove.setAttribute("aria-label", `Unwear ${kind}`);
  remove.addEventListener("click", () => setClothing(kind, null));
  const preview = new Image();
  preview.alt = "";
  renderClothingPreview(preview, { kind, url }).catch(() => {
    preview.src = url;
  });
  const name = document.createElement("span");
  name.className = "face-name";
  name.textContent = item?.name || (kind === "tshirt" ? "T-Shirt" : kind === "shirt" ? "Shirt" : "Pants");
  card.append(remove, itemImageLink(preview, item?.id), name);
  return card;
}
function renderHatInventory() {
  const hats = CATALOG_HATS.filter((item) => ownedHatIds.has(item.id));
  if (!hats.length) {
    if (clothingCategory === "hats") wardrobePager.hidden = true;
    const empty = document.createElement("div");
    empty.className = "hat-empty";
    empty.textContent = "You have no hats yet. ";
    const link = document.createElement("a");
    link.href = "./catalog.html";
    link.textContent = "Visit Catalog";
    if (host) link.addEventListener("click", (event) => {
      event.preventDefault();
      host.navigate("catalog");
    });
    empty.append(link);
    hatInventory.replaceChildren(empty);
    return;
  }
  drawPaged("hats", hats, (item) => {
    const card = document.createElement("div");
    card.className = "face-card";
    const action = document.createElement("button");
    action.className = "face-action hat-action";
    action.type = "button";
    action.dataset.hatId = item.id;
    action.addEventListener("click", () => setHat(item.id));
    const model = document.createElement("div");
    model.className = "hat-model";
    model.setAttribute("aria-label", item.name);
    const name = document.createElement("span");
    name.className = "face-name";
    name.textContent = item.name;
    card.append(action, itemImageLink(model, item.id), name);
    renderCapPreview(model, { item }).catch((error) => {
      console.warn("Could not load hat preview", error);
      model.textContent = "\u{1F9E2}";
    });
    return card;
  }, hatInventory);
  updateHatActions();
}
function updateHatActions() {
  for (const button of hatInventory.querySelectorAll(".hat-action")) {
    const wearing = avatar.hats.includes(button.dataset.hatId);
    const limitReached = avatar.hats.length >= 3;
    button.textContent = wearing ? "Wearing" : limitReached ? "Limit reached" : "Wear";
    button.disabled = wearing || limitReached;
    if (!wearing && limitReached) button.title = "You can wear up to 3 hats";
    else button.removeAttribute("title");
  }
}
function updateUI() {
  avatarRig = "R6";
  avatarShell.classList.toggle("r15-mode", avatarRig === "R15");
  document.getElementById("rig-r6-button").setAttribute("aria-pressed", String(avatarRig === "R6"));
  const r15Button = document.getElementById("rig-r15-button");
  r15Button.setAttribute("aria-pressed", "false");
  r15Button.disabled = true;
  r15Button.title = "R15 is temporarily unavailable";
  if (avatarRig === "R15") {
    r15FacePicker.hidden = false;
    r15FaceSelect.value = r15Avatar.face;
    r15ColorList.replaceChildren(...R15_BODY_PARTS.map((part) => {
      const label = document.createElement("label");
      label.append(document.createTextNode(part.replace(/([a-z])([A-Z])/g, "$1 $2")));
      const input = document.createElement("input");
      input.type = "color";
      input.value = r15Avatar.colors[part];
      input.setAttribute("aria-label", `${part} color`);
      input.addEventListener("input", () => {
        r15Avatar.colors[part] = input.value.toUpperCase();
        renderPreview();
      });
      input.addEventListener("change", saveR15Avatar);
      label.append(input);
      return label;
    }));
    return;
  }
  r15FacePicker.hidden = true;
  for (const part of BODY_PARTS) {
    document.querySelector(`[data-part="${part}"]`).style.backgroundColor = avatar.colors[part];
  }
  drawPaged("faces", ["default", "johnny", "smile", ...paidFaceKeys.filter((key) => ownedFaceIds.has(key))], (key) => faceCard(key), inventory);
  const wornHats = avatar.hats.map((id) => CATALOG_HATS.find((item) => item.id === id)).filter(Boolean);
  worn.replaceChildren(faceCard(avatar.face, true), ...wornHats.map(wornHatCard), ...["shirt", "pants", "tshirt"].map(wornClothingCard).filter(Boolean), ...BODY_SLOTS.map(wornBodyPartCard).filter(Boolean));
  drawPaged("packages", [...ownedBodyBundleIds], (id) => bundleCard(id), packageInventory);
  renderBodyPartInventory();
  renderGearInventory();
  updateHatActions();
  updateClothingPanel();
}
function setGear(gearId) {
  if (gearId && !ownedGearIds.has(gearId)) return;
  changedByUser = true;
  avatar.gear = avatar.gear === gearId ? null : gearId;
  updateUI();
  renderPreview();
  saveAvatar();
}
function renderGearInventory() {
  const gears = CATALOG_GEARS.filter((item) => ownedGearIds.has(item.id));
  if (!gears.length) {
    if (clothingCategory === "gear") wardrobePager.hidden = true;
    const empty = document.createElement("div");
    empty.className = "hat-empty";
    empty.append("You have no gears yet. ");
    const link = document.createElement("a");
    link.href = "./catalog.html";
    link.textContent = "Visit Catalog";
    if (host) link.addEventListener("click", (event) => {
      event.preventDefault();
      host.navigate("catalog", { query: "?q=Cheezburger" });
    });
    empty.append(link);
    gearInventory.replaceChildren(empty);
    return;
  }
  drawPaged("gear", gears, (item) => {
    const card = document.createElement("div");
    card.className = "face-card";
    const action = document.createElement("button");
    action.className = "face-action";
    action.type = "button";
    action.textContent = avatar.gear === item.id ? "Unequip" : "Equip";
    action.setAttribute("aria-label", `${avatar.gear === item.id ? "Unequip" : "Equip"} ${item.name}`);
    action.addEventListener("click", () => setGear(item.id));
    const model = document.createElement("div");
    model.className = "hat-model";
    model.setAttribute("aria-label", item.name);
    renderCapPreview(model, { item }).catch((error) => {
      console.warn("Gear preview failed", error);
      model.textContent = "\u{1F354}";
    });
    const name = document.createElement("span");
    name.className = "face-name";
    name.textContent = item.name;
    card.append(action, model, name);
    return card;
  }, gearInventory);
}
function updateClothingPanel() {
  if (BODY_SLOTS.includes(clothingCategory)) return;
  if (clothingCategory === "faces" || clothingCategory === "hats" || clothingCategory === "packages" || clothingCategory === "gear") return;
  const kind = clothingCategory;
  const wornImage = avatar[kind];
  const isTshirt = kind === "tshirt";
  clothingUploadButton.textContent = isTshirt ? "Upload T-Shirt \xB7 Free" : kind === "shirt" ? "Upload Shirt \xB7 15 R$" : "Upload Pants \xB7 15 R$";
  clothingName.placeholder = isTshirt ? "New T-Shirt" : kind === "shirt" ? "New Shirt" : "New Pants";
  document.getElementById("tshirt-price-label").hidden = !isTshirt;
  document.getElementById("tshirt-upload-note").hidden = !isTshirt;
  clothingTemplateDownload.hidden = isTshirt;
  renderOwnedClothing();
  clothingTemplateDownload.href = `templates/${kind}-template.png`;
  clothingImage.hidden = !wornImage;
  if (wornImage) {
    const match = ownedClothing.find((item) => item.url === wornImage);
    if (match) renderClothingPreview(clothingImage, match).catch(() => {
      clothingImage.src = wornImage;
    });
    else clothingImage.src = wornImage;
  } else clothingImage.removeAttribute("src");
  clothingImage.alt = wornImage ? `Current ${kind}` : "";
  clothingRemoveButton.hidden = !wornImage;
  clothingRemoveButton.textContent = `Unwear ${isTshirt ? "T-Shirt" : kind === "shirt" ? "Shirt" : "Pants"}`;
}
function renderOwnedClothing() {
  if (!["shirt", "pants", "tshirt"].includes(clothingCategory)) return;
  const items = ownedClothing.filter((item) => item.kind === clothingCategory);
  drawPaged(clothingCategory, items, (item) => {
    const card = document.createElement("div");
    card.className = "owned-clothing-card";
    const image = new Image();
    image.alt = `${item.name} on a gray character`;
    renderClothingPreview(image, item).catch(() => {
      image.src = item.url;
    });
    const name = document.createElement("strong");
    name.textContent = item.name;
    const wear = document.createElement("button");
    wear.type = "button";
    wear.textContent = avatar[clothingCategory] === item.url ? "Wearing" : "Wear";
    wear.disabled = avatar[clothingCategory] === item.url;
    wear.addEventListener("click", () => setClothing(item.kind, item.url));
    const link = document.createElement("a");
    link.textContent = item.creator ? "Edit / Sell" : "View item";
    link.href = `./catalog-item.html?item=${encodeURIComponent(item.id)}`;
    if (host) link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      host.navigate("catalog-item", { query: link.search });
    });
    card.append(itemImageLink(image, item.id), name, wear, link);
    return card;
  }, ownedClothingHost);
}
async function loadOwnedClothing() {
  await avatarReady;
  if (!signedIn) return;
  try {
    const response = await fetch("/api/clothing?mine=1");
    if (!response.ok) return;
    const fetched = (await response.json()).items.filter((item) => item.id !== BLOXXER_TSHIRT.id);
    const fetchedIds = new Set(fetched.map((item) => item.id));
    const pending = ownedClothing.filter((item) => item.id !== BLOXXER_TSHIRT.id && !fetchedIds.has(item.id));
    ownedClothing = [BLOXXER_TSHIRT, ...fetched, ...pending];
    updateUI();
  } catch (error) {
    console.warn("Could not load clothing inventory", error);
  }
}
async function loadOwnedFaces() {
  await avatarReady;
  if (!signedIn) return;
  try {
    const response = await fetch("/api/inventory/faces");
    if (!response.ok) return;
    ownedFaceIds = new Set((await response.json()).faces);
    if (paidFaceKeys.includes(avatar.face) && !ownedFaceIds.has(avatar.face)) {
      avatar.face = "default";
      saveAvatar();
      renderPreview();
    }
    updateUI();
  } catch (error) {
    console.warn("Could not load faces", error);
  }
}
function selectClothingCategory(kind) {
  clothingCategory = kind;
  for (const button of document.querySelectorAll("[data-clothing-category]")) {
    button.classList.toggle("selected", button.dataset.clothingCategory === kind);
  }
  inventory.hidden = kind !== "faces";
  hatInventory.hidden = kind !== "hats";
  packageInventory.hidden = kind !== "packages";
  bodyPartInventory.hidden = !BODY_SLOTS.includes(kind);
  gearInventory.hidden = kind !== "gear";
  clothingPanel.hidden = kind === "faces" || kind === "hats" || kind === "packages" || kind === "gear" || BODY_SLOTS.includes(kind);
  wardrobePager.hidden = true;
  if (["shirt", "pants", "tshirt"].includes(kind)) ownedClothingHost.after(wardrobePager);
  else clothingPanel.after(wardrobePager);
  clothingStatus.textContent = "";
  if (kind === "hats") renderHatInventory();
  else if (kind === "faces" || kind === "packages" || kind === "gear") updateUI();
  else if (BODY_SLOTS.includes(kind)) renderBodyPartInventory();
  else updateClothingPanel();
}
async function addClothing(file) {
  if (!file || clothingBusy) return;
  const kind = clothingCategory;
  clothingBusy = true;
  clothingUploadButton.disabled = true;
  clothingStatus.textContent = "";
  try {
    await avatarReady;
    if (file.type !== "image/png" || file.size > 3 * 1024 * 1024) {
      throw new Error("Choose a PNG under 3 MB.");
    }
    const bitmap = await createImageBitmap(file);
    const validSize = kind === "tshirt" ? bitmap.width >= 32 && bitmap.height >= 32 && bitmap.width <= 1024 && bitmap.height <= 1024 : bitmap.width === 585 && bitmap.height === 559;
    bitmap.close();
    if (!validSize) throw new Error(kind === "tshirt" ? "Use a PNG between 32 \xD7 32 and 1024 \xD7 1024." : "Use a 585 \xD7 559 classic clothing PNG.");
    if (!signedIn) throw new Error("Sign in to upload clothing.");
    const name = clothingName.value.trim() || (kind === "tshirt" ? "New T-Shirt" : kind === "shirt" ? "New Shirt" : "New Pants");
    let src;
    if (signedIn) {
      const price = kind === "tshirt" ? document.getElementById("tshirt-price").value : void 0;
      const response = await fetch(`/api/clothing-upload?kind=${kind}&name=${encodeURIComponent(name)}${price === void 0 ? "" : `&price=${encodeURIComponent(price)}`}`, {
        method: "POST",
        headers: { "content-type": "image/png" },
        body: file
      });
      const body = await response.json();
      if (!response.ok || !body.url) throw new Error(body.error || "Upload failed.");
      src = body.url;
      ownedClothing.unshift({ id: body.id, url: src, name: body.name, kind, price: body.price, creator: true });
      clothingName.value = "";
      window.refreshRobux?.();
      new BroadcastChannel("larpblox-wallet").postMessage("refresh");
    } else {
      if (file.size > 1024 * 1024) throw new Error("Sign in to save a PNG over 1 MB.");
      src = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read this PNG."));
        reader.readAsDataURL(file);
      });
    }
    changedByUser = true;
    avatar[kind] = src;
    updateUI();
    await renderPreview();
    saveAvatar();
    clothingStatus.textContent = `${kind === "tshirt" ? "T-Shirt" : kind === "shirt" ? "Shirt" : "Pants"} added.`;
  } catch (error) {
    clothingStatus.textContent = error.message || "Could not add clothing.";
    console.warn("Could not add clothing", error);
  } finally {
    clothingBusy = false;
    clothingUploadButton.disabled = false;
  }
}
function renderPreview() {
  const version = ++renderVersion;
  if (avatarRig === "R15") {
    renderQueue = renderQueue.catch(() => {
    }).then(async () => {
      await previewReady;
      if (!r15PreviewModel || version !== renderVersion) return;
      applyR15Appearance(r15PreviewModel, r15Avatar);
      r15PreviewAnimator?.update(0.016, "idle");
      previewScene.updateMatrixWorld(true);
      previewRenderer.render(previewScene, previewCamera);
      if (version === renderVersion) previewImage.src = previewRenderer.domElement.toDataURL("image/png");
    });
    return renderQueue;
  }
  const snapshot = normalizeAvatar(avatar);
  renderQueue = renderQueue.catch(() => {
  }).then(async () => {
    await previewReady;
    if (!previewModel) return;
    await applyAvatarAppearance(previewModel, snapshot);
    if (previewGearGrip?.parent) previewGearGrip.parent.remove(previewGearGrip);
    if (previewGearArm && previewGearArmRotation) previewGearArm.quaternion.copy(previewGearArmRotation);
    previewGearGrip = null;
    previewGearArm = null;
    previewGearArmRotation = null;
    const gear = CATALOG_GEARS.find((item) => item.id === snapshot.gear);
    if (gear) {
      let source = previewGearModels.get(gear.id);
      if (!source) {
        source = (await new GLTFLoader2().loadAsync(gear.model)).scene;
        previewGearModels.set(gear.id, source);
      }
      const arm = previewModel.getObjectByName("Right Arm_03");
      if (arm) {
        previewGearArm = arm;
        previewGearArmRotation = arm.quaternion.clone();
        arm.quaternion.multiply(new THREE2.Quaternion().setFromEuler(new THREE2.Euler(...HOLD_ARM_ROTATION)));
        previewGearGrip = new THREE2.Group();
        previewGearGrip.position.fromArray(gear.hold.position);
        previewGearGrip.rotation.set(...gear.hold.rotation.map(THREE2.MathUtils.degToRad));
        previewGearGrip.scale.fromArray(gear.hold.scale);
        previewGearGrip.add(cloneSkeleton(source));
        arm.add(previewGearGrip);
      }
    }
    previewScene.updateMatrixWorld(true);
    previewRenderer.render(previewScene, previewCamera);
    if (version === renderVersion) previewImage.src = previewRenderer.domElement.toDataURL("image/png");
  });
  return renderQueue;
}
function saveAvatar() {
  const version = ++saveVersion;
  const snapshot = normalizeAvatar(avatar);
  saveQueue = saveQueue.catch(() => {
  }).then(async () => {
    try {
      await avatarReady;
      if (signedIn) {
        try {
          localStorage.setItem(`larpblox-avatar:${accountId}`, JSON.stringify(snapshot));
        } catch {
        }
        const response = await fetch("/api/avatar", {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(snapshot),
          keepalive: true
        });
        if (!response.ok) throw new Error(`Save failed (${response.status})`);
      } else {
        localStorage.setItem("larpblox-avatar", JSON.stringify(snapshot));
      }
      if (version === saveVersion) saveStatus.textContent = "";
      try {
        const channel = new BroadcastChannel("larpblox-avatar");
        channel.postMessage({ accountId, avatar: snapshot });
        channel.close();
      } catch {
      }
    } catch (error) {
      if (version === saveVersion) saveStatus.textContent = "Could not save avatar. Please try again.";
      console.warn("Could not save avatar", error);
    }
  });
}
async function saveR15Avatar() {
  const snapshot = normalizeR15Avatar(r15Avatar);
  try {
    localStorage.setItem(`larpblox-r15-avatar:${accountId}`, JSON.stringify(snapshot));
    if (signedIn) {
      const response = await fetch("/api/avatar/r15", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ appearance: snapshot, active: avatarRig === "R15" })
      });
      if (!response.ok) throw new Error(`Save failed (${response.status})`);
    } else {
      localStorage.setItem("larpblox-r15-avatar", JSON.stringify(snapshot));
      localStorage.setItem("larpblox-avatar-rig", avatarRig);
    }
    rigSaveStatus.textContent = "";
    document.dispatchEvent(new CustomEvent("game:r15-avatar-changed", { detail: { avatar: snapshot, active: avatarRig === "R15" } }));
    try {
      const channel = new BroadcastChannel("larpblox-r15-avatar");
      channel.postMessage({ accountId, avatar: snapshot, active: avatarRig === "R15" });
      channel.close();
    } catch {
    }
  } catch (error) {
    rigSaveStatus.textContent = "Could not save R15 character.";
    console.warn("Could not save R15 avatar", error);
  }
}
async function setAvatarRig(rig) {
  avatarRig = "R6";
  updateUI();
  await previewReady;
  if (r15PreviewModel?.parent) r15PreviewModel.parent.remove(r15PreviewModel);
  if (!r6PreviewModel.parent) previewScene.add(r6PreviewModel);
  previewModel = r6PreviewModel;
  renderPreview();
  try {
    const channel = new BroadcastChannel("larpblox-r15-avatar");
    channel.postMessage({ accountId, avatar: normalizeR15Avatar(r15Avatar), active: avatarRig === "R15" });
    channel.close();
  } catch {
  }
  if (signedIn) {
    fetch("/api/avatar/r15", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ appearance: normalizeR15Avatar(r15Avatar), active: avatarRig === "R15" })
    }).then((response) => {
      if (!response.ok) throw new Error("Could not save rig choice");
      rigSaveStatus.textContent = "";
    }).catch((error) => {
      rigSaveStatus.textContent = error.message;
    });
  } else {
    localStorage.setItem("larpblox-avatar-rig", avatarRig);
    localStorage.setItem("larpblox-r15-avatar", JSON.stringify(r15Avatar));
  }
}
document.getElementById("rig-r6-button").addEventListener("click", () => setAvatarRig("R6"));
document.getElementById("rig-r15-button").addEventListener("click", () => setAvatarRig("R15"));
r15FaceSelect.addEventListener("change", () => {
  r15Avatar.face = r15FaceSelect.value;
  renderPreview();
  saveR15Avatar();
});
function normalizedOutfit(value) {
  if (!value || typeof value.id !== "string" || typeof value.name !== "string" || !value.avatar) return null;
  const name = value.name.trim();
  if (!name || name.length > 50) return null;
  return {
    id: value.id,
    name,
    avatar: normalizeAvatar(value.avatar),
    createdAt: typeof value.createdAt === "string" ? value.createdAt : (/* @__PURE__ */ new Date()).toISOString()
  };
}
function outfitThumbnail(appearance) {
  const snapshot = normalizeAvatar(appearance);
  const key = JSON.stringify(snapshot);
  if (!thumbnailCache.has(key)) {
    const task = renderQueue.catch(() => {
    }).then(async () => {
      await previewReady;
      if (!previewModel) return "";
      await applyAvatarAppearance(previewModel, snapshot);
      previewScene.updateMatrixWorld(true);
      previewRenderer.render(previewScene, previewCamera);
      return previewRenderer.domElement.toDataURL("image/png");
    });
    renderQueue = task;
    thumbnailCache.set(key, task);
  }
  return thumbnailCache.get(key);
}
function wearOutfit(outfit) {
  if (outfitBusy) return;
  changedByUser = true;
  avatar = normalizeAvatar(outfit.avatar);
  updateUI();
  renderPreview();
  saveAvatar();
  outfitStatus.textContent = `Wearing ${outfit.name}.`;
  renderOutfits();
}
function outfitCard(outfit) {
  const card = document.createElement("article");
  card.className = "outfit-card";
  const thumbnail = document.createElement("button");
  thumbnail.className = "outfit-thumbnail";
  thumbnail.type = "button";
  thumbnail.setAttribute("aria-label", `Wear ${outfit.name}`);
  thumbnail.addEventListener("click", () => wearOutfit(outfit));
  const image = document.createElement("img");
  image.alt = "";
  thumbnail.append(image);
  outfitThumbnail(outfit.avatar).then((src) => {
    if (src && image.isConnected) image.src = src;
  }).catch((error) => console.warn("Could not render outfit thumbnail", error));
  const menuButton = document.createElement("button");
  menuButton.className = "outfit-card-menu-button";
  menuButton.type = "button";
  menuButton.textContent = "\u2699 \u25BE";
  menuButton.setAttribute("aria-label", `Options for ${outfit.name}`);
  menuButton.setAttribute("aria-expanded", "false");
  const menu = document.createElement("div");
  menu.className = "outfit-card-menu";
  menu.hidden = true;
  for (const [label, action] of [
    ["Wear", () => wearOutfit(outfit)],
    ["Rename", () => openOutfitDialog("rename", outfit)],
    ["Delete", () => openOutfitDialog("delete", outfit)]
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      menu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      action();
    });
    menu.append(button);
  }
  menuButton.addEventListener("click", () => {
    const opening = menu.hidden;
    closeOutfitMenus();
    menu.hidden = !opening;
    menuButton.setAttribute("aria-expanded", String(opening));
  });
  const name = document.createElement("strong");
  name.className = "outfit-card-name";
  name.textContent = outfit.name;
  const date = document.createElement("span");
  date.className = "outfit-card-date";
  const created = new Date(outfit.createdAt);
  date.textContent = `Created: ${Number.isNaN(created.getTime()) ? "" : created.toLocaleDateString("en-US")}`;
  card.append(thumbnail, menuButton, menu, name, date);
  return card;
}
function closeOutfitMenus() {
  for (const menu of outfitGrid.querySelectorAll(".outfit-card-menu")) menu.hidden = true;
  for (const button of outfitGrid.querySelectorAll(".outfit-card-menu-button")) button.setAttribute("aria-expanded", "false");
}
function renderOutfits() {
  const pageTotal = Math.max(1, Math.ceil(outfits.length / OUTFITS_PER_PAGE));
  outfitPage = Math.min(outfitPage, pageTotal - 1);
  const pageOutfits = outfits.slice(outfitPage * OUTFITS_PER_PAGE, (outfitPage + 1) * OUTFITS_PER_PAGE);
  outfitGrid.replaceChildren(...pageOutfits.map(outfitCard));
  outfitPageCount.textContent = `${outfitPage + 1} of ${pageTotal}`;
  outfitPrev.disabled = outfitPage === 0;
  outfitNext.disabled = outfitPage === pageTotal - 1;
}
function selectAvatarTab(tab) {
  const selected = tab === "outfits" ? outfitsTab : tab === "roblox" ? robloxImportTab : wardrobeTab;
  for (const [button, panel] of [[wardrobeTab, wardrobePanel], [outfitsTab, outfitsPanel], [robloxImportTab, robloxImportPanel]]) {
    const active = button === selected;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-selected", String(active));
    panel.hidden = !active;
  }
  if (selected === outfitsTab) renderOutfits();
  else closeOutfitMenus();
}
function openOutfitDialog(mode, outfit = null) {
  if (outfitBusy) return;
  dialogMode = mode;
  dialogOutfitId = outfit?.id || null;
  dialogReturnFocus = document.activeElement;
  outfitDialogTitle.textContent = mode === "create" ? "Create New Outfit" : mode === "rename" ? "Rename Outfit" : "Delete Outfit";
  outfitDialogDescription.textContent = mode === "create" ? "An outfit will be created from your character's current appearance." : mode === "rename" ? "Choose a new name for this outfit." : `Delete \u201C${outfit.name}\u201D?`;
  outfitNameLabel.hidden = mode === "delete";
  outfitNameInput.required = mode !== "delete";
  outfitNameInput.value = mode === "rename" ? outfit.name : "";
  outfitDialogSubmit.textContent = mode === "create" ? "Create" : mode === "rename" ? "Rename" : "Delete";
  outfitDialogError.hidden = true;
  outfitDialogBackdrop.hidden = false;
  requestAnimationFrame(() => (mode === "delete" ? outfitDialogSubmit : outfitNameInput).focus());
}
function closeOutfitDialog() {
  if (outfitBusy) return;
  outfitDialogBackdrop.hidden = true;
  dialogReturnFocus?.focus?.();
}
async function loadOutfits() {
  try {
    await avatarReady;
    if (signedIn) {
      const response = await fetch("/api/outfits");
      if (!response.ok) throw new Error(`Outfits failed to load (${response.status})`);
      outfits = (await response.json()).outfits.map(normalizedOutfit).filter(Boolean);
    } else {
      let stored = [];
      try {
        stored = JSON.parse(localStorage.getItem("larpblox-outfits") || "[]");
      } catch {
        localStorage.removeItem("larpblox-outfits");
      }
      outfits = Array.isArray(stored) ? stored.map(normalizedOutfit).filter(Boolean) : [];
    }
    renderOutfits();
    createOutfitButton.disabled = false;
  } catch (error) {
    outfitStatus.textContent = "Could not load outfits.";
    console.warn("Could not load outfits", error);
  }
}
async function submitOutfitDialog(event) {
  event.preventDefault();
  if (outfitBusy) return;
  const name = outfitNameInput.value.trim().replace(/\s+/g, " ");
  if (dialogMode !== "delete" && (name.length < 1 || name.length > 50)) {
    outfitDialogError.textContent = "Enter a name with 1 to 50 characters.";
    outfitDialogError.hidden = false;
    return;
  }
  const outfit = outfits.find((item) => item.id === dialogOutfitId);
  if (dialogMode !== "create" && !outfit) return;
  outfitBusy = true;
  outfitDialogSubmit.disabled = true;
  outfitDialogError.hidden = true;
  try {
    if (dialogMode === "create") {
      const snapshot = normalizeAvatar(avatar);
      let created;
      if (signedIn) {
        const response = await fetch("/api/outfits", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ name, avatar: snapshot })
        });
        if (!response.ok) throw new Error(`Create failed (${response.status})`);
        created = normalizedOutfit((await response.json()).outfit);
      } else {
        created = { id: crypto.randomUUID(), name, avatar: snapshot, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
        localStorage.setItem("larpblox-outfits", JSON.stringify([created, ...outfits]));
      }
      outfits.unshift(created);
      outfitPage = 0;
      outfitStatus.textContent = "Outfit created.";
    } else if (dialogMode === "rename") {
      if (signedIn) {
        const response = await fetch(`/api/outfits/${encodeURIComponent(outfit.id)}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ name })
        });
        if (!response.ok) throw new Error(`Rename failed (${response.status})`);
      } else {
        localStorage.setItem("larpblox-outfits", JSON.stringify(outfits.map((item) => item.id === outfit.id ? { ...item, name } : item)));
      }
      outfit.name = name;
      outfitStatus.textContent = "Outfit renamed.";
    } else {
      if (signedIn) {
        const response = await fetch(`/api/outfits/${encodeURIComponent(outfit.id)}`, { method: "DELETE" });
        if (!response.ok) throw new Error(`Delete failed (${response.status})`);
      } else {
        localStorage.setItem("larpblox-outfits", JSON.stringify(outfits.filter((item) => item.id !== outfit.id)));
      }
      outfits = outfits.filter((item) => item.id !== outfit.id);
      outfitStatus.textContent = "Outfit deleted.";
    }
    outfitDialogBackdrop.hidden = true;
    renderOutfits();
    dialogReturnFocus?.focus?.();
  } catch (error) {
    outfitDialogError.textContent = "Could not save this change. Please try again.";
    outfitDialogError.hidden = false;
    console.warn("Could not change outfit", error);
  } finally {
    outfitBusy = false;
    outfitDialogSubmit.disabled = false;
  }
}
wardrobeTab.addEventListener("click", () => selectAvatarTab("wardrobe"));
outfitsTab.addEventListener("click", () => selectAvatarTab("outfits"));
robloxImportTab.addEventListener("click", () => selectAvatarTab("roblox"));
var robloxImportForm = document.getElementById("roblox-import-form");
var robloxImportInput = document.getElementById("roblox-username");
var robloxImportStart = document.getElementById("roblox-import-start");
var robloxImportStatus = document.getElementById("roblox-import-status");
var robloxResultBackdrop = document.getElementById("roblox-result-backdrop");
var robloxResultImage = document.getElementById("roblox-result-image");
var robloxResultSummary = document.getElementById("roblox-result-summary");
var robloxResultItems = document.getElementById("roblox-result-items");
var robloxResultStatus = document.getElementById("roblox-result-status");
var robloxResultBuy = document.getElementById("roblox-result-buy");
var robloxCandidate = null;
var robloxPurchaseItems = [];
var robloxOriginalAvatar = null;
function matchingLarpbloxFace(assets, dynamicFaces = []) {
  const dynamicHeads = assets.filter((asset) => /^(dynamichead|dynamic head)$/i.test(asset.type));
  const classicHeads = assets.filter((asset) => /^(head|face)$/i.test(asset.type));
  const candidates = [...dynamicFaces, ...dynamicHeads, ...classicHeads];
  for (const asset of candidates) {
    const normalized = asset.name.trim().toLocaleLowerCase().replace(/\s*[-–—:]\s*(?:dynamic\s*)?head\s*$/i, "").replace(/\s*\(dynamic\s*head\)\s*$/i, "").trim();
    const match = Object.entries(FACES).find(([, face]) => face.name.toLocaleLowerCase() === normalized);
    if (match && CATALOG_FACES.some((item) => item.id === `face-${match[0]}`)) return match[0];
  }
  return null;
}
function matchingLarpbloxHats(assets) {
  const accessories = assets.filter((asset) => /^(hat|accessory|(?:hair|face|back|front|neck|shoulder|waist)accessory)$/i.test(asset.type));
  const names = new Set(accessories.map((asset) => asset.name.trim().toLocaleLowerCase()));
  return CATALOG_HATS.filter((item) => names.has(item.name.trim().toLocaleLowerCase()) && !item.promoOnly);
}
function refreshRobloxTotal() {
  const included = robloxResultItems.querySelectorAll('input[type="checkbox"]:checked');
  const total = [...included].reduce((sum, input) => sum + Number(input.dataset.price || 0), 0);
  const count = included.length;
  const needsSignIn = [...included].some((input) => !input.dataset.type.startsWith("include-"));
  robloxResultBuy.textContent = count ? `Total: ${total.toLocaleString()} Larpblox Robux` : "Use converted avatar";
  robloxResultBuy.disabled = !signedIn && needsSignIn;
}
function addRobloxPurchaseItem({ type, id, name, price, owned = false }) {
  const row = document.createElement("label");
  row.className = "roblox-import-item";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = true;
  checkbox.dataset.type = type;
  checkbox.dataset.id = id;
  checkbox.dataset.price = String(owned ? 0 : price);
  checkbox.dataset.owned = String(owned);
  checkbox.addEventListener("change", refreshRobloxTotal);
  const text = document.createElement("span");
  text.textContent = `${name}${owned ? " \xB7 owned" : price ? ` \xB7 ${price} R$` : " \xB7 free"}`;
  row.append(checkbox, text);
  robloxResultItems.append(row);
}
robloxImportForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (clothingBusy) return;
  const username = robloxImportInput.value.trim();
  if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
    robloxImportStatus.textContent = "Enter a Roblox username (3\u201320 letters, numbers, or underscores).";
    return;
  }
  robloxImportStart.disabled = true;
  robloxImportStatus.textContent = "Loading Roblox avatar\u2026";
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35e3);
    let response;
    try {
      response = await fetch("/api/roblox-avatar", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username }),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load Roblox avatar.");
    await avatarReady;
    const importedClothing = data.clothing || {};
    for (const item of Object.values(importedClothing)) {
      if (!ownedClothing.some((existing) => existing.id === item.id)) ownedClothing.unshift({ ...item, price: -1, creator: true, owned: true });
    }
    robloxOriginalAvatar = normalizeAvatar(avatar);
    const importedHats = matchingLarpbloxHats(data.assets || []);
    robloxCandidate = normalizeAvatar({
      ...robloxOriginalAvatar,
      face: matchingLarpbloxFace(data.assets || [], data.dynamicFaces || []) || "default",
      hats: importedHats.map((item) => item.id).slice(0, 3),
      hat: importedHats[0]?.id || null,
      colors: { ...robloxOriginalAvatar.colors, ...data.colors },
      shirt: importedClothing.shirt?.url || null,
      pants: importedClothing.pants?.url || null,
      tshirt: importedClothing.tshirt?.url || null,
      bodyParts: Object.fromEntries(BODY_SLOTS.map((part) => [part, data.robloxian20 ? "robloxian-2-0" : null])),
      bodyBundle: data.robloxian20 ? "robloxian-2-0" : null
    });
    await renderCandidatePreview(robloxCandidate);
    robloxResultImage.src = previewImage.src;
    robloxResultSummary.textContent = signedIn ? `${data.displayName}\u2019s R6 avatar is ready. Body colors, classic clothing, and matching LARPBLOX catalog items can be transferred.` : `${data.displayName}\u2019s R6 avatar is ready. Body colors can be transferred; sign in to import clothing and acquire catalog items.`;
    robloxResultItems.replaceChildren();
    robloxPurchaseItems = [];
    addRobloxPurchaseItem({ type: "include-colors", id: "colors", name: "Body part colors", price: 0 });
    for (const kind of ["shirt", "pants", "tshirt"]) {
      if (robloxCandidate[kind]) {
        const clothingName2 = importedClothing[kind]?.name || `Classic ${kind}`;
        addRobloxPurchaseItem({ type: `include-${kind}`, id: kind, name: clothingName2, price: 0 });
      }
    }
    const face = robloxCandidate.face;
    if (face !== "default") {
      const listing = CATALOG_FACES.find((item) => item.id === `face-${face}`);
      const owned = ownedFaceIds.has(face);
      addRobloxPurchaseItem({ type: "face", id: face, name: listing.name, price: listing.price, owned });
      robloxPurchaseItems.push({ type: "face", id: face });
    }
    for (const item of importedHats.slice(0, 3)) {
      const owned = ownedHatIds.has(item.id);
      addRobloxPurchaseItem({ type: "hat", id: item.id, name: item.name, price: item.price, owned });
      robloxPurchaseItems.push({ type: "hat", id: item.id });
    }
    if (data.robloxian20) {
      const owned = ownedBodyBundleIds.has("robloxian-2-0");
      addRobloxPurchaseItem({ type: "bundle", id: "robloxian-2-0", name: "Robloxian 2.0 body bundle", price: 90, owned });
      robloxPurchaseItems.push({ type: "bundle", id: "robloxian-2-0" });
    }
    if (!robloxResultItems.childElementCount) {
      const note = document.createElement("p");
      note.className = "roblox-import-item";
      note.textContent = "No matching LARPBLOX face, accessory, or body bundle needs to be acquired.";
      robloxResultItems.append(note);
    }
    robloxResultStatus.textContent = !signedIn && robloxPurchaseItems.length ? "Sign in to acquire catalog items." : "";
    refreshRobloxTotal();
    robloxResultBackdrop.hidden = false;
    robloxImportStatus.textContent = "";
  } catch (error) {
    robloxImportStatus.textContent = error.name === "AbortError" ? "Roblox took too long to respond. Try again." : error.message || "Could not import that avatar.";
    console.warn("Could not import Roblox avatar", error);
  } finally {
    robloxImportStart.disabled = false;
  }
});
async function renderCandidatePreview(candidate) {
  const previous = avatar;
  avatar = normalizeAvatar(candidate);
  try {
    await renderPreview();
  } finally {
    avatar = previous;
  }
}
robloxResultBuy.addEventListener("click", async () => {
  const selected = [...robloxResultItems.querySelectorAll('input[type="checkbox"]:checked')];
  robloxResultBuy.disabled = true;
  robloxResultStatus.textContent = "Getting items\u2026";
  const acquired = /* @__PURE__ */ new Set();
  try {
    for (const input of selected) {
      const type = input.dataset.type, id = input.dataset.id;
      if (type.startsWith("include-")) continue;
      const endpoint = type === "face" ? "/api/inventory/faces" : type === "hat" ? "/api/inventory/hats" : "/api/inventory/body-bundles";
      const body = type === "face" ? { face: id } : type === "hat" ? { item: id } : { bundle: id };
      const response = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not get all selected items.");
      acquired.add(`${type}:${id}`);
      if (type === "face") ownedFaceIds.add(id);
      if (type === "hat") ownedHatIds.add(id);
      if (type === "bundle") ownedBodyBundleIds.add(id);
    }
    const next = normalizeAvatar(robloxCandidate);
    if (!robloxResultItems.querySelector('input[data-type="include-colors"]:checked')) next.colors = { ...robloxOriginalAvatar.colors };
    for (const kind of ["shirt", "pants", "tshirt"]) {
      if (!robloxResultItems.querySelector(`input[data-type="include-${kind}"]:checked`)) next[kind] = null;
    }
    const faceRow = robloxResultItems.querySelector('input[data-type="face"]');
    if (faceRow && !faceRow.checked && !ownedFaceIds.has(faceRow.dataset.id)) next.face = "default";
    if (faceRow?.checked && acquired.has(`face:${faceRow.dataset.id}`)) next.face = faceRow.dataset.id;
    next.hats = [...robloxResultItems.querySelectorAll('input[data-type="hat"]:checked')].map((input) => input.dataset.id).filter((id) => ownedHatIds.has(id)).slice(0, 3);
    next.hat = next.hats[0] || null;
    const bundleRow = robloxResultItems.querySelector('input[data-type="bundle"]');
    if (bundleRow && !bundleRow.checked) {
      next.bodyParts = Object.fromEntries(BODY_SLOTS.map((part) => [part, null]));
      next.bodyBundle = null;
    } else if (bundleRow && acquired.has(`bundle:${bundleRow.dataset.id}`)) {
      next.bodyParts = Object.fromEntries(BODY_SLOTS.map((part) => [part, "robloxian-2-0"]));
      next.bodyBundle = "robloxian-2-0";
    }
    changedByUser = true;
    avatar = normalizeAvatar(next);
    updateUI();
    await renderPreview();
    saveAvatar();
    robloxOriginalAvatar = null;
    window.refreshRobux?.();
    robloxResultStatus.textContent = "Avatar updated.";
    setTimeout(() => {
      robloxResultBackdrop.hidden = true;
    }, 650);
  } catch (error) {
    robloxResultStatus.textContent = error.message || "Could not acquire the selected items.";
    console.warn("Could not acquire imported avatar items", error);
  } finally {
    robloxResultBuy.disabled = false;
    refreshRobloxTotal();
  }
});
function closeRobloxResult() {
  if (!robloxResultBackdrop.hidden && robloxOriginalAvatar) {
    avatar = normalizeAvatar(robloxOriginalAvatar);
    updateUI();
    renderPreview();
  }
  robloxResultBackdrop.hidden = true;
}
document.getElementById("roblox-result-close").addEventListener("click", closeRobloxResult);
robloxResultBackdrop.addEventListener("click", (event) => {
  if (event.target === robloxResultBackdrop) closeRobloxResult();
});
for (const button of document.querySelectorAll("[data-clothing-category]")) {
  button.addEventListener("click", () => selectClothingCategory(button.dataset.clothingCategory));
}
for (const button of document.querySelectorAll("[data-phone-avatar-target]")) {
  button.addEventListener("click", () => {
    document.querySelectorAll(".phone-avatar-tabs button").forEach((tab) => tab.classList.toggle("selected", tab === button));
    const category = button.dataset.phoneAvatarTarget;
    const wardrobePanel2 = document.getElementById("wardrobe-panel");
    const wornHeading = document.querySelector(".currently-heading");
    const wornGrid = document.getElementById("worn-face");
    if (category === "recent") {
      document.documentElement.classList.add("phone-recent-view");
      wardrobePanel2.hidden = true;
      document.getElementById("outfits-panel").hidden = true;
      wornHeading.hidden = false;
      wornGrid.hidden = false;
      return;
    }
    document.documentElement.classList.remove("phone-recent-view");
    wardrobePanel2.hidden = false;
    wornHeading.hidden = true;
    wornGrid.hidden = true;
    document.querySelector(`[data-clothing-category="${category}"]`)?.click();
  });
}
clothingUploadButton.addEventListener("click", () => clothingFile.click());
clothingFile.addEventListener("change", () => {
  const file = clothingFile.files[0];
  clothingFile.value = "";
  addClothing(file);
});
clothingRemoveButton.addEventListener("click", () => {
  setClothing(clothingCategory, null);
});
createOutfitButton.addEventListener("click", () => openOutfitDialog("create"));
outfitPrev.addEventListener("click", () => {
  outfitPage--;
  renderOutfits();
});
outfitNext.addEventListener("click", () => {
  outfitPage++;
  renderOutfits();
});
document.getElementById("outfit-form").addEventListener("submit", submitOutfitDialog);
document.getElementById("outfit-dialog-close").addEventListener("click", closeOutfitDialog);
document.getElementById("outfit-dialog-cancel").addEventListener("click", closeOutfitDialog);
outfitDialogBackdrop.addEventListener("click", (event) => {
  if (event.target === outfitDialogBackdrop) closeOutfitDialog();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".outfit-card-menu, .outfit-card-menu-button")) closeOutfitMenus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !outfitDialogBackdrop.hidden) {
    event.preventDefault();
    closeOutfitDialog();
  }
});
function setFace(face) {
  changedByUser = true;
  if (paidFaceKeys.includes(face) && !ownedFaceIds.has(face)) return;
  avatar.face = face;
  updateUI();
  renderPreview();
  saveAvatar();
}
function setHat(hat) {
  if (hat && !ownedHatIds.has(hat)) return;
  const hats = avatar.hats.slice();
  const index = hats.indexOf(hat);
  if (hat && index >= 0) hats.splice(index, 1);
  else if (hat && hats.length < 3) hats.push(hat);
  else if (hat) {
    saveStatus.textContent = "You can wear up to 3 hats.";
    return;
  }
  changedByUser = true;
  avatar.hats = hats;
  avatar.hat = hats[0] || null;
  updateUI();
  renderPreview();
  saveAvatar();
}
function setBodyBundle(bundleId) {
  if (bundleId && !ownedBodyBundleIds.has(bundleId)) return;
  changedByUser = true;
  avatar.bodyParts = Object.fromEntries(BODY_SLOTS.map((part) => [part, bundleId]));
  avatar.bodyBundle = bundleId;
  updateUI();
  renderPreview();
  saveAvatar();
}
function setBodyPart(slot, bundleId) {
  if (!BODY_SLOTS.includes(slot) || bundleId && !ownedBodyBundleIds.has(bundleId)) return;
  changedByUser = true;
  avatar.bodyParts[slot] = bundleId;
  avatar.bodyBundle = Object.values(avatar.bodyParts).some(Boolean) ? "robloxian-2-0" : null;
  updateUI();
  renderPreview();
  saveAvatar();
}
function setClothing(kind, url) {
  if (!["shirt", "pants", "tshirt"].includes(kind)) return;
  changedByUser = true;
  avatar[kind] = url;
  updateUI();
  renderPreview();
  saveAvatar();
}
async function loadOwnedHats() {
  await avatarReady;
  const locallyOwned = CATALOG_HATS.filter((item) => {
    try {
      return localStorage.getItem(`larpblox-owned:${item.id}:${accountId}`) === "true";
    } catch {
      return false;
    }
  }).map((item) => item.id);
  if (signedIn) {
    try {
      const response = await fetch("/api/inventory/hats");
      if (!response.ok) throw new Error(`Inventory failed (${response.status})`);
      ownedHatIds = new Set((await response.json()).hats);
      for (const item of locallyOwned) {
        if (ownedHatIds.has(item)) continue;
        const migrated = await fetch("/api/inventory/hats", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ item })
        });
        if (migrated.ok) ownedHatIds.add(item);
      }
    } catch (error) {
      console.warn("Could not load owned hats", error);
      ownedHatIds = new Set(locallyOwned);
    }
  } else {
    ownedHatIds = new Set(locallyOwned);
  }
  renderHatInventory();
}
async function loadOwnedGears() {
  await avatarReady;
  if (!signedIn) return;
  try {
    const response = await fetch("/api/inventory/gears");
    if (!response.ok) throw new Error(`Inventory failed (${response.status})`);
    ownedGearIds = new Set((await response.json()).gears);
    if (avatar.gear && !ownedGearIds.has(avatar.gear)) {
      avatar.gear = null;
      saveAvatar();
    }
    updateUI();
  } catch (error) {
    console.warn("Could not load owned gears", error);
  }
}
async function loadOwnedBodyBundles() {
  await avatarReady;
  if (!signedIn) return;
  try {
    const response = await fetch("/api/inventory/body-bundles");
    if (!response.ok) throw new Error(`Inventory failed (${response.status})`);
    ownedBodyBundleIds = new Set((await response.json()).bundles);
    if (Object.values(avatar.bodyParts).some(Boolean) && !ownedBodyBundleIds.has("robloxian-2-0")) {
      avatar.bodyParts = Object.fromEntries(BODY_SLOTS.map((part) => [part, null]));
      avatar.bodyBundle = null;
      saveAvatar();
      renderPreview();
    }
    updateUI();
  } catch (error) {
    console.warn("Could not load body bundles", error);
  }
}
var selectedPart = "Head_01";
for (const button of document.querySelectorAll(".body-part")) {
  button.addEventListener("click", () => {
    selectedPart = button.dataset.part;
    colorPicker.value = avatar.colors[selectedPart];
    const bounds = button.getBoundingClientRect();
    colorPicker.style.left = `${bounds.left + bounds.width / 2}px`;
    colorPicker.style.top = `${bounds.top + bounds.height / 2}px`;
    try {
      colorPicker.showPicker();
    } catch {
      colorPicker.click();
    }
  });
}
colorPicker.addEventListener("input", () => {
  changedByUser = true;
  avatar.colors[selectedPart] = colorPicker.value.toUpperCase();
  updateUI();
  renderPreview();
});
colorPicker.addEventListener("change", saveAvatar);
async function loadSavedAvatar() {
  try {
    const user = host?.user || await (host?.websim || window.websim)?.getUser();
    if (user?.username && user.username !== "anonymous") usernameLabel.textContent = user.username;
    accountId = user?.id || "guest";
    if (!user?.id || user.username === "anonymous") {
      if (!changedByUser) avatar = normalizeAvatar(JSON.parse(localStorage.getItem("larpblox-avatar") || "null"));
      r15Avatar = normalizeR15Avatar(JSON.parse(localStorage.getItem("larpblox-r15-avatar") || "null"));
      avatarRig = "R6";
      localStorage.setItem("larpblox-avatar-rig", "R6");
      updateUI();
      renderPreview();
      return;
    }
    signedIn = true;
    let cached = null;
    try {
      cached = normalizeAvatar(JSON.parse(localStorage.getItem(`larpblox-avatar:${accountId}`) || "null"));
    } catch {
    }
    const response = await fetch("/api/avatar");
    const r15Response = await fetch("/api/avatar/r15");
    if (r15Response.ok) {
      const r15Data = await r15Response.json();
      r15Avatar = normalizeR15Avatar(r15Data.appearance);
      avatarRig = "R6";
      localStorage.setItem("larpblox-avatar-rig", "R6");
      localStorage.setItem(`larpblox-r15-avatar:${accountId}`, JSON.stringify(r15Avatar));
    }
    if (response.ok) {
      const data = await response.json();
      const saved = data.avatar ? normalizeAvatar(data.avatar) : cached || normalizeAvatar(DEFAULT_AVATAR);
      if (!changedByUser) avatar = saved;
      try {
        localStorage.setItem(`larpblox-avatar:${accountId}`, JSON.stringify(saved));
      } catch {
      }
    } else if (response.status === 401) {
      signedIn = false;
      const saved = normalizeAvatar(JSON.parse(localStorage.getItem("larpblox-avatar") || "null"));
      if (!changedByUser) avatar = saved;
    } else if (!changedByUser && cached) {
      avatar = cached;
    }
  } catch (error) {
    console.warn("Could not load avatar", error);
    if (!changedByUser) {
      try {
        const cached = signedIn && accountId !== "guest" ? localStorage.getItem(`larpblox-avatar:${accountId}`) : localStorage.getItem("larpblox-avatar");
        avatar = normalizeAvatar(JSON.parse(cached || "null"));
      } catch {
        avatar = normalizeAvatar(DEFAULT_AVATAR);
      }
    }
  }
  updateUI();
  renderPreview();
  avatarRig = "R6";
}
async function loadPreviewModel() {
  try {
    const gltf = await new GLTFLoader2().loadAsync("r6_roblox_noob_animated.glb");
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const bounds = new THREE2.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE2.Vector3());
    const center = bounds.getCenter(new THREE2.Vector3());
    const scale = 5.1 / size.y;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    const idleClip = gltf.animations.find((clip) => clip.name.includes("Idle") && !clip.name.includes("Idle2"));
    if (idleClip) {
      const mixer = new THREE2.AnimationMixer(model);
      mixer.clipAction(idleClip).play();
      mixer.setTime(0.15);
    }
    previewScene = new THREE2.Scene();
    previewScene.add(new THREE2.HemisphereLight(16777215, 14868434, 2));
    const sunlight = new THREE2.DirectionalLight(16777215, 2.1);
    sunlight.position.set(-4, 9, 8);
    previewScene.add(sunlight);
    r6PreviewModel = model;
    previewScene.add(model);
    previewCamera = new THREE2.PerspectiveCamera(34, 360 / 400, 0.1, 100);
    previewCamera.position.set(6.2, 5.5, 12.5);
    previewCamera.lookAt(0, 2.45, 0);
    previewRenderer = new THREE2.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    previewRenderer.setPixelRatio(1);
    previewRenderer.setSize(360, 400);
    previewRenderer.outputColorSpace = THREE2.SRGBColorSpace;
    previewRenderer.setClearColor(16777215, 0);
    previewModel = model;
    renderPreview();
  } catch (error) {
    console.error("Could not build avatar preview", error);
    previewImage.alt = "Character preview unavailable";
  }
}
updateUI();
var avatarReady = loadSavedAvatar();
var previewReady = loadPreviewModel();
renderOutfits();
loadOutfits();
loadOwnedFaces();
loadOwnedClothing();
loadOwnedHats();
loadOwnedBodyBundles();
loadOwnedGears();
