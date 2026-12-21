import {
  watchPlayingCounts
} from "./chunk-DUF2OOUL.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/develop.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
function routedLink(link, view, query = "") {
  if (!host) return;
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate(view, { query });
  });
}
var routes = { "index.html": "home", "games.html": "games", "catalog.html": "catalog", "robux.html": "robux", "promocodes.html": "promocodes", "develop.html": "develop", "studio.html": "studio", "avatar.html": "avatar", "profile.html": "profile" };
document.querySelectorAll('a[href^="./"]').forEach((link) => {
  const href = link.getAttribute("href");
  const view = routes[href.split(/[?#]/, 1)[0].slice(2)];
  if (view) routedLink(link, view);
});
var createGame = document.getElementById("create-game");
var publishedList = document.getElementById("develop-games");
var teamRequestsOpen = document.getElementById("team-requests-open");
var teamRequestsDialog = document.getElementById("team-requests-dialog");
var teamRequestsList = document.getElementById("team-requests-list");
var teamRequestsStatus = document.getElementById("team-requests-status");
async function loadTeamRequests(openDialog = false) {
  const response = await fetch("/api/team-create?requests=1");
  if (!response.ok) throw new Error("Could not load Team Create requests");
  const { requests } = await response.json();
  teamRequestsOpen.hidden = requests.length === 0;
  teamRequestsOpen.dataset.hasRequests = String(requests.length > 0);
  teamRequestsOpen.textContent = requests.length ? `Requests (${requests.length})` : "Requests";
  if (!openDialog) return;
  teamRequestsList.replaceChildren();
  teamRequestsStatus.textContent = requests.length ? "" : "No Team Create requests.";
  for (const invite of requests) {
    const row = document.createElement("div");
    row.className = "team-request-row";
    const image = document.createElement("img");
    image.src = invite.iconUrl;
    image.alt = "";
    const name = document.createElement("span");
    name.textContent = `${invite.ownerUsername} invited you to edit ${invite.name}`;
    const actions = document.createElement("div");
    actions.className = "team-request-actions";
    for (const decision of ["accept", "decline"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = decision === "accept" ? "Accept" : "Decline";
      button.addEventListener("click", async () => {
        button.disabled = true;
        const result = await fetch("/api/team-create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "respond", gameId: invite.gameId, requestId: invite.id, decision }) });
        const body = await result.json();
        if (!result.ok) {
          teamRequestsStatus.textContent = body.error || "Could not update request";
          button.disabled = false;
          return;
        }
        row.remove();
        if (!teamRequestsList.children.length) teamRequestsStatus.textContent = "No Team Create requests.";
        loadTeamRequests().catch(() => {
        });
      });
      actions.append(button);
    }
    row.append(image, name, actions);
    teamRequestsList.append(row);
  }
  teamRequestsDialog.showModal();
}
teamRequestsOpen.addEventListener("click", () => loadTeamRequests(true).catch((error) => {
  teamRequestsStatus.textContent = error.message;
  teamRequestsDialog.showModal();
}));
for (const button of document.querySelectorAll("[data-develop-category]")) {
  button.addEventListener("click", () => {
    const category = button.dataset.developCategory;
    const places = category === "places";
    const isGame = category === "games";
    const isClothing = ["shirt", "pants", "tshirt"].includes(category);
    const isAds = category === "ads";
    document.querySelectorAll("[data-develop-category]").forEach((category2) => {
      const active = category2 === button;
      category2.classList.toggle("selected", active);
      if (active) category2.setAttribute("aria-current", "page");
      else category2.removeAttribute("aria-current");
    });
    createGame.hidden = !isGame;
    teamRequestsOpen.hidden = !isGame || teamRequestsOpen.dataset.hasRequests !== "true";
    publishedList.hidden = !isGame;
    document.getElementById("clothing-develop").hidden = !isClothing;
    document.getElementById("ads-develop").hidden = !isAds;
    document.getElementById("develop-heading").textContent = isAds ? "User Ads" : isClothing ? { shirt: "Shirts", pants: "Pants", tshirt: "T-Shirts" }[category] : places ? "Places" : "Games";
    if (isClothing) configureClothingForm(category);
  });
}
var clothingForm = document.getElementById("clothing-develop-form");
var clothingStatus = document.getElementById("clothing-develop-status");
var canUploadHats = false;
function configureClothingForm(kind) {
  const price = clothingForm.elements.price;
  const min = canUploadHats ? 0 : kind === "tshirt" ? 2 : 5;
  price.min = String(min);
  price.value = String(min);
  document.getElementById("clothing-limited-wrap").hidden = !canUploadHats;
  document.getElementById("clothing-supply-wrap").hidden = !canUploadHats || !clothingForm.elements.limited.checked;
  document.getElementById("clothing-develop-note").textContent = canUploadHats ? "Your upload permission removes the classic clothing fee and lets you publish limited clothing." : kind === "tshirt" ? "T-Shirts have a 2 R$ minimum and no upload fee." : "Classic clothing costs 15 R$ to upload. Publishing is free; the minimum sale price is 5 R$.";
}
clothingForm.elements.limited.addEventListener("change", () => document.getElementById("clothing-supply-wrap").hidden = !canUploadHats || !clothingForm.elements.limited.checked);
clothingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const kind = document.querySelector("[data-develop-category].selected")?.dataset.developCategory;
  if (!["shirt", "pants", "tshirt"].includes(kind)) return;
  const button = clothingForm.querySelector("button");
  button.disabled = true;
  clothingStatus.textContent = "Uploading\u2026";
  try {
    const file = clothingForm.elements.image.files?.[0];
    if (!file || file.type !== "image/png") throw new Error("Choose a PNG image.");
    const params = new URLSearchParams({ kind, name: clothingForm.elements.name.value.trim(), price: String(Number(clothingForm.elements.price.value)) });
    if (canUploadHats && clothingForm.elements.limited.checked) {
      params.set("limited", "1");
      params.set("supply", String(Number(clothingForm.elements.supply.value)));
    }
    const response = await fetch(`/api/clothing-upload?${params}`, { method: "POST", headers: { "content-type": "image/png" }, body: file });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not upload clothing");
    clothingStatus.textContent = `${result.name} is on sale for ${result.price} R$.`;
    clothingForm.reset();
    configureClothingForm(kind);
    loadCreatorClothing();
    window.refreshRobux?.();
  } catch (error) {
    clothingStatus.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
async function loadCreatorClothing() {
  const host2 = document.getElementById("develop-clothing");
  host2.replaceChildren();
  try {
    const response = await fetch("/api/clothing?mine=1");
    if (!response.ok) return;
    const { items } = await response.json();
    const current = items.filter((item) => item.creator);
    if (!current.length) {
      host2.textContent = "No clothing uploaded yet.";
      return;
    }
    for (const item of current) {
      const row = document.createElement("div");
      row.className = "develop-place";
      const thumb = document.createElement("img");
      thumb.src = item.url;
      thumb.alt = "";
      thumb.className = "develop-clothing-thumb";
      const details = document.createElement("div");
      details.className = "develop-place-details";
      const title = document.createElement("a");
      title.href = `./catalog-item.html?item=${encodeURIComponent(item.id)}`;
      title.textContent = item.name;
      const price = document.createElement("small");
      price.textContent = item.price < 0 ? "Off sale" : `${item.price} R$`;
      details.append(title, price);
      row.append(thumb, details);
      host2.append(row);
    }
  } catch (error) {
    console.warn("Could not load clothing", error);
  }
}
try {
  const response = await fetch("/api/upload-permission");
  canUploadHats = response.ok && (await response.json()).canUploadHats;
  configureClothingForm("shirt");
  loadCreatorClothing();
} catch {
}
var editor = document.getElementById("game-editor");
var status = document.getElementById("edit-status");
var editingGame = null;
var imageState = {};
function drawCrop(kind) {
  const state = imageState[kind];
  if (!state?.image) return;
  const container = document.querySelector(`.game-editor-image[data-kind="${kind}"]`);
  const canvas = container.querySelector("canvas");
  const zoom = Number(container.querySelector(".crop-zoom").value) / 100;
  const x = Number(container.querySelector(".crop-x").value) / 100;
  const y = Number(container.querySelector(".crop-y").value) / 100;
  const scale = Math.max(canvas.width / state.image.naturalWidth, canvas.height / state.image.naturalHeight) * zoom;
  const width = state.image.naturalWidth * scale;
  const height = state.image.naturalHeight * scale;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(state.image, -(width - canvas.width) * x, -(height - canvas.height) * y, width, height);
}
for (const kind of ["icon", "thumbnail"]) {
  const container = document.querySelector(`.game-editor-image[data-kind="${kind}"]`);
  const input = container.querySelector('input[type="file"]');
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      status.textContent = "Choose a PNG, JPEG, WebP, or GIF under 5 MB.";
      input.value = "";
      return;
    }
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      if (imageState[kind]?.objectUrl) URL.revokeObjectURL(imageState[kind].objectUrl);
      imageState[kind] = { image, objectUrl };
      container.querySelector("img").hidden = true;
      container.querySelector("canvas").hidden = false;
      container.querySelector(".crop-controls").hidden = false;
      container.querySelectorAll('input[type="range"]').forEach((range) => {
        range.value = range.classList.contains("crop-zoom") ? "100" : "50";
      });
      status.textContent = "";
      drawCrop(kind);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      status.textContent = "Image could not be opened.";
    };
    image.src = objectUrl;
  });
  container.querySelectorAll('input[type="range"]').forEach((range) => range.addEventListener("input", () => drawCrop(kind)));
}
async function openEditor(game) {
  editingGame = game;
  status.textContent = "";
  try {
    const response = await fetch(`/api/published-games/${encodeURIComponent(game.id)}?edit=1`);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load game settings");
    game = { ...game, ...result.game };
    editingGame = game;
  } catch (error) {
    status.textContent = error.message || "Could not load game settings";
    editor.showModal();
    return;
  }
  document.getElementById("edit-name").value = game.name;
  document.getElementById("edit-description").value = game.description;
  document.getElementById("edit-era").value = game.era === "2020" ? "2020" : "2016";
  document.getElementById("edit-visibility").value = game.visibility || "public";
  document.getElementById("current-icon").src = game.iconUrl;
  document.getElementById("current-thumbnail").src = game.thumbnailUrl || game.iconUrl;
  for (const kind of ["icon", "thumbnail"]) {
    if (imageState[kind]?.objectUrl) URL.revokeObjectURL(imageState[kind].objectUrl);
    delete imageState[kind];
    const container = document.querySelector(`.game-editor-image[data-kind="${kind}"]`);
    container.querySelector("img").hidden = false;
    container.querySelector("canvas").hidden = true;
    container.querySelector(".crop-controls").hidden = true;
    container.querySelector('input[type="file"]').value = "";
  }
  editor.showModal();
}
document.getElementById("edit-cancel").addEventListener("click", () => editor.close());
document.getElementById("game-editor-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!editingGame) return;
  const button = document.getElementById("edit-save");
  button.disabled = true;
  status.textContent = "Saving\u2026";
  try {
    const id = editingGame.id;
    const response = await fetch(`/api/published-games/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: document.getElementById("edit-name").value, description: document.getElementById("edit-description").value, visibility: document.getElementById("edit-visibility").value, era: document.getElementById("edit-era").value })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not save game details");
    for (const kind of ["icon", "thumbnail"]) {
      if (!imageState[kind]?.image) continue;
      const canvas = document.getElementById(`crop-${kind}`);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Could not prepare image");
      const upload = await fetch(`/api/game-media?game=${encodeURIComponent(id)}&kind=${kind}`, {
        method: "POST",
        headers: { "Content-Type": "image/png" },
        body: blob
      });
      const media = await upload.json();
      if (!upload.ok) throw new Error(media.error || `Could not save ${kind}`);
    }
    editor.close();
    location.reload();
  } catch (error) {
    status.textContent = error.message || "Could not save changes";
  } finally {
    button.disabled = false;
  }
});
try {
  const user = host?.user || await (host?.websim || window.websim)?.getUser();
  if (user?.username && user.username !== "anonymous") {
    document.getElementById("sidebar-username").textContent = user.username;
    const response = await fetch("/api/published-games?mine=1");
    if (!response.ok) throw new Error("Could not load your games");
    const { games } = await response.json();
    for (const game of games) {
      const row = document.createElement("div");
      row.className = "develop-place";
      const thumb = document.createElement("a");
      thumb.className = "develop-place-thumb";
      thumb.href = `./preview.html?place=${encodeURIComponent(game.id)}`;
      const img = document.createElement("img");
      img.src = game.iconUrl;
      img.alt = "";
      thumb.append(img);
      const details = document.createElement("div");
      details.className = "develop-place-details";
      const title = document.createElement("a");
      title.href = thumb.href;
      title.textContent = game.name;
      if (game.visibility !== "public") {
        const visibility = document.createElement("small");
        visibility.className = "develop-visibility";
        visibility.textContent = game.visibility === "private" ? "Private" : "Unlisted";
        details.append(visibility);
      }
      const playing = document.createElement("small");
      playing.className = "develop-playing";
      playing.dataset.playingGame = game.id;
      playing.textContent = "0 Playing";
      details.append(title, playing);
      const actions = document.createElement("div");
      actions.className = "develop-place-actions";
      const edit = document.createElement("a");
      edit.href = `./studio.html?_studio=game-admin-bans-1&place=${encodeURIComponent(game.id)}`;
      edit.textContent = "Edit in Studio";
      const configure = document.createElement("button");
      configure.type = "button";
      configure.textContent = "Configure";
      configure.addEventListener("click", () => openEditor(game));
      actions.append(edit, configure);
      row.append(thumb, details, actions);
      publishedList.append(row);
      routedLink(thumb, "preview", `?place=${encodeURIComponent(game.id)}`);
      routedLink(title, "preview", `?place=${encodeURIComponent(game.id)}`);
      routedLink(edit, "studio", `?place=${encodeURIComponent(game.id)}`);
    }
    const [sharedResponse] = await Promise.all([fetch("/api/team-create?mine=1")]);
    const { games: sharedGames = [] } = sharedResponse.ok ? await sharedResponse.json() : { games: [] };
    for (const game of sharedGames) {
      const row = document.createElement("div");
      row.className = "develop-place develop-shared-place";
      const thumb = document.createElement("a");
      thumb.className = "develop-place-thumb";
      thumb.href = `./preview.html?place=${encodeURIComponent(game.id)}`;
      const img = document.createElement("img");
      img.src = game.iconUrl;
      img.alt = "";
      thumb.append(img);
      const details = document.createElement("div");
      details.className = "develop-place-details";
      const title = document.createElement("a");
      title.href = thumb.href;
      title.textContent = game.name;
      const shared = document.createElement("small");
      shared.textContent = `Team Create \xB7 @${game.username}`;
      details.append(title, shared);
      const actions = document.createElement("div");
      actions.className = "develop-place-actions";
      const edit = document.createElement("a");
      edit.href = `./studio.html?_studio=game-admin-bans-1&place=${encodeURIComponent(game.id)}`;
      edit.textContent = "Edit in Studio";
      actions.append(edit);
      row.append(thumb, details, actions);
      publishedList.append(row);
      routedLink(thumb, "preview", `?place=${encodeURIComponent(game.id)}`);
      routedLink(title, "preview", `?place=${encodeURIComponent(game.id)}`);
      routedLink(edit, "studio", `?place=${encodeURIComponent(game.id)}`);
    }
    if (!games.length && !sharedGames.length) publishedList.textContent = "No published games yet. Create one in Studio.";
    loadTeamRequests().catch(() => {
    });
  } else {
    createGame.hidden = true;
    publishedList.textContent = "Sign in to create and edit games.";
  }
} catch (error) {
  publishedList.textContent = "Could not load your games.";
  console.warn("Could not load Develop games", error);
}
watchPlayingCounts();
