import {
  createActivityBadge
} from "./chunk-EBFEOAG2.js";
import {
  setProfileIcon
} from "./chunk-G2E2KC3K.js";
import "./chunk-ELAC3O5B.js";
import "./chunk-HPZGZVXU.js";
import "./chunk-BBEVJAKD.js";
import {
  watchPlayingCounts
} from "./chunk-DUF2OOUL.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/search-results.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var params = new URLSearchParams(location.search);
var allowedTypes = /* @__PURE__ */ new Set(["people", "games", "groups", "library"]);
var type = allowedTypes.has(params.get("type")) ? params.get("type") : "people";
var grid = document.getElementById("results-grid");
var empty = document.getElementById("results-empty");
var heading = document.getElementById("results-title");
var input = document.getElementById("results-query");
var pager = document.getElementById("results-pagination");
var categoryName = { people: "Player", games: "Game", groups: "Group", library: "Library" }[type];
var q = (params.get("q") || "").trim().slice(0, 60);
var page = Math.max(1, Number.parseInt(params.get("page") || "1", 10) || 1);
var pageCount = 1;
var refreshPlayingCounts = null;
input.value = q;
document.querySelector(".search-main").classList.toggle("search-games", type === "games");
function openLink(event, view, query) {
  if (!host || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  host.navigate(view, { query });
}
function personCard(person) {
  const link = document.createElement("a");
  link.className = "person-result";
  link.href = `./profile.html?user=${encodeURIComponent(person.username)}`;
  const portrait = document.createElement("span");
  portrait.className = "person-result-portrait";
  const avatar = document.createElement("img");
  setProfileIcon(avatar, person.username);
  avatar.alt = "";
  portrait.append(avatar);
  const activity = createActivityBadge(person.activity);
  if (activity) portrait.append(activity);
  const name = document.createElement("span");
  name.className = "person-result-name";
  name.textContent = person.username;
  link.append(portrait, name);
  link.addEventListener("click", (event) => openLink(event, "profile", link.search));
  return link;
}
function gameCard(game) {
  const link = document.createElement("a");
  link.className = "game-result";
  link.href = game.id === "baseplate" ? "./preview.html" : `./preview.html?place=${encodeURIComponent(game.id)}`;
  const art = document.createElement("img");
  art.src = game.iconUrl?.startsWith("/") ? `.${game.iconUrl}` : game.iconUrl || "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACAWGBwYFCAcGhwkIiAmMFA0MCwsMGJGSjpQdGZ6eHJmcG6AkLicgIiuim5woNqirr7EztDOfJri8uDI8LjKzsb/2wBDASIkJDAqMF40NF7GhHCExsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsb/wAARCABAAEADASIAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAJxAAAgACCgMAAwAAAAAAAAAAAAEDEQISExQhMUFScaFRU2GB4fD/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQMCBP/EABYRAQEBAAAAAAAAAAAAAAAAAAASEf/aAAwDAQACEQMRAD8A9SS1I14OiS1I6JvrzMSEjUhIqMpFa8GtA8SKzItFtYoshkEdKoqmbeF7ELxB9nRxTSVqiqZvMHf0y3iBv6YohapJEvEDf0LeDvQolZEkLaDvRLWD7EKSXzwAZtwAAAAAAAADFfSpTxo9gQDr6OGn9Af0hlyOM+BJ0dHMB8X5CxfAyWanyMFR/UwP/9k=";
  art.alt = "";
  const name = document.createElement("span");
  name.className = "game-result-name";
  name.textContent = game.name;
  const playing = document.createElement("span");
  playing.className = "game-result-playing";
  playing.dataset.playingGame = game.id;
  playing.textContent = "0 Playing";
  const rating = document.createElement("span");
  rating.className = "game-result-rating";
  rating.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 6; i++) rating.append(document.createElement("i"));
  link.append(art, name, playing, rating);
  link.addEventListener("click", (event) => openLink(event, "preview", link.search));
  return link;
}
function showHeading() {
  heading.replaceChildren();
  heading.append(`${categoryName} Results for `);
  const bold = document.createElement("strong");
  bold.textContent = q;
  heading.append(bold);
  document.title = `${categoryName} Search`;
  if (host) window.parent.document.title = document.title;
}
async function load() {
  input.value = q;
  showHeading();
  grid.replaceChildren();
  pager.hidden = true;
  empty.hidden = false;
  if (!q) {
    empty.textContent = "Enter a search term.";
    return;
  }
  if (type === "groups" || type === "library") {
    empty.textContent = `${type === "groups" ? "Groups" : "Library"} search is not available yet.`;
    return;
  }
  empty.textContent = "Searching\u2026";
  try {
    const response = await fetch(`/api/search/${type}?q=${encodeURIComponent(q)}&page=${page}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Search could not be loaded.");
    const data = await response.json();
    pageCount = Math.max(1, Math.ceil(data.total / data.pageSize));
    if (page > pageCount) {
      page = pageCount;
      return load();
    }
    const items = data.items || [];
    empty.hidden = items.length > 0;
    if (!items.length) empty.textContent = "No Results Found";
    grid.className = type === "people" ? "people-grid" : "games-grid-results";
    grid.replaceChildren(...items.map(type === "people" ? personCard : gameCard));
    if (type === "games") {
      if (!refreshPlayingCounts) refreshPlayingCounts = watchPlayingCounts(grid);
      else refreshPlayingCounts();
    }
    pager.hidden = data.total === 0;
    document.getElementById("results-page-label").textContent = `${page} of ${pageCount}`;
    for (const id of ["results-first", "results-prev"]) document.getElementById(id).disabled = page === 1;
    for (const id of ["results-next", "results-last"]) document.getElementById(id).disabled = page === pageCount;
  } catch (error) {
    empty.hidden = false;
    empty.textContent = error.message;
  }
}
function changePage(next) {
  page = Math.min(pageCount, Math.max(1, next));
  load();
}
document.getElementById("results-first").addEventListener("click", () => changePage(1));
document.getElementById("results-prev").addEventListener("click", () => changePage(page - 1));
document.getElementById("results-next").addEventListener("click", () => changePage(page + 1));
document.getElementById("results-last").addEventListener("click", () => changePage(pageCount));
document.getElementById("results-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nextQuery = input.value.trim().slice(0, 60);
  const unchanged = nextQuery === q;
  q = nextQuery;
  page = 1;
  const headerInput = host ? window.parent.document.querySelector(".site-header .search-box input") : document.querySelector(".site-header .search-box input");
  if (headerInput) headerInput.value = q;
  if (unchanged) load();
  else {
    const query = `?type=${encodeURIComponent(type)}&q=${encodeURIComponent(q)}`;
    if (host) host.navigate("search", { query });
    else location.href = `./search.html${query}`;
  }
});
if (host) {
  for (const link of document.querySelectorAll('a[href^="./"]')) {
    link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const view = link.pathname.split("/").pop().replace(".html", "");
      host.navigate(view === "index" ? "home" : view, { query: link.search });
    });
  }
}
Promise.resolve(host?.userPromise || (host?.websim || window.websim)?.getUser()).then((user) => {
  if (user?.username && user.username !== "anonymous") document.getElementById("sidebar-username").textContent = user.username;
}).catch(() => {
});
load();
