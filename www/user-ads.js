import {
  CATALOG_BODY_BUNDLES,
  CATALOG_FACES,
  CATALOG_GEARS,
  CATALOG_HATS
} from "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/user-ads.js
var factors = { horizontal: 1, box: 2, skyscraper: 3 };
var formatNames = { horizontal: "Horizontal banner", box: "Box / cube", skyscraper: "Skyscraper" };
var destinationNames = { game: "Game", group: "Group", hat: "Hat", shirt: "Shirt", pants: "Pants", tshirt: "T-Shirt", item: "Catalog item" };
var form = document.getElementById("user-ad-form");
var canPublishFree = false;
var destinationRequest = 0;
async function loadDestinations(kind) {
  const requestId = ++destinationRequest;
  const select = form.elements.targetId;
  select.replaceChildren(new Option("Loading destinations\u2026", ""));
  select.disabled = true;
  try {
    let options = [];
    if (kind === "game") {
      const response = await fetch("/api/published-games");
      if (!response.ok) throw new Error("Could not load games");
      options = (await response.json()).games.map((game) => [game.id, `${game.name} \xB7 @${game.username}`]);
    } else if (kind === "group") {
      const response = await fetch("/api/groups");
      if (!response.ok) throw new Error("Could not load groups");
      options = (await response.json()).groups.map((group) => [group.id, group.name]);
    } else if (kind === "hat") {
      const response = await fetch("/api/catalog/hats");
      if (!response.ok) throw new Error("Could not load hats");
      const custom = (await response.json()).items.map((item) => [item.id, item.name]);
      const builtIn = CATALOG_HATS.map((item) => [item.id, item.name]);
      options = [...builtIn, ...custom];
    } else if (kind === "item") {
      const [hatsResponse, clothingResponse] = await Promise.all([fetch("/api/catalog/hats"), fetch("/api/clothing")]);
      if (!hatsResponse.ok || !clothingResponse.ok) throw new Error("Could not load catalog items");
      const hats = (await hatsResponse.json()).items.map((item) => [item.id, item.name]);
      const clothes = (await clothingResponse.json()).items.map((item) => [item.id, `${item.name} \xB7 ${item.kind}`]);
      options = [
        ...CATALOG_FACES.map((item) => [item.id, item.name]),
        ...CATALOG_BODY_BUNDLES.map((item) => [item.id, item.name]),
        ...CATALOG_GEARS.map((item) => [item.id, item.name]),
        ...CATALOG_HATS.map((item) => [item.id, item.name]),
        ...hats,
        ...clothes
      ];
    } else {
      const response = await fetch("/api/clothing");
      if (!response.ok) throw new Error("Could not load clothing");
      options = (await response.json()).items.filter((item) => item.kind === kind).map((item) => [item.id, `${item.name} \xB7 @${item.username}`]);
    }
    if (requestId !== destinationRequest) return;
    select.replaceChildren(new Option("Choose a destination", ""));
    for (const [id, label] of options) select.add(new Option(label, id));
    if (!options.length) select.replaceChildren(new Option(`No ${destinationNames[kind]} destinations available`, ""));
  } catch (error) {
    if (requestId === destinationRequest) select.replaceChildren(new Option(error.message || "Could not load destinations", ""));
  } finally {
    if (requestId === destinationRequest) select.disabled = false;
  }
}
function estimate() {
  if (!form) return;
  const factor = factors[form.elements.format.value] || 1;
  const total = Number(form.elements.bid.value || 0) * Number(form.elements.days.value || 0) * factor;
  document.getElementById("ad-price-estimate").textContent = canPublishFree ? "Estimated cost: Free \xB7 publish permission" : `Estimated cost: ${total.toLocaleString()} R$${factor > 1 ? ` (${factor}\xD7 ${formatNames[form.elements.format.value]})` : ""}`;
}
function safeTargetLabel(ad) {
  return `${formatNames[ad.format] || ad.format} \xB7 ${new Date(ad.endsAt).toLocaleDateString()}`;
}
async function loadMyAds() {
  const host = document.getElementById("my-user-ads");
  if (!host) return;
  host.replaceChildren();
  const response = await fetch("/api/ads", { cache: "no-store" });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Could not load ads");
  canPublishFree = !!result.canPublishFree;
  if (canPublishFree) {
    document.getElementById("user-ad-note").textContent = "Your publish permission makes campaigns free. Higher bids get more impressions.";
    estimate();
  }
  if (!result.ads.length) {
    host.textContent = "No ads running yet.";
    return;
  }
  for (const ad of result.ads) {
    const row = document.createElement("div");
    row.className = "develop-place";
    const image = document.createElement("img");
    image.src = ad.imageUrl;
    image.alt = "";
    image.className = "develop-clothing-thumb";
    const info = document.createElement("div");
    info.className = "develop-place-details";
    const title = document.createElement("strong");
    title.textContent = safeTargetLabel(ad);
    const destinationKind = destinationNames[ad.targetKind] || (ad.targetKind === "item" ? "Catalog item" : ad.targetKind);
    const destination = document.createElement("small");
    destination.textContent = `${destinationKind} \xB7 ${ad.targetId}`;
    const status = document.createElement("small");
    status.textContent = Date.now() < ad.endsAt ? `Running \xB7 bid ${ad.bid} R$ / day` : "Ended";
    info.append(title, destination, status);
    row.append(image, info);
    host.append(row);
  }
}
if (form) {
  form.elements.format.addEventListener("change", estimate);
  form.elements.bid.addEventListener("input", estimate);
  form.elements.days.addEventListener("input", estimate);
  form.elements.targetKind.addEventListener("change", () => loadDestinations(form.elements.targetKind.value));
  loadDestinations(form.elements.targetKind.value);
  estimate();
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("user-ad-status");
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = "Uploading\u2026";
    try {
      if (form.elements.targetId.disabled || !form.elements.targetId.value) throw new Error("Choose a LarpBlox destination for this ad.");
      const file = form.elements.image.files?.[0];
      if (!file || !["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) throw new Error("Choose a PNG, JPEG, or WebP image under 5 MB.");
      const payload = {
        format: form.elements.format.value,
        targetKind: form.elements.targetKind.value,
        targetId: form.elements.targetId.value.trim(),
        bid: Number(form.elements.bid.value),
        days: Number(form.elements.days.value)
      };
      const image = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read this image."));
        reader.readAsDataURL(file);
      });
      const uploaded = await fetch("/api/ads/image", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ image }) });
      const upload = await uploaded.json();
      if (!uploaded.ok) throw new Error(upload.error || "Could not upload this ad image.");
      payload.imageUrl = upload.imageUrl;
      status.textContent = "Publishing\u2026";
      const response = await fetch("/api/ads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not run this ad");
      status.textContent = result.price ? `Ad is running. ${result.price.toLocaleString()} R$ charged.` : "Your ad is running for free.";
      form.reset();
      estimate();
      loadDestinations(form.elements.targetKind.value);
      await loadMyAds().catch((error) => console.warn("Could not refresh campaigns", error));
      refreshAdSlots(true);
      adChannel?.postMessage("refresh");
      window.refreshRobux?.();
    } catch (error) {
      status.textContent = error.message || "Could not run this ad.";
    } finally {
      button.disabled = false;
    }
  });
  loadMyAds().catch((error) => {
    document.getElementById("user-ad-status").textContent = error.message;
  });
}
var adChannel = null;
function refreshAdSlots() {
  for (const slot of document.querySelectorAll("[data-user-ad-slot]")) {
    slot.replaceChildren();
    slot.hidden = true;
    slot.closest("[data-ad-placement]")?.setAttribute("hidden", "");
    slot.closest("[data-side-ad]")?.classList.remove("has-user-ad");
  }
}
refreshAdSlots();
