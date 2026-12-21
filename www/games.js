import {
  resourceRoute
} from "./chunk-XKZMX5HX.js";
import {
  watchPlayingCounts
} from "./chunk-DUF2OOUL.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/games.js
var search = document.getElementById("catalog-search");
var content = document.querySelector(".catalog-content");
var noResults = document.getElementById("no-results");
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var routes = { "index.html": "home", "games.html": "games", "catalog.html": "catalog", "robux.html": "robux", "promocodes.html": "promocodes", "develop.html": "develop", "avatar.html": "avatar", "profile.html": "profile", "preview.html": "preview" };
if (host) {
  document.querySelectorAll('a[href^="./"]').forEach((link) => {
    const target = new URL(link.href, location.href);
    const view = routes[target.pathname.split("/").pop()];
    if (!view) return;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      host.navigate(view, { query: target.search });
    });
  });
}
var categories = [
  { id: "featured", metric: "recommendation" },
  { id: "popular", metric: "weeklyPlays", label: "plays this week" },
  { id: "most-visited", metric: "visits", label: "visits" },
  { id: "top-rated", metric: "likes", label: "likes" }
];
var requestedCategory = new URLSearchParams(location.search).get("category");
var expandedCategory = categories.some((category) => category.id === requestedCategory) ? requestedCategory : null;
for (const category of categories) {
  const section = document.getElementById(category.id);
  const link = section.querySelector(".catalog-view-all");
  section.classList.toggle("catalog-expanded", category.id === expandedCategory);
  if (category.id === expandedCategory) {
    link.href = "./games.html";
    link.textContent = "Back to Games";
    section.hidden = false;
  } else if (expandedCategory) {
    section.hidden = true;
  }
}
function makeCard(game, category, index) {
  const card = document.createElement("a");
  card.className = "catalog-card";
  card.href = game.id === "baseplate" ? "./preview.html" : "./preview.html?place=" + encodeURIComponent(game.id);
  card.dataset.name = game.name.toLowerCase();
  card.dataset.rank = String(index);
  const count = game[category.metric] || 0;
  card.setAttribute("aria-label", "View " + game.name + (category.label ? ", " + count + " " + category.label : ""));
  const art = document.createElement("span");
  art.className = "catalog-art";
  const image = document.createElement("img");
  image.src = game.iconUrl || game.thumbnailUrl || "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACAWGBwYFCAcGhwkIiAmMFA0MCwsMGJGSjpQdGZ6eHJmcG6AkLicgIiuim5woNqirr7EztDOfJri8uDI8LjKzsb/2wBDASIkJDAqMF40NF7GhHCExsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsb/wAARCABAAEADASIAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAJxAAAgACCgMAAwAAAAAAAAAAAAEDEQISExQhMUFScaFRU2GB4fD/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQMCBP/EABYRAQEBAAAAAAAAAAAAAAAAAAASEf/aAAwDAQACEQMRAD8A9SS1I14OiS1I6JvrzMSEjUhIqMpFa8GtA8SKzItFtYoshkEdKoqmbeF7ELxB9nRxTSVqiqZvMHf0y3iBv6YohapJEvEDf0LeDvQolZEkLaDvRLWD7EKSXzwAZtwAAAAAAAADFfSpTxo9gQDr6OGn9Af0hlyOM+BJ0dHMB8X5CxfAyWanyMFR/UwP/9k=";
  image.alt = "";
  art.append(image);
  const title = document.createElement("span");
  title.className = "catalog-title";
  title.textContent = game.name;
  const playing = document.createElement("span");
  playing.className = "catalog-playing";
  playing.dataset.playingGame = game.id;
  playing.textContent = "0 Playing";
  const stat = document.createElement("span");
  stat.className = "catalog-stat";
  stat.textContent = category.label ? count + " " + category.label : "";
  card.append(art, title, playing, stat);
  if (host) card.addEventListener("click", async (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const path = game.id === "baseplate" ? "/@stearly/larpblox/games/1/Baseplate-baseplate" : await resourceRoute("games", game.id).catch(() => null);
    host.navigate("preview", {
      query: game.id === "baseplate" ? "" : "?place=" + encodeURIComponent(game.id),
      path: path || "/@stearly/larpblox/games"
    });
  });
  return card;
}
function filterGames() {
  const query = search.value.trim().toLowerCase();
  content.classList.toggle("catalog-search-active", Boolean(query));
  let foundAny = false;
  for (const category of categories) {
    const section = document.getElementById(category.id);
    if (expandedCategory && category.id !== expandedCategory) continue;
    let sectionFound = false;
    for (const card of section.querySelectorAll(".catalog-card")) {
      const found = card.dataset.name.includes(query);
      const beyondPreview = !expandedCategory && !query && Number(card.dataset.rank) >= 5;
      card.hidden = !found || beyondPreview;
      sectionFound ||= found;
    }
    section.hidden = !sectionFound;
    foundAny ||= sectionFound;
  }
  noResults.hidden = foundAny;
}
function renderGames(games2) {
  for (const category of categories) {
    const section = document.getElementById(category.id);
    const row = section.querySelector(".catalog-row");
    let ordered = [...games2];
    if (category.metric === "recommendation") {
      for (let i = ordered.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
      }
      ordered.sort((a, b) => Number(b.name === "Horrific Housing") - Number(a.name === "Horrific Housing"));
    } else {
      ordered.sort((a, b) => (b[category.metric] || 0) - (a[category.metric] || 0) || a.name.localeCompare(b.name));
    }
    for (const [index, game] of ordered.entries()) row.append(makeCard(game, category, index));
  }
  watchPlayingCounts();
  filterGames();
}
search.addEventListener("input", filterGames);
var games = [];
try {
  const response = await fetch("/api/game-rankings");
  if (!response.ok) throw new Error("Could not load game rankings");
  ({ games } = await response.json());
} catch (error) {
  console.warn("Could not load game rankings", error);
  games = [{ id: "baseplate", name: "Baseplate", iconUrl: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACAWGBwYFCAcGhwkIiAmMFA0MCwsMGJGSjpQdGZ6eHJmcG6AkLicgIiuim5woNqirr7EztDOfJri8uDI8LjKzsb/2wBDASIkJDAqMF40NF7GhHCExsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsb/wAARCABAAEADASIAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAJxAAAgACCgMAAwAAAAAAAAAAAAEDEQISExQhMUFScaFRU2GB4fD/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQMCBP/EABYRAQEBAAAAAAAAAAAAAAAAAAASEf/aAAwDAQACEQMRAD8A9SS1I14OiS1I6JvrzMSEjUhIqMpFa8GtA8SKzItFtYoshkEdKoqmbeF7ELxB9nRxTSVqiqZvMHf0y3iBv6YohapJEvEDf0LeDvQolZEkLaDvRLWD7EKSXzwAZtwAAAAAAAADFfSpTxo9gQDr6OGn9Af0hlyOM+BJ0dHMB8X5CxfAyWanyMFR/UwP/9k=", visits: 0, weeklyPlays: 0, likes: 0 }];
}
renderGames(games);
try {
  const user = await window.websim?.getUser();
  if (user?.username && user.username !== "anonymous") {
    document.getElementById("sidebar-username").textContent = user.username;
  }
} catch (error) {
  console.warn("Could not load profile for games page", error);
}
