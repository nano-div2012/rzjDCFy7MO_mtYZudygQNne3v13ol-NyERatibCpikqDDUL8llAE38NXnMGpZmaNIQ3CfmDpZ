import {
  catalogModelUpload
} from "./chunk-JTJF7JA2.js";
import "./chunk-72LMBLM4.js";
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
  CATALOG_BODY_BUNDLES,
  CATALOG_FACES,
  CATALOG_GEARS,
  CATALOG_HATS,
  itemDate
} from "./chunk-BBEVJAKD.js";
import {
  resourceRoute
} from "./chunk-XKZMX5HX.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/catalog.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host) document.querySelectorAll('a[href^="./"]').forEach((link) => {
  const target = new URL(link.href, location.href);
  const view = target.pathname.split("/").pop().replace(".html", "");
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate(view === "index" ? "home" : view, { query: target.search });
  });
});
var queryInput = document.getElementById("catalog-query");
var heading = document.getElementById("catalog-featured-title");
var grid = document.getElementById("catalog-item-grid");
var empty = document.getElementById("catalog-empty");
var pagination = document.getElementById("catalog-pagination");
var pageStatus = document.getElementById("catalog-page-status");
var previousPage = document.getElementById("catalog-page-previous");
var nextPage = document.getElementById("catalog-page-next");
var categories = [...document.querySelectorAll("[data-category]")];
var cards = [];
var category = "featured";
var currentPage = 1;
var totalPages = 1;
var pageSize = 32;
var hatPreviewQueue = Promise.resolve();
var BLOXXER_TSHIRT = { id: "bloxxer-tshirt", username: "stearly", creator: false, kind: "tshirt", type: "T-Shirt", name: "Bloxxer", price: 0, url: "data:image/png;base64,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", owned: true, createdAt: "2007-05-30" };
function makeCard(item) {
  if (item.deleted) return;
  const card = document.createElement("div");
  card.className = "catalog-card";
  const link = document.createElement("a");
  link.className = "catalog-card-main";
  link.href = `./catalog-item.html?item=${encodeURIComponent(item.id)}`;
  link.setAttribute("aria-label", `View ${item.name}`);
  if (host) link.addEventListener("click", async (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const clothing = Boolean(item.kind && ["shirt", "pants", "tshirt"].includes(item.kind));
    const path = clothing ? await resourceRoute("clothes", item.id).catch(() => null) : null;
    host.navigate("catalog-item", { query: link.search, path: path || "/@stearly/larpblox/catalog" });
  });
  const preview = document.createElement("span");
  preview.className = "catalog-card-preview";
  const art = document.createElement("span");
  art.className = "catalog-card-art";
  if (item.type === "Face") {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = "";
    art.append(image);
  } else if (item.kind === "body-bundle") {
    const image = document.createElement("img");
    image.alt = `${item.name} preview`;
    art.append(image);
    renderBodyBundlePreview(image, item.id).catch((error) => {
      console.warn("Body bundle preview failed", error);
      image.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOy8QAAAAQHRSTlMA+ksxcbHPkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1lO1wAAALVJREFUeNrtlcEOwzAIQ4sh8P9/vGRqVtT0MKi2aRI+cWheShLsbSuVSh8Wy1FDEgAle7GI4gQQ0ayNqIUB0gHY6+Zgb8t+Dhgt8B0Au0WSOcS+rbgrReYluZJrsEqlf82Eq/GNWALplcdZALB+3C1OI6m0eFgLpROW7aK+2k5NsDP5VBMajleQJ1joBI9o2zflFm5g5pkKbxioVLAMwhRSD9rmcs0GE54/oXJnqgCUt5RKX9EDzqAB1CxoqLUAAAAASUVORK5CYII=";
    });
  } else if (item.kind === "gear") hatPreviewQueue = hatPreviewQueue.then(() => renderCapPreview(art, { item, png: true })).catch((error) => {
    console.warn("Gear preview failed", error);
    art.textContent = "\u{1F354}";
  });
  else if (item.kind) {
    const image = document.createElement("img");
    image.alt = `${item.name} on a gray character`;
    art.append(image);
    renderClothingPreview(image, item).catch((error) => {
      console.warn("Clothing preview failed", error);
      image.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOy8QAAAAQHRSTlMA+ksxcbHPkQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD1lO1wAAALVJREFUeNrtlcEOwzAIQ4sh8P9/vGRqVtT0MKi2aRI+cWheShLsbSuVSh8Wy1FDEgAle7GI4gQQ0ayNqIUB0gHY6+Zgb8t+Dhgt8B0Au0WSOcS+rbgrReYluZJrsEqlf82Eq/GNWALplcdZALB+3C1OI6m0eFgLpROW7aK+2k5NsDP5VBMajleQJ1joBI9o2zflFm5g5pkKbxioVLAMwhRSD9rmcs0GE54/oXJnqgCUt5RKX9EDzqAB1CxoqLUAAAAASUVORK5CYII=";
    });
  } else {
    hatPreviewQueue = hatPreviewQueue.then(() => renderCapPreview(art, { item, png: true })).catch((error) => {
      console.warn("Hat preview failed", error);
      art.textContent = "Preview unavailable";
    });
  }
  preview.append(art);
  const badge = makeLimitedBadge(item.limitedType);
  if (badge) preview.append(badge);
  const name = document.createElement("span");
  name.className = "catalog-card-name";
  name.textContent = item.name;
  const price = document.createElement("span");
  price.className = "catalog-card-price";
  price.textContent = item.id === "dominus-aureus" ? "Checking\u2026" : item.isOnSale === false ? "Off sale" : item.supply != null && item.sold >= item.supply ? "Sold out" : item.price ? `${item.price.toLocaleString()} R$` : "Free";
  link.append(preview, name, price);
  const meta = document.createElement("span");
  meta.className = "catalog-card-meta";
  const creator = document.createElement("span");
  creator.append("Creator: ");
  const creatorLink = document.createElement("a");
  creatorLink.className = "catalog-card-creator";
  creatorLink.href = `./profile.html?user=${encodeURIComponent(item.username || item.creator)}`;
  if (host) creatorLink.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate("profile", { query: creatorLink.search });
  });
  const avatar = document.createElement("img");
  setProfileIcon(avatar, item.username || item.creator);
  avatar.alt = "";
  creatorLink.append(avatar, `@${item.username || item.creator}`);
  creator.append(creatorLink);
  const updated = document.createElement("span");
  updated.textContent = `Updated: ${itemDate(item.updatedAt || item.createdAt?.slice(0, 10) || "2026-10-15")}`;
  meta.append(creator, updated);
  card.append(link, meta);
  grid.append(card);
  cards.push({ card, item, price });
}
[...CATALOG_HATS.filter((item) => !item.promoOnly), ...CATALOG_FACES, ...CATALOG_BODY_BUNDLES, ...CATALOG_GEARS, BLOXXER_TSHIRT].forEach(makeCard);
function updateResults() {
  const query = queryInput.value.trim().toLowerCase();
  const matchingCards = [];
  for (const entry of cards) {
    const { card, item } = entry;
    const kind = item.kind || item.type.toLowerCase();
    const matchesCategory = ["featured", "all"].includes(category) || category === "collectibles" && !!item.limitedType || category === "clothing" && ["shirt", "pants", "tshirt", "hat"].includes(kind) || category === "hats" && kind === "hat" || category === "faces" && kind === "face" || category === "shirts" && kind === "shirt" || category === "tshirts" && kind === "tshirt" || category === "pants" && kind === "pants" || category === "body" && kind === "body-bundle" || category === "gear" && kind === "gear";
    const matchesQuery = !query || `${item.name} ${kind} ${item.limitedType || ""} ${item.username || item.creator}`.toLowerCase().includes(query);
    if (matchesCategory && matchesQuery) matchingCards.push(card);
  }
  const pageCount = Math.max(1, Math.ceil(matchingCards.length / pageSize));
  totalPages = pageCount;
  currentPage = Math.min(currentPage, pageCount);
  const firstCard = (currentPage - 1) * pageSize;
  for (const card of cards.map((entry) => entry.card)) card.hidden = true;
  matchingCards.slice(firstCard, firstCard + pageSize).forEach((card) => {
    card.hidden = false;
  });
  grid.hidden = matchingCards.length === 0;
  empty.hidden = matchingCards.length > 0;
  pagination.hidden = matchingCards.length === 0 || pageCount <= 1;
  pageStatus.textContent = `${currentPage} of ${pageCount}`;
  previousPage.disabled = currentPage === 1;
  nextPage.disabled = currentPage === pageCount;
  const names = { featured: "Featured Items", collectibles: "Collectibles", all: "All Categories", clothing: "Clothing", hats: "Hats", faces: "Faces", shirts: "Shirts", tshirts: "T-Shirts", pants: "Pants", body: "Body Parts", gear: "Gear" };
  heading.textContent = `${names[category]} on LARPBLOX`;
}
previousPage.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    updateResults();
  }
});
nextPage.addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    updateResults();
  }
});
var initialSearch = new URLSearchParams(location.search).get("q")?.trim();
if (initialSearch) {
  queryInput.value = initialSearch;
  category = "all";
  categories.forEach((button) => button.classList.toggle("selected", button.dataset.category === "all"));
}
document.getElementById("catalog-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  updateResults();
});
queryInput.addEventListener("input", () => {
  currentPage = 1;
  updateResults();
});
for (const button of categories) button.addEventListener("click", () => {
  category = button.dataset.category;
  currentPage = 1;
  categories.forEach((item) => item.classList.toggle("selected", item === button));
  updateResults();
});
updateResults();
var dominusCard = cards.find(({ item }) => item.id === "dominus-aureus");
if (dominusCard) {
  try {
    const response = await fetch("/api/catalog/dominus-aureus", { cache: "no-store" });
    if (!response.ok) throw new Error("Offer unavailable");
    const offer = await response.json();
    const loadedAt = performance.now();
    const refreshPrice = () => {
      dominusCard.price.textContent = offer.freeUntil > offer.serverNow + performance.now() - loadedAt ? "Free" : `${dominusCard.item.regularPrice.toLocaleString()} R$`;
    };
    refreshPrice();
    if (dominusCard.price.textContent === "Free") {
      const timer = setInterval(() => {
        refreshPrice();
        if (dominusCard.price.textContent !== "Free") clearInterval(timer);
      }, 1e3);
    }
  } catch (error) {
    dominusCard.price.textContent = "Offer unavailable";
    console.warn("Could not load Dominus offer", error);
  }
}
try {
  const user = host?.user || await (host?.websim || window.websim)?.getUser();
  if (user?.username) document.getElementById("sidebar-username").textContent = user.username;
  const permission = await fetch("/api/upload-permission", { cache: "no-store" }).then((response2) => response2.json()).catch(() => ({ canUploadHats: false }));
  if (user?.id && permission.canUploadHats) {
    document.getElementById("publish-hat-open").hidden = false;
  }
  const response = await fetch("/api/clothing");
  if (response.ok) {
    const data = await response.json();
    data.items.forEach(makeCard);
    updateResults();
  }
} catch (error) {
  console.warn("Could not load catalog clothing", error);
}
var publishModal = document.getElementById("publish-hat-modal");
var publishForm = document.getElementById("publish-hat-form");
var limitedSelect = publishForm.elements.limitedType;
document.getElementById("publish-hat-open").addEventListener("click", () => {
  publishModal.hidden = false;
  publishForm.elements.name.focus();
});
document.getElementById("publish-hat-close").addEventListener("click", () => {
  publishModal.hidden = true;
});
publishModal.addEventListener("click", (event) => {
  if (event.target === publishModal) publishModal.hidden = true;
});
limitedSelect.addEventListener("change", () => {
  const limited = !!limitedSelect.value;
  document.getElementById("publish-hat-supply").hidden = !limited;
  publishForm.elements.supply.required = limited;
});
publishForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.getElementById("publish-hat-status");
  const button = document.getElementById("publish-hat-submit");
  const file = publishForm.elements.model.files?.[0];
  if (!file || !/\.(?:glb|rbxm|rbxmx)$/i.test(file.name) || file.size > 8 * 1024 * 1024) {
    status.textContent = "Choose a GLB, RBXM, or RBXMX model under 8 MB.";
    return;
  }
  button.disabled = true;
  status.textContent = "Publishing \xB7 700 R$\u2026";
  try {
    const params = new URLSearchParams({
      name: publishForm.elements.name.value.trim(),
      description: publishForm.elements.description.value.trim(),
      price: publishForm.elements.price.value,
      limitedType: limitedSelect.value,
      supply: limitedSelect.value ? publishForm.elements.supply.value : ""
    });
    const model = await catalogModelUpload(file);
    const response = await fetch(`/api/catalog/hats?${params}`, { method: "POST", headers: { "content-type": "model/gltf-binary" }, body: model });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not publish this hat.");
    const query = `?item=${encodeURIComponent(data.item.id)}`;
    if (host) host.navigate("catalog-editor", { query });
    else location.href = `./catalog-editor.html${query}`;
  } catch (error) {
    status.textContent = error.message || "Could not publish this hat.";
  } finally {
    button.disabled = false;
  }
});
