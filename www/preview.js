import {
  watchPlayingCounts
} from "./chunk-DUF2OOUL.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/game-superlikes.js
function initGameSuperlikes(gameId2) {
  const button = document.getElementById("game-superlike-button");
  const count = document.getElementById("game-superlike-count");
  const label = document.getElementById("game-superlike-label");
  const dialog = document.getElementById("game-superlike-dialog");
  const status = document.getElementById("game-superlike-status");
  const feedback = document.getElementById("game-superlike-feedback");
  const yes = document.getElementById("game-superlike-yes");
  const no = document.getElementById("game-superlike-no");
  const endpoint = `/api/game-superlikes?gameId=${encodeURIComponent(gameId2)}`;
  let state;
  let deadlineTimer;
  let loading = false;
  let submitting = false;
  let closed = false;
  function render() {
    const voted = Boolean(state?.voted);
    const blockedReason = state?.blockedReason;
    label.textContent = voted ? "Superliked" : "Superlike";
    button.disabled = !state || Boolean(blockedReason) || voted || closed || submitting;
    button.title = blockedReason || (closed ? "The event has ended." : voted ? "You Superliked this game." : state ? "Superlike this game" : "Loading Superlikes\u2026");
    if (state) {
      const formatted = state.count.toLocaleString();
      count.textContent = formatted;
      const countLabel = `${label.textContent}, ${formatted} ${state.count === 1 ? "Superlike" : "Superlikes"}`;
      button.setAttribute("aria-label", blockedReason ? `${countLabel}. ${blockedReason}` : countLabel);
    }
    yes.disabled = !state?.signedIn || Boolean(blockedReason) || voted || closed || submitting;
    no.disabled = submitting;
  }
  function showStatus(message) {
    status.textContent = message;
    status.hidden = !message;
  }
  function applyState(nextState) {
    state = nextState;
    const remaining = state.endsAt - state.now;
    closed = remaining <= 0;
    clearTimeout(deadlineTimer);
    if (!closed) {
      deadlineTimer = setTimeout(() => {
        closed = true;
        if (dialog.open) showStatus("The event has ended.");
        render();
      }, remaining);
    }
    render();
  }
  async function refresh() {
    if (loading || submitting) return;
    loading = true;
    const previousState = state;
    try {
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("Could not load Superlikes.");
      const latest = await response.json();
      if (!submitting && state === previousState) applyState(latest);
    } catch (error) {
      feedback.textContent = error.message;
      if (!state) button.title = error.message;
    } finally {
      loading = false;
    }
  }
  button.addEventListener("click", () => {
    showStatus(state.signedIn ? "" : "Sign in with Websim to Superlike games.");
    dialog.showModal();
  });
  no.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    if (submitting) event.preventDefault();
  });
  document.getElementById("game-superlike-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (yes.disabled) return;
    submitting = true;
    showStatus("");
    render();
    try {
      const response = await fetch(endpoint, { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not record your Superlike.");
      applyState(data);
      dialog.close();
      feedback.textContent = "Superlike recorded.";
    } catch (error) {
      showStatus(error.message || "Could not record your Superlike.");
    } finally {
      submitting = false;
      render();
      if (dialog.open) refresh();
    }
  });
  button.hidden = false;
  refresh();
  window.addEventListener("focus", refresh);
}

// larpblox_v8/preview.js
var placeId = new URLSearchParams(location.search).get("place");
var gameId = placeId || "baseplate";
var playLink = document.querySelector(".detail-play a");
var detailGameName = null;
var canShowSuperlikes = !placeId;
if (placeId) {
  try {
    const response = await fetch(`/api/published-games/${encodeURIComponent(placeId)}?metadata=1`);
    if (!response.ok) throw new Error("Game not found");
    const { game } = await response.json();
    canShowSuperlikes = game.visibility === "public";
    detailGameName = game.name;
    document.title = game.name;
    document.getElementById("baseplate-title").textContent = game.name;
    const thumb = document.getElementById("detail-thumbnail");
    thumb.src = game.thumbnailUrl || game.iconUrl;
    thumb.alt = `${game.name} game thumbnail`;
    document.getElementById("detail-era").hidden = true;
    document.getElementById("creator-name").textContent = game.username;
    document.getElementById("creator-link").href = `./profile.html?user=${encodeURIComponent(game.username)}`;
    document.getElementById("detail-description").textContent = game.description || "No description yet.";
    document.querySelector(".detail-playing").dataset.playingGame = game.id;
    document.querySelector(".detail-tabs").setAttribute("aria-label", `${game.name} details`);
    document.querySelector(".game-facts div:nth-child(2) dd").textContent = new Date(game.createdAt).toLocaleDateString();
    playLink.href = `./game.html?place=${encodeURIComponent(game.id)}`;
    playLink.setAttribute("aria-label", `Play ${game.name}`);
    if (game.visibility === "private") {
      playLink.removeAttribute("href");
      playLink.setAttribute("aria-disabled", "true");
      playLink.tabIndex = -1;
      document.getElementById("access-message").hidden = false;
    }
  } catch (error) {
    document.getElementById("baseplate-title").textContent = "Game unavailable";
    playLink.hidden = true;
    console.warn("Could not load game page", error);
  }
}
if (canShowSuperlikes) initGameSuperlikes(gameId);
var likeButton = document.getElementById("game-like-button");
var dislikeButton = document.getElementById("game-dislike-button");
var likeCount = document.getElementById("game-like-count");
var dislikeCount = document.getElementById("game-dislike-count");
var likeFeedback = document.getElementById("like-feedback");
var voteBars = [...document.querySelectorAll(".vote-bars i")];
var gameVote = null;
var canVote = false;
var voteRequestPending = false;
function renderGameVotes(data) {
  gameVote = data.vote === "like" || data.vote === "dislike" ? data.vote : null;
  canVote = Boolean(data.canVote);
  const likes = Number(data.likes || 0);
  const dislikes = Number(data.dislikes || 0);
  likeCount.textContent = likes.toLocaleString();
  dislikeCount.textContent = dislikes.toLocaleString();
  for (const [button, vote, label] of [[likeButton, "like", "Like"], [dislikeButton, "dislike", "Dislike"]]) {
    const selected = gameVote === vote;
    button.disabled = !canVote || voteRequestPending;
    button.setAttribute("aria-pressed", String(selected));
    button.setAttribute("aria-label", selected ? "Remove " + vote : label + " this game");
    button.title = canVote ? selected ? "Remove " + vote : label + " this game" : "Sign in to vote on games";
  }
  const total = likes + dislikes;
  const likeSegments = total ? Math.round(likes / total * voteBars.length) : 0;
  voteBars.forEach((bar, index) => {
    bar.classList.toggle("like", total > 0 && index < likeSegments);
    bar.classList.toggle("dislike", total > 0 && index >= likeSegments);
  });
}
async function loadGameVotes() {
  try {
    const response = await fetch("/api/game-likes?gameId=" + encodeURIComponent(gameId));
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load votes");
    renderGameVotes(data);
  } catch (error) {
    likeFeedback.textContent = error.message;
    console.warn("Could not load game votes", error);
  }
}
async function submitGameVote(vote) {
  if (!canVote || voteRequestPending) return;
  voteRequestPending = true;
  likeButton.disabled = true;
  dislikeButton.disabled = true;
  const nextVote = gameVote === vote ? null : vote;
  try {
    const response = await fetch("/api/game-likes?gameId=" + encodeURIComponent(gameId), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vote: nextVote })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not update vote");
    renderGameVotes(data);
    likeFeedback.textContent = nextVote === "like" ? "Game liked." : nextVote === "dislike" ? "Dislike recorded." : "Vote removed.";
  } catch (error) {
    likeFeedback.textContent = error.message;
  } finally {
    voteRequestPending = false;
    likeButton.disabled = !canVote;
    dislikeButton.disabled = !canVote;
  }
}
likeButton.addEventListener("click", () => submitGameVote("like"));
dislikeButton.addEventListener("click", () => submitGameVote("dislike"));
loadGameVotes();
var favoriteButton = document.getElementById("game-favorite-button");
var favoriteFeedback = document.getElementById("favorite-feedback");
var isFavorite = false;
var canFavorite = false;
var favoritePending = false;
var favoriteCount = 0;
function renderFavorite(data) {
  isFavorite = Boolean(data.favorite);
  canFavorite = Boolean(data.canFavorite);
  if (data.count !== void 0) favoriteCount = Number(data.count) || 0;
  favoriteButton.disabled = !canFavorite || favoritePending;
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.setAttribute("aria-label", isFavorite ? "Remove from favorites" : "Add to favorites");
  favoriteButton.title = canFavorite ? isFavorite ? "Remove from favorites" : "Add to favorites" : "Sign in to favorite games";
  document.getElementById("game-favorite-count").textContent = favoriteCount.toLocaleString();
}
async function loadFavorite() {
  try {
    const response = await fetch("/api/game-favorites?gameId=" + encodeURIComponent(gameId));
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load favorite status.");
    renderFavorite(data);
  } catch (error) {
    favoriteFeedback.textContent = error.message;
  }
}
favoriteButton.addEventListener("click", async () => {
  if (!canFavorite || favoritePending) return;
  favoritePending = true;
  renderFavorite({ favorite: isFavorite, canFavorite });
  try {
    const response = await fetch("/api/game-favorites?gameId=" + encodeURIComponent(gameId), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ favorite: !isFavorite })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not update favorite.");
    renderFavorite(data);
    favoriteFeedback.textContent = data.favorite ? "Added to favorites." : "Removed from favorites.";
  } catch (error) {
    favoriteFeedback.textContent = error.message;
  } finally {
    favoritePending = false;
    renderFavorite({ favorite: isFavorite, canFavorite });
  }
});
loadFavorite();
watchPlayingCounts();
var tabs = [...document.querySelectorAll('.detail-tabs [role="tab"]')];
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host && detailGameName) {
  window.parent.document.title = detailGameName;
  window.parent.document.getElementById("route-frame").title = detailGameName;
}
if (host) {
  document.querySelector('.preview-banner a[href="./catalog.html"]').addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate("catalog");
  });
  document.querySelector('.top-links a[href="./games.html"]').addEventListener("click", (event) => {
    event.preventDefault();
    host.navigate("games");
  });
  document.querySelector('.top-links a[href="./catalog.html"]').addEventListener("click", (event) => {
    event.preventDefault();
    host.navigate("catalog");
  });
  document.querySelector('.top-links a[href="./develop.html"]').addEventListener("click", (event) => {
    event.preventDefault();
    host.navigate("develop");
  });
  document.querySelector('.sidebar-links a[href="./avatar.html"]').addEventListener("click", (event) => {
    event.preventDefault();
    host.navigate("avatar");
  });
  document.querySelector('.sidebar-links a[href="./profile.html"]').addEventListener("click", (event) => {
    event.preventDefault();
    host.navigate("profile");
  });
  document.getElementById("creator-link").addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate("profile", { query: new URL(event.currentTarget.href).search });
  });
  document.querySelectorAll('a[href^="./index.html"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!link.getAttribute("href").startsWith("./index.html")) return;
      event.preventDefault();
      host.navigate("home");
    });
  });
  document.querySelector(".detail-play a").addEventListener("click", (event) => {
    event.preventDefault();
    if (playLink.getAttribute("aria-disabled") === "true") return;
    host.navigate("game", { query: placeId ? `?place=${encodeURIComponent(placeId)}` : "", gameTitle: detailGameName || "Baseplate" });
  });
}
var runningServers = document.getElementById("running-servers");
var serverPagination = document.getElementById("server-pagination");
var serverPageLabel = document.getElementById("server-page-label");
var activeServers = [];
var serverPage = 0;
var serversPerPage = 5;
function gameServerLink(serverId) {
  const params = new URLSearchParams();
  if (placeId) params.set("place", placeId);
  params.set("server", String(serverId));
  return `./game.html?${params}`;
}
function renderServers() {
  runningServers.replaceChildren();
  const pages = Math.max(1, Math.ceil(activeServers.length / serversPerPage));
  serverPage = Math.max(0, Math.min(serverPage, pages - 1));
  serverPageLabel.textContent = `${serverPage + 1} of ${pages}`;
  serverPagination.hidden = activeServers.length === 0;
  for (const button of serverPagination.querySelectorAll("button")) {
    button.disabled = ["first", "previous"].includes(button.dataset.page) ? serverPage === 0 : serverPage === pages - 1;
  }
  if (!activeServers.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No running games. Press Play to start one.";
    runningServers.append(empty);
    return;
  }
  for (const server of activeServers.slice(serverPage * serversPerPage, (serverPage + 1) * serversPerPage)) {
    const card = document.createElement("div");
    card.className = "server-card";
    const actions = document.createElement("div");
    actions.className = "server-card-actions";
    const count = document.createElement("span");
    count.textContent = `${server.playerCount} of 50 players max`;
    const join = document.createElement("a");
    join.href = gameServerLink(server.id);
    join.dataset.server = server.id;
    join.textContent = server.playerCount >= 50 ? "Full" : "Join";
    if (server.playerCount >= 50) {
      join.setAttribute("aria-disabled", "true");
      join.tabIndex = -1;
    }
    actions.append(count, join);
    const avatars = document.createElement("div");
    avatars.className = "server-avatars";
    for (const player of server.players) {
      const name = player.username || "Guest";
      const guest = /^Guest\d{4}$/.test(name) || name === "Guest";
      const avatar = guest ? document.createElement("span") : document.createElement("a");
      avatar.className = "server-avatar";
      avatar.title = guest ? name : `@${name}`;
      avatar.setAttribute("aria-label", avatar.title);
      if (!guest) {
        avatar.href = `./profile.html?user=${encodeURIComponent(name)}`;
        if (host) avatar.addEventListener("click", (event) => {
          if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          host.navigate("profile", { query: avatar.search });
        });
        const img = document.createElement("img");
        img.src = `https://images.websim.com/avatar/${encodeURIComponent(name)}`;
        img.alt = "";
        img.onerror = () => img.remove();
        avatar.append(img);
      }
      const initial = document.createElement("span");
      initial.textContent = name.slice(0, 1).toUpperCase();
      avatar.append(initial);
      avatars.append(avatar);
    }
    card.append(actions, avatars);
    runningServers.append(card);
  }
}
async function refreshServers() {
  if (playLink.getAttribute("aria-disabled") === "true") {
    activeServers = [];
    renderServers();
    runningServers.textContent = "This game is currently inaccessible.";
    return;
  }
  try {
    const response = await fetch(`/api/game-servers?gameId=${encodeURIComponent(gameId)}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load servers");
    activeServers = (await response.json()).servers || [];
    renderServers();
  } catch (error) {
    runningServers.innerHTML = '<div class="empty-state">Servers are unavailable right now.</div>';
    serverPagination.hidden = true;
    console.warn("Could not load game servers", error);
  }
}
runningServers.addEventListener("click", async (event) => {
  const join = event.target.closest("a[data-server]");
  if (!join) return;
  event.preventDefault();
  if (join.getAttribute("aria-disabled") === "true") return;
  const selectedId = Number(join.dataset.server);
  try {
    const response = await fetch(`/api/game-servers?gameId=${encodeURIComponent(gameId)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5e3)
    });
    if (response.ok) {
      activeServers = (await response.json()).servers || [];
      const selected = activeServers.find((server) => server.id === selectedId);
      if (!selected || selected.playerCount < 1 || selected.playerCount >= 50) {
        renderServers();
        return;
      }
    }
  } catch {
  }
  if (host) host.navigate("game", { query: join.search, gameTitle: detailGameName || "Baseplate" });
  else window.location.href = join.href;
});
serverPagination.addEventListener("click", (event) => {
  const page = event.target.closest("button[data-page]")?.dataset.page;
  if (!page) return;
  const last = Math.max(0, Math.ceil(activeServers.length / serversPerPage) - 1);
  serverPage = page === "first" ? 0 : page === "previous" ? serverPage - 1 : page === "next" ? serverPage + 1 : last;
  renderServers();
});
function selectTab(name) {
  for (const tab of tabs) {
    const active = tab.dataset.tab === name;
    tab.classList.toggle("selected", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(`panel-${tab.dataset.tab}`).hidden = !active;
  }
  if (name === "servers") refreshServers();
}
for (const tab of tabs) {
  tab.addEventListener("click", () => selectTab(tab.dataset.tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(tabs.indexOf(tab) + delta + tabs.length) % tabs.length];
    selectTab(next.dataset.tab);
    next.focus();
  });
}
var serverRefreshTimer = setInterval(() => {
  if (!document.getElementById("panel-servers").hidden) refreshServers();
}, 1e4);
window.addEventListener("pagehide", () => clearInterval(serverRefreshTimer), { once: true });
document.getElementById("preview-search").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  if (host) host.navigate("home");
  else window.location.href = "./index.html#games";
});
var platform = host?.websim || window.websim;
if (platform) {
  const [userResult, creatorResult] = await Promise.allSettled([
    host?.user || platform.getUser(),
    placeId ? Promise.resolve(null) : platform.getCreator()
  ]);
  const user = userResult.status === "fulfilled" ? userResult.value : null;
  if (user?.username && user.username !== "anonymous") {
    document.getElementById("sidebar-username").textContent = user.username;
  }
  const creator = creatorResult.status === "fulfilled" ? creatorResult.value : null;
  if (creator?.username) {
    if (host) host.publisher = creator.username;
    document.getElementById("creator-name").textContent = creator.username;
    document.getElementById("creator-link").href = `./profile.html?user=${encodeURIComponent(creator.username)}`;
  }
}
