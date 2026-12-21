import {
  mountItemComments
} from "./chunk-H3DCZELZ.js";
import {
  makeLimitedBadge
} from "./chunk-4WDO32PJ.js";
import {
  setProfileIcon
} from "./chunk-G2E2KC3K.js";
import "./chunk-ELAC3O5B.js";
import {
  renderBodyBundlePreview,
  renderClothingPreview
} from "./chunk-25XT6FMM.js";
import {
  renderCapPreview
} from "./chunk-HPZGZVXU.js";
import {
  BASEBALL_CAP,
  CATALOG_BODY_BUNDLES,
  CATALOG_FACES,
  CATALOG_GEARS,
  CATALOG_HATS,
  itemDate
} from "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/catalog-item.js
var id = new URLSearchParams(location.search).get("item");
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host) document.querySelectorAll('a[href^="./"]').forEach((link) => {
  const view = link.getAttribute("href").slice(2).split("?")[0].replace(".html", "");
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate(view === "index" ? "home" : view, { query: link.search });
  });
});
if (host) document.getElementById("item-creator").addEventListener("click", (event) => {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  host.navigate("profile", { query: event.currentTarget.search });
});
var BLOXXER_TSHIRT = { id: "bloxxer-tshirt", username: "stearly", creator: false, kind: "tshirt", type: "T-Shirt", name: "Bloxxer", price: 0, url: "data:image/png;base64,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", owned: true, createdAt: "2007-05-30" };
var item = { ...CATALOG_HATS.find((value) => value.id === id) || (id && /^hat-[0-9a-f-]{36}$/i.test(id) ? (await fetch(`/api/catalog/hats/${encodeURIComponent(id)}`).then((r) => r.ok ? r.json() : null).catch(() => null))?.item : null) || CATALOG_FACES.find((value) => value.id === id) || CATALOG_BODY_BUNDLES.find((value) => value.id === id) || CATALOG_GEARS.find((value) => value.id === id) || (id && /^[0-9a-f-]{36}$/i.test(id) ? (await fetch(`/api/clothing/${id}`).then((r) => r.ok ? r.json() : null).catch(() => null))?.item : null) || (id === BLOXXER_TSHIRT.id ? BLOXXER_TSHIRT : null) || BASEBALL_CAP };
var isDominus = item.id === "dominus-aureus";
var websim = host?.websim || window.websim;
var modal = document.getElementById("claim-modal");
var getButton = document.getElementById("get-item");
var status = document.getElementById("item-status");
var priceLabel = document.querySelector(".item-price-row strong");
var kind = item.kind || item.type?.toLowerCase();
var creator = item.username || item.creator;
var owned = !!item.owned;
var ownedSerial = null;
var ownedSerials = [];
var signedIn = false;
var localKey = `larpblox-owned:${item.id}:guest`;
var promotionLoaded = !isDominus;
var resaleData = null;
var selectedResale = null;
var offerClock = null;
var countdownTimer = null;
function updateCountdown() {
  if (!offerClock) return;
  const remaining = Math.max(0, offerClock.freeUntil - offerClock.serverNow - (performance.now() - offerClock.measuredAt));
  const countdown = document.getElementById("dominus-countdown");
  if (remaining <= 0) {
    countdown.hidden = true;
    clearInterval(countdownTimer);
    if (item.price === 0) {
      item.price = item.regularPrice;
      item.description = item.afterDescription;
      updateDetails();
      updateOwned();
    }
    return;
  }
  const seconds = Math.ceil(remaining / 1e3);
  document.getElementById("dominus-time").textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  countdown.hidden = false;
}
function applyDominusOffer(offer) {
  offerClock = { freeUntil: offer.freeUntil, serverNow: offer.serverNow, measuredAt: performance.now() };
  item.price = offer.price;
  item.description = offer.price ? item.afterDescription : "congratulations if you own this, this is free btw!";
  promotionLoaded = true;
  updateDetails();
  updateOwned();
  updateCountdown();
}
function updateDetails() {
  document.title = item.name;
  document.getElementById("item-title").textContent = item.name;
  document.getElementById("item-description").textContent = item.description || (kind === "tshirt" ? `Classic T-Shirt by @${creator}.` : `${item.kind === "pants" ? "Classic pants" : "Classic shirt"} by @${creator}.`);
  document.querySelector(".item-facts dd").textContent = item.type || (kind === "tshirt" ? "T-Shirt" : kind === "pants" ? "Pants" : "Shirt");
  const creatorLink = document.getElementById("item-creator");
  creatorLink.href = `./profile.html?user=${encodeURIComponent(creator)}`;
  setProfileIcon(creatorLink.querySelector("img"), creator);
  creatorLink.lastChild.textContent = `@${creator}`;
  document.getElementById("item-published").textContent = itemDate(item.publishedAt || item.createdAt?.slice(0, 10) || "2026-10-15");
  document.getElementById("item-updated").textContent = itemDate(item.updatedAt || item.createdAt?.slice(0, 10) || "2026-10-15");
  const soldOut = item.supply != null && item.sold >= item.supply;
  const resaleAvailable = Boolean(item.limitedType && resaleData?.cheapest != null && (soldOut || item.isOnSale === false));
  const displayPrice = selectedResale ? selectedResale.price : resaleAvailable ? resaleData.cheapest : item.price;
  document.getElementById("item-supply-row").hidden = item.supply == null;
  if (item.supply != null) document.getElementById("item-supply").textContent = `${Math.max(0, item.supply - item.sold).toLocaleString()} of ${item.supply.toLocaleString()}`;
  document.getElementById("item-serial-row").hidden = ownedSerials.length === 0 && ownedSerial == null;
  const visibleSerials = ownedSerials.length ? ownedSerials : ownedSerial == null ? [] : [ownedSerial];
  if (visibleSerials.length) document.getElementById("item-serial").textContent = `${visibleSerials.length} ${visibleSerials.length === 1 ? "copy" : "copies"} \xB7 ${visibleSerials.map((serial) => `#${serial}`).join(", ")}`;
  priceLabel.textContent = item.deleted ? "Deleted" : resaleAvailable ? `${resaleData.cheapest.toLocaleString()} R$` : item.isOnSale === false || item.price < 0 ? "Off sale" : soldOut ? "Sold out" : displayPrice ? `${displayPrice.toLocaleString()} R$` : "Free";
  document.getElementById("claim-description").textContent = `${displayPrice > 0 ? "Buy" : "Get"} ${item.name}${selectedResale ? ` from @${selectedResale.username}` : ` from @${creator}`} for ${displayPrice < 0 ? "Off sale" : displayPrice ? `${displayPrice.toLocaleString()} ROBUX` : "Free"}?`;
  document.getElementById("claim-title").textContent = displayPrice > 0 ? "Buy Item" : "Get Item";
  document.getElementById("claim-confirm").textContent = displayPrice > 0 ? "Buy Now" : "Get Now";
  const visual = document.getElementById("item-model");
  visual.replaceChildren();
  visual.setAttribute("aria-label", `Preview of ${item.name}`);
  if (kind === "face") {
    const image = new Image();
    image.src = item.image;
    image.alt = item.name;
    visual.append(image);
  } else if (kind === "body-bundle") {
    const image = new Image();
    image.alt = `${item.name} preview`;
    visual.append(image);
    renderBodyBundlePreview(image, item.id).catch((error) => console.warn("Preview failed", error));
  } else if (kind === "gear") renderCapPreview(visual, { interactive: true, item }).catch((error) => {
    console.warn("Preview failed", error);
    visual.textContent = "\u{1F354}";
  });
  else if (item.kind) {
    const image = new Image();
    image.alt = `${item.name} on a gray character`;
    visual.append(image);
    renderClothingPreview(image, item).catch((error) => console.warn("Preview failed", error));
  } else renderCapPreview(visual, { interactive: true, item }).catch((error) => {
    console.warn("Preview failed", error);
    visual.textContent = "Preview unavailable";
  });
  const badge = makeLimitedBadge(item.limitedType);
  document.getElementById("item-limited-badge").replaceChildren(...badge ? [badge] : []);
  document.querySelector(".item-visual-note").hidden = kind !== "hat";
  if (item.deleted) status.textContent = "This item was deleted by its creator.";
}
function updateOwned() {
  const isLimited = Boolean(item.limitedType);
  const soldOut = item.supply != null && item.sold >= item.supply;
  const hasResale = isLimited && (resaleData?.resellers?.length || 0) > 0;
  const reselling = soldOut || item.isOnSale === false;
  getButton.disabled = item.deleted || item.isOnSale === false && !hasResale || owned && !isLimited || !promotionLoaded || soldOut && (!hasResale || !signedIn);
  getButton.textContent = item.deleted ? "Deleted" : item.isOnSale === false && !hasResale ? "Off sale" : owned && !isLimited ? "Owned" : soldOut && !hasResale ? "Sold out" : !promotionLoaded ? "Checking\u2026" : (reselling ? resaleData?.cheapest : item.price) > 0 ? owned ? "Buy another" : "Buy" : owned ? "Get another" : "Get";
}
async function loadResellers() {
  if (!["hat", "shirt", "pants", "tshirt"].includes(kind) || !item.limitedType) return;
  try {
    const resaleBase = kind === "hat" ? `/api/catalog/hats/${encodeURIComponent(item.id)}` : `/api/clothing/${encodeURIComponent(item.id)}`;
    const response = await fetch(`${resaleBase}/resellers`, { cache: "no-store" });
    if (!response.ok) return;
    resaleData = await response.json();
    selectedResale = null;
    const host2 = document.getElementById("resale-host");
    host2.replaceChildren();
    const section = document.createElement("section");
    section.className = "resale-section";
    const heading = document.createElement("h2");
    heading.textContent = "Resellers";
    section.append(heading);
    if (owned && ownedSerial != null && signedIn) {
      const form = document.createElement("form");
      form.className = "resale-form";
      const label = document.createElement("label");
      label.textContent = "List your copy";
      const price = document.createElement("input");
      price.type = "number";
      price.min = "1";
      price.max = "10000000";
      price.required = true;
      price.placeholder = "Price in ROBUX";
      const button = document.createElement("button");
      button.type = "submit";
      button.textContent = "Sell";
      label.append(price);
      form.append(label, button);
      const status2 = document.createElement("p");
      status2.setAttribute("role", "status");
      form.append(status2);
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        button.disabled = true;
        try {
          const r = await fetch(`${resaleBase}/resellers`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ price: Number(price.value) }) });
          const d = await r.json();
          if (!r.ok) throw new Error(d.error || "Could not list item");
          status2.textContent = `Listed for ${d.price.toLocaleString()} R$`;
          await loadResellers();
        } catch (error) {
          status2.textContent = error.message;
        } finally {
          button.disabled = false;
        }
      });
      section.append(form);
    }
    if (!resaleData.resellers?.length) {
      const empty = document.createElement("p");
      empty.textContent = "No resale listings yet.";
      section.append(empty);
    } else {
      const list = document.createElement("div");
      list.className = "reseller-list";
      resaleData.resellers.forEach((offer, index) => {
        const row = document.createElement("div");
        row.className = "reseller-row";
        const seller = document.createElement("span");
        seller.textContent = `${index + 1}. @${offer.username} \xB7 #${offer.serial}`;
        const amount = document.createElement("strong");
        amount.textContent = `${offer.price.toLocaleString()} R$`;
        const buy = document.createElement("button");
        buy.type = "button";
        buy.textContent = "Buy";
        buy.disabled = !signedIn;
        buy.addEventListener("click", () => {
          selectedResale = offer;
          document.getElementById("claim-status").textContent = "";
          modal.hidden = false;
          updateDetails();
          document.getElementById("claim-confirm").focus();
        });
        row.append(seller, amount, buy);
        list.append(row);
      });
      section.append(list);
    }
    host2.append(section);
    updateDetails();
    updateOwned();
  } catch (error) {
    console.warn("Could not load resellers", error);
  }
}
function closeModal() {
  modal.hidden = true;
  selectedResale = null;
  updateDetails();
  getButton.focus();
}
getButton.addEventListener("click", () => {
  if (owned && !item.limitedType) return;
  const soldOut = item.supply != null && item.sold >= item.supply;
  if (soldOut || item.isOnSale === false) selectedResale = resaleData?.resellers?.[0] || null;
  updateDetails();
  document.getElementById("claim-status").textContent = "";
  modal.hidden = false;
  document.getElementById("claim-confirm").focus();
  const art = document.getElementById("claim-cap-art");
  art.replaceChildren();
  if (kind === "face") {
    const image = new Image();
    image.src = item.image;
    image.alt = "";
    art.append(image);
  } else if (kind === "body-bundle") {
    const image = new Image();
    image.alt = "";
    art.append(image);
    renderBodyBundlePreview(image, item.id).catch(() => {
    });
  } else if (item.kind) {
    const image = new Image();
    image.alt = "";
    art.append(image);
    renderClothingPreview(image, item).catch(() => {
    });
  } else if (kind === "gear") renderCapPreview(art, { item }).catch(() => {
    art.textContent = "\u{1F354}";
  });
  else renderCapPreview(art, { item }).catch(() => {
  });
});
document.getElementById("claim-close").addEventListener("click", closeModal);
document.getElementById("claim-cancel").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});
document.getElementById("claim-confirm").addEventListener("click", async () => {
  const button = document.getElementById("claim-confirm");
  button.disabled = true;
  let resalePurchase = false;
  try {
    if (!signedIn && (kind !== "hat" || item.price || isDominus || item.id.startsWith("hat-"))) throw new Error("Sign in to get this item.");
    if (signedIn) {
      const resaleBase = kind === "hat" ? `/api/catalog/hats/${encodeURIComponent(item.id)}` : `/api/clothing/${encodeURIComponent(item.id)}`;
      const path = selectedResale && item.limitedType ? `${resaleBase}/resellers/${encodeURIComponent(selectedResale.id)}/buy` : kind === "hat" ? "/api/inventory/hats" : kind === "gear" ? "/api/inventory/gears" : kind === "face" ? "/api/inventory/faces" : kind === "body-bundle" ? "/api/inventory/body-bundles" : `/api/clothing/${item.id}/buy`;
      resalePurchase = Boolean(selectedResale && item.limitedType);
      const body = ["hat", "gear"].includes(kind) ? { item: item.id, ...isDominus ? { expectedPrice: item.price } : {} } : kind === "face" ? { face: item.id.slice(5) } : kind === "body-bundle" ? { bundle: item.id } : {};
      const response = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const result = await response.json();
      if (!response.ok) {
        if (isDominus && Number.isFinite(result.freeUntil)) applyDominusOffer(result);
        throw new Error(result.error || "Could not buy this item.");
      }
      if (Number.isInteger(result.serial)) {
        ownedSerial = result.serial;
        if (!ownedSerials.includes(result.serial)) ownedSerials.push(result.serial);
        ownedSerials.sort((a, b) => a - b);
      }
    } else localStorage.setItem(localKey, "true");
    owned = true;
    selectedResale = null;
    if (item.supply != null && !resalePurchase) item.sold++;
    closeModal();
    updateDetails();
    updateOwned();
    status.textContent = "Item added to your inventory.";
    window.refreshRobux?.();
    new BroadcastChannel("larpblox-wallet").postMessage("refresh");
  } catch (error) {
    document.getElementById("claim-status").textContent = error.message || "Could not buy this item.";
  } finally {
    button.disabled = false;
  }
});
var edit = document.getElementById("clothing-edit");
edit.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = edit.querySelector("button");
  button.disabled = true;
  try {
    const name = document.getElementById("clothing-edit-name").value.trim();
    const price = Number(document.getElementById("clothing-edit-price").value);
    const response = await fetch(`/api/clothing/${item.id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, price }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not save changes.");
    item.name = name;
    item.price = price;
    updateDetails();
    updateOwned();
    status.textContent = "Item updated.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
updateDetails();
updateOwned();
if (["shirt", "pants", "tshirt", "hat", "gear", "face", "body-bundle"].includes(kind)) mountItemComments("item", item.id, document.getElementById("item-comments-host"));
if (isDominus) {
  try {
    const response = await fetch("/api/catalog/dominus-aureus", { cache: "no-store" });
    if (!response.ok) throw new Error("Offer unavailable");
    applyDominusOffer(await response.json());
    if (!document.getElementById("dominus-countdown").hidden) countdownTimer = setInterval(updateCountdown, 250);
  } catch (error) {
    status.textContent = "Could not load the current offer.";
    console.warn("Could not load Dominus offer", error);
  }
}
try {
  const user = host?.user || await websim?.getUser();
  if (user?.username) document.getElementById("sidebar-username").textContent = user.username;
  signedIn = !!user?.id;
  localKey = `larpblox-owned:${item.id}:${user?.id || "guest"}`;
  if (kind === "hat") {
    if (!item.deleted && signedIn && user.username?.toLowerCase() === creator?.toLowerCase()) {
      const editLink = document.getElementById("edit-item");
      editLink.hidden = false;
      editLink.href = `./catalog-editor.html?item=${encodeURIComponent(item.id)}`;
    }
    if (signedIn) {
      const response = await fetch("/api/inventory/hats");
      if (response.ok) {
        const inventory = await response.json();
        owned = inventory.hats.includes(item.id);
        ownedSerial = inventory.serials?.[item.id] ?? null;
        ownedSerials = inventory.copies?.[item.id] || (ownedSerial == null ? [] : [ownedSerial]);
      }
    } else owned = !item.id.startsWith("hat-") && !isDominus && localStorage.getItem(localKey) === "true";
  } else if (kind === "gear") {
    if (signedIn) {
      const response = await fetch("/api/inventory/gears");
      if (response.ok) owned = (await response.json()).gears.includes(item.id);
    }
    if (item.creator && user?.username?.toLowerCase() === item.creator.toLowerCase()) {
      edit.hidden = false;
      edit.href = `./catalog-editor.html?item=${encodeURIComponent(item.id)}`;
    }
  } else if (kind === "face" && signedIn) {
    const response = await fetch("/api/inventory/faces");
    if (response.ok) owned = (await response.json()).faces.includes(item.id.slice(5));
  } else if (kind === "body-bundle" && signedIn) {
    const response = await fetch("/api/inventory/body-bundles");
    if (response.ok) owned = (await response.json()).bundles.includes(item.id);
  } else if (["shirt", "pants", "tshirt"].includes(kind) && signedIn) {
    owned = Boolean(item.owned);
    ownedSerial = item.serial ?? null;
    ownedSerials = item.copies || (ownedSerial == null ? [] : [ownedSerial]);
  }
  if (["shirt", "pants", "tshirt"].includes(kind) && item.creator) {
    edit.hidden = false;
    document.getElementById("clothing-edit-name").value = item.name;
    const permission = await fetch("/api/upload-permission").then((response) => response.json()).catch(() => ({ canUploadHats: false }));
    const minimum = permission.canUploadHats ? 0 : kind === "tshirt" ? 2 : 5;
    const priceInput = document.getElementById("clothing-edit-price");
    priceInput.min = String(minimum);
    priceInput.value = Math.max(minimum, item.price);
  }
  const deletable = kind === "hat" ? item.id.startsWith("hat-") : /^[0-9a-f-]{36}$/i.test(item.id);
  if (deletable && !item.deleted) {
    const isCreator = kind === "hat" ? signedIn && user.username?.toLowerCase() === creator?.toLowerCase() : item.creator === true;
    const isAdmin = !isCreator && signedIn && await fetch("/api/moderation/status").then((r) => r.ok ? r.json() : null).then((s) => !!s?.isModerator).catch(() => false);
    if (isCreator || isAdmin) {
      const deleteButton = document.getElementById("delete-item");
      deleteButton.hidden = false;
      deleteButton.addEventListener("click", async () => {
        if (!confirm(`Delete ${item.name}? Everyone who bought it, except the creator, gets their ROBUX back.`)) return;
        deleteButton.disabled = true;
        const base = kind === "hat" ? "/api/catalog/hats" : "/api/clothing";
        const path = isCreator ? `${base}/${encodeURIComponent(item.id)}` : `/api/moderation/items/${encodeURIComponent(item.id)}`;
        try {
          const response = await fetch(path, { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ confirmDelete: true }) });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(data.error || "Could not delete this item.");
          status.textContent = `Deleted. Refunded ${data.refundedBuyers || 0} buyer(s).`;
          deleteButton.hidden = true;
          document.getElementById("edit-item").hidden = true;
          document.getElementById("clothing-edit").hidden = true;
          window.refreshRobux?.();
        } catch (error) {
          status.textContent = error.message;
          deleteButton.disabled = false;
        }
      });
    }
  }
} catch (error) {
  console.warn("Could not load item ownership", error);
}
updateDetails();
updateOwned();
if (item.limitedType) loadResellers();
