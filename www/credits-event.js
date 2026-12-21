import {
  resourceRoute
} from "./chunk-XKZMX5HX.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/credits-event.js
var host = document.documentElement.classList.contains("framed") ? window.parent.__larpbloxHost : null;
var deadline = document.getElementById("event-deadline");
var clockLabel = document.getElementById("event-clock-label");
var clockParts = [...document.querySelectorAll("[data-time]")];
var gameSlots = [...document.querySelectorAll("[data-event-game]")];
var status = document.getElementById("event-status");
var endsAt = Date.parse(deadline.dateTime);
var clockOffset = Date.now() - performance.now();
var standingsKey;
var loading = false;
function renderCountdown() {
  const remaining = Math.max(0, Math.ceil((endsAt - (performance.now() + clockOffset)) / 1e3));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  clockParts.forEach((part, index) => {
    part.textContent = String(values[index]).padStart(2, "0");
  });
  if (deadline.hidden !== (remaining === 0)) {
    clockLabel.firstChild.textContent = remaining ? "Voting closes at the end of " : "Voting has ended";
    deadline.hidden = !remaining;
  }
}
function renderStandings(games) {
  gameSlots.forEach((slot, index) => {
    const game = games[index];
    if (!game) {
      slot.replaceChildren("\u2014");
      return;
    }
    const query = game.id === "baseplate" ? "" : `?place=${encodeURIComponent(game.id)}`;
    const icon = document.createElement("img");
    icon.className = "event-game-icon";
    icon.src = game.iconUrl;
    icon.alt = "";
    const name = document.createElement("a");
    name.className = "event-game-name";
    name.href = `./preview.html${query}`;
    name.dataset.eventView = "preview";
    name.dataset.gameId = game.id;
    name.textContent = game.name;
    const count = document.createElement("span");
    count.textContent = `${game.superlikes.toLocaleString()} ${game.superlikes === 1 ? "Superlike" : "Superlikes"}`;
    const meta = document.createElement("div");
    meta.className = "event-game-meta";
    if (game.username) {
      const creator = document.createElement("a");
      creator.className = "event-creator";
      creator.href = `https://websim.com/@${encodeURIComponent(game.username)}`;
      creator.target = "_blank";
      creator.rel = "noopener";
      const avatar = document.createElement("img");
      avatar.src = `https://images.websim.com/avatar/${encodeURIComponent(game.username)}`;
      avatar.alt = "";
      creator.append(avatar, `@${game.username}`);
      meta.append(creator);
    }
    meta.append(count);
    const details = document.createElement("div");
    details.className = "event-game-details";
    details.append(name, meta);
    slot.replaceChildren(icon, details);
  });
}
async function loadStandings() {
  if (loading) return;
  loading = true;
  try {
    const response = await fetch("/api/credits-event");
    if (!response.ok) throw new Error("Could not load the standings.");
    const { games, endsAt: cutoff, now } = await response.json();
    endsAt = cutoff;
    clockOffset = now - performance.now();
    renderCountdown();
    const nextKey = JSON.stringify(games);
    if (nextKey !== standingsKey) {
      renderStandings(games);
      standingsKey = nextKey;
    }
    status.textContent = games.length ? "" : "No Superlikes yet.";
    status.hidden = games.length > 0;
  } catch {
    status.textContent = "Could not refresh the standings. Retrying shortly.";
    status.hidden = false;
  } finally {
    loading = false;
  }
}
if (host) {
  document.querySelector(".event-main").addEventListener("click", async (event) => {
    const link = event.target.closest("a[data-event-view]");
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const gameId = link.dataset.gameId;
    const path = gameId === "baseplate" ? "/@stearly/larpblox/games/1/Baseplate-baseplate" : gameId ? await resourceRoute("games", gameId).catch(() => null) : null;
    host.navigate(link.dataset.eventView, { query: link.search, path });
  });
}
renderCountdown();
loadStandings();
setInterval(renderCountdown, 1e3);
setInterval(() => {
  if (!document.hidden) loadStandings();
}, 15e3);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) loadStandings();
});
