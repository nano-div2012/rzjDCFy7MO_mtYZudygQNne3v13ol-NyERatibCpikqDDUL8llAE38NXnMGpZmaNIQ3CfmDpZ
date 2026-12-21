import {
  showAccountModerationPage
} from "./chunk-QKH5UMNJ.js";
import {
  createActivityBadge
} from "./chunk-EBFEOAG2.js";
import {
  startWebPresence
} from "./chunk-KZIC3FPX.js";
import {
  setProfileIcon
} from "./chunk-G2E2KC3K.js";
import "./chunk-ELAC3O5B.js";
import "./chunk-HPZGZVXU.js";
import {
  CATALOG_FACES,
  CATALOG_HATS
} from "./chunk-BBEVJAKD.js";
import {
  watchPlayingCounts
} from "./chunk-DUF2OOUL.js";
import {
  sharedJson
} from "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/home.js
var refreshPlayingCounts = watchPlayingCounts();
var sitePresence = startWebPresence("online");
var homeUsername = document.getElementById("home-username");
var sidebarUsername = document.getElementById("sidebar-username");
var avatarLink = document.getElementById("avatar-link");
var avatar = document.getElementById("home-avatar");
var avatarFallback = document.getElementById("avatar-fallback");
var baseplateCard = document.getElementById("baseplate-card");
var homeFriendsList = document.getElementById("home-friends-list");
var homeFriendsTitle = document.getElementById("home-friends-title");
var homeFavoritesList = document.getElementById("home-favorites-list");
var homeFeedForm = document.getElementById("home-feed-form");
var homeFeedInput = document.getElementById("home-feed-input");
var homeFeedList = document.getElementById("home-feed-list");
var homeFeedStatus = document.getElementById("home-feed-status");
var homeFeedSubmit = document.getElementById("home-feed-submit");
var HOME_GAME_PREVIEW_LIMIT = 5;
var routeFrame = document.getElementById("route-frame");
var routeLoadingIndicator = document.getElementById("route-loading-indicator");
var blogAnnouncement = document.getElementById("blog-announcement");
var blogAnnouncementRead = document.getElementById("blog-announcement-read");
var blogAnnouncementDismiss = document.getElementById("blog-announcement-dismiss");
var loginRequired = document.getElementById("login-required");
var loginRequiredClose = document.getElementById("login-required-close");
var restrictedViews = /* @__PURE__ */ new Set(["catalog", "catalog-item", "catalog-editor", "develop", "create-game", "studio", "avatar", "profile", "friends", "robux", "promocodes"]);
var accountResolved = false;
var signedIn = false;
var accountPromise = (async () => {
  try {
    return await window.websim?.getUser();
  } catch (error) {
    console.warn("Could not load Websim account", error);
    return null;
  }
})();
var blogAnnouncementStorageKey = null;
var currentView = "home";
var currentQuery = "";
var canonicalRoot = "/@stearly/larpblox";
var assetBase = new URL("./", import.meta.url).href;
var playerNumericId = null;
var pageTitles = {
  home: "LARPBLOX",
  search: "Search",
  friends: "My Friends",
  games: "Games",
  groups: "Groups",
  forums: "Forums",
  catalog: "Catalog",
  robux: "Buy ROBUX",
  promocodes: "Promocodes",
  settings: "Settings",
  develop: "Develop",
  "create-game": "Create Game",
  studio: "LarpBlox Studio",
  xbox: "XBOX Launcher",
  "catalog-item": "Baseball Cap",
  "catalog-editor": "Cap Editor",
  avatar: "Avatar",
  profile: "Profile",
  blog: "Blog",
  "credits-event": "LARPBLOX Best Games Gets Credits",
  preview: "Baseplate",
  game: "Baseplate Game"
};
function coverGameFrame(sourceWindow, query = "", title = null) {
  if (sourceWindow !== routeFrame.contentWindow) return;
  const wasGame = currentView === "game";
  currentView = "game";
  currentQuery = query;
  document.body.classList.add("route-active", "route-game");
  document.body.classList.remove("route-loading", "route-studio", "route-xbox");
  routeFrame.hidden = false;
  routeLoadingIndicator.hidden = true;
  document.title = title || document.title || pageTitles.game;
  routeFrame.title = document.title;
  window.larpbloxMusic?.setSitePage(false);
  if (!wasGame) history.replaceState({ larpbloxView: "game", larpbloxQuery: query, larpbloxTitle: document.title }, "");
}
function pathForView(view) {
  if (view === "credits-event") return new URL("credits-event.html", assetBase).pathname;
  const paths = { home: "", games: "/games", groups: "/groups", catalog: "/catalog", avatar: "/avatar", profile: "/profile", develop: "/develop", robux: "/robux", friends: "/friends" };
  return canonicalRoot + (paths[view] ?? `/${view}`);
}
function navigate(view, { record = true, query = "", gameTitle = "", path = null } = {}) {
  if (!(view in pageTitles)) return;
  if (view === "game" && !new URLSearchParams(query).has("place") && currentView === "preview") {
    const previewPlace = new URLSearchParams(currentQuery).get("place");
    if (previewPlace) query = `?place=${encodeURIComponent(previewPlace)}`;
  }
  if (restrictedViews.has(view)) {
    if (!accountResolved) {
      accountPromise.then((user2) => {
        accountResolved = true;
        signedIn = Boolean(user2?.id && user2.username && user2.username !== "anonymous");
        if (signedIn) navigate(view, { record, query });
        else if (!loginRequired.open) loginRequired.showModal();
      });
      return;
    }
    if (!signedIn) {
      if (!loginRequired.open) loginRequired.showModal();
      return;
    }
  }
  const targetPath = path || pathForView(view);
  if (view === currentView && query === currentQuery) {
    if (record && location.pathname !== targetPath) {
      history.pushState({ larpbloxView: view, larpbloxQuery: query, larpbloxTitle: gameTitle }, "", targetPath);
    }
    return;
  }
  currentView = view;
  currentQuery = query;
  sitePresence.set(view === "game" ? "offline" : view === "studio" ? "studio" : "online");
  window.larpbloxMusic?.setSitePage(view !== "game" && view !== "studio" && view !== "xbox");
  if (record) {
    history.pushState({ larpbloxView: view, larpbloxQuery: query, larpbloxTitle: gameTitle }, "", targetPath);
  }
  document.body.classList.toggle("route-game", view === "game");
  document.body.classList.toggle("route-studio", view === "studio");
  document.body.classList.toggle("route-xbox", view === "xbox");
  if (view === "home") {
    routeFrame.onload = null;
    routeFrame.hidden = true;
    routeFrame.src = "about:blank";
    routeLoadingIndicator.hidden = true;
    document.body.classList.remove("route-active", "route-loading");
    document.title = pageTitles.home;
    if (signedIn) {
      loadHomeFriends();
      loadHomeFavorites(window.__larpbloxHost.user?.username);
      loadRecentlyPlayedGames();
    }
  } else {
    document.body.classList.add("route-active", "route-loading");
    routeLoadingIndicator.hidden = view === "game";
    const item = [...CATALOG_HATS, ...CATALOG_FACES].find((hat) => hat.id === new URLSearchParams(query).get("item"));
    const title = item && view === "catalog-item" ? item.name : item && view === "catalog-editor" ? `${item.name} Editor` : view === "game" && gameTitle ? gameTitle : pageTitles[view];
    routeFrame.title = title;
    routeFrame.onload = () => {
      try {
        if (routeFrame.contentWindow?.location.pathname.endsWith("/game.html")) {
          coverGameFrame(routeFrame.contentWindow, routeFrame.contentWindow.location.search, routeFrame.contentDocument?.title);
          return;
        }
      } catch (error) {
        console.warn("Could not inspect framed route", error);
      }
      if (currentView !== view || !routeFrame.contentWindow?.location.pathname.endsWith(`/${view}.html`)) return;
      if (view === "catalog-item") document.title = routeFrame.contentDocument?.title || title;
      document.body.classList.remove("route-loading");
      routeLoadingIndicator.hidden = true;
      if (view === "xbox") routeFrame.contentDocument?.getElementById("begin-button")?.focus({ preventScroll: true });
    };
    const frameUrl = new URL(`${view}.html${query}`, assetBase);
    if (view === "avatar" || view === "catalog") frameUrl.searchParams.set("_page", "face-publishing-removed");
    if (view === "studio") frameUrl.searchParams.set("_studio", "game-admin-bans-1");
    routeFrame.src = frameUrl.href;
    routeFrame.hidden = false;
    document.title = title;
  }
  document.querySelectorAll(".site-header .top-links a, .site-sidebar .sidebar-links a").forEach((link) => {
    const navView = view === "home" ? "index" : view.startsWith("catalog-") ? "catalog" : view === "create-game" || view === "studio" ? "develop" : view;
    const active = link.getAttribute("href") === `./${navView}.html`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.dispatchEvent(new CustomEvent("larpblox-view-change", { detail: view }));
}
loginRequiredClose.addEventListener("click", () => loginRequired.close());
loginRequired.addEventListener("click", (event) => {
  if (event.target === loginRequired) loginRequired.close();
});
window.__larpbloxHost = {
  navigate,
  coverGameFrame,
  user: null,
  get websim() {
    return window.websim;
  },
  get userPromise() {
    return accountPromise;
  },
  get music() {
    return window.larpbloxMusic;
  },
  get WebsimSocket() {
    return window.WebsimSocket;
  },
  showAccountModerationPage(status) {
    showAccountModerationPage(document, status);
    document.documentElement.style.visibility = "visible";
  }
};
baseplateCard.addEventListener("click", (event) => {
  event.preventDefault();
  navigate("preview");
});
function showBlogAnnouncement() {
  if (!blogAnnouncementStorageKey) return;
  try {
    if (localStorage.getItem(blogAnnouncementStorageKey) === "true") return;
  } catch (error) {
    console.warn("Could not check blog announcement dismissal", error);
  }
  blogAnnouncement.showModal();
}
function dismissBlogAnnouncement() {
  if (blogAnnouncementStorageKey) {
    try {
      localStorage.setItem(blogAnnouncementStorageKey, "true");
    } catch (error) {
      console.warn("Could not save blog announcement dismissal", error);
    }
  }
  if (blogAnnouncement.open) blogAnnouncement.close();
}
blogAnnouncement.addEventListener("cancel", (event) => {
  event.preventDefault();
  dismissBlogAnnouncement();
});
blogAnnouncementDismiss.addEventListener("click", dismissBlogAnnouncement);
blogAnnouncementRead.addEventListener("click", dismissBlogAnnouncement);
async function loadHomeFriends() {
  try {
    const registered = await fetch("/api/friends/me", { method: "POST" });
    if (!registered.ok) throw new Error("Could not register account");
    const { friends = [] } = await sharedJson("/api/friends", 15e3);
    homeFriendsTitle.textContent = `Friends (${friends.length})`;
    homeFriendsList.replaceChildren();
    const addFriend = document.createElement("a");
    addFriend.className = "home-add-friend";
    addFriend.href = "./friends.html";
    addFriend.setAttribute("aria-label", "Find friends");
    addFriend.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="13" r="8"/><path d="M4 43v-5c0-8 6-13 15-13 3 0 6 .7 8 2M36 27v17M27.5 35.5h17"/></svg>';
    addFriend.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate("friends");
    });
    homeFriendsList.append(addFriend);
    if (!friends.length) {
      const empty = document.createElement("span");
      empty.className = "home-friends-empty";
      empty.textContent = "No friends yet.";
      homeFriendsList.append(empty);
      return;
    }
    for (const friend of friends.slice(0, 12)) {
      const link = document.createElement("a");
      link.className = "home-friend";
      link.href = `./profile.html?user=${encodeURIComponent(friend.username)}`;
      const image = document.createElement("img");
      setProfileIcon(image, friend.username);
      image.alt = "";
      const portrait = document.createElement("span");
      portrait.className = "home-friend-portrait";
      portrait.dataset.friendId = friend.id;
      portrait.append(image);
      const activity = createActivityBadge(friend.activity);
      if (activity) portrait.append(activity);
      const name = document.createElement("span");
      name.textContent = friend.username;
      link.append(portrait, name);
      link.addEventListener("click", (event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate("profile", { query: link.search });
      });
      homeFriendsList.append(link);
    }
  } catch (error) {
    console.warn("Could not load home friends", error);
    homeFriendsList.textContent = "Friends could not be loaded.";
  }
}
async function refreshHomeFriendActivities() {
  if (document.hidden) return;
  try {
    const { friends = [] } = await sharedJson("/api/friends/activity", 45e3);
    const byId = new Map(friends.map((friend) => [friend.id, friend.activity]));
    for (const portrait of homeFriendsList.querySelectorAll(".home-friend-portrait[data-friend-id]")) {
      portrait.querySelector(".activity-badge")?.remove();
      const badge = createActivityBadge(byId.get(portrait.dataset.friendId));
      if (badge) portrait.append(badge);
    }
  } catch {
  }
}
setInterval(() => {
  if (signedIn && document.visibilityState === "visible") refreshHomeFriendActivities();
}, 6e4);
async function loadHomeFavorites(username) {
  try {
    let games;
    try {
      if (!username) throw new Error("Player name is unavailable.");
      const response = await fetch(`/api/profile?user=${encodeURIComponent(username)}`, { cache: "no-store" });
      const profile = await response.json();
      if (!response.ok || !Array.isArray(profile.favorites)) throw new Error(profile.error || "Could not load profile favorites.");
      games = profile.favorites;
    } catch (profileError) {
      const response = await fetch("/api/game-favorites", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok || !Array.isArray(result.games)) throw profileError;
      games = result.games;
    }
    homeFavoritesList.replaceChildren();
    if (!games.length) {
      const empty = document.createElement("span");
      empty.className = "home-favorites-empty";
      empty.textContent = "No favorite games yet.";
      homeFavoritesList.append(empty);
      updateHomeGameList(homeFavoritesList);
      return;
    }
    for (const game of games) {
      const card = document.createElement("a");
      card.className = "game-card";
      card.href = game.id === "baseplate" ? "./preview.html" : `./preview.html?place=${encodeURIComponent(game.id)}`;
      card.setAttribute("aria-label", `View ${game.name}`);
      card.title = `View ${game.name}`;
      const image = document.createElement("img");
      image.src = game.iconUrl || "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACAWGBwYFCAcGhwkIiAmMFA0MCwsMGJGSjpQdGZ6eHJmcG6AkLicgIiuim5woNqirr7EztDOfJri8uDI8LjKzsb/2wBDASIkJDAqMF40NF7GhHCExsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsb/wAARCABAAEADASIAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAJxAAAgACCgMAAwAAAAAAAAAAAAEDEQISExQhMUFScaFRU2GB4fD/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQMCBP/EABYRAQEBAAAAAAAAAAAAAAAAAAASEf/aAAwDAQACEQMRAD8A9SS1I14OiS1I6JvrzMSEjUhIqMpFa8GtA8SKzItFtYoshkEdKoqmbeF7ELxB9nRxTSVqiqZvMHf0y3iBv6YohapJEvEDf0LeDvQolZEkLaDvRLWD7EKSXzwAZtwAAAAAAAADFfSpTxo9gQDr6OGn9Af0hlyOM+BJ0dHMB8X5CxfAyWanyMFR/UwP/9k=";
      image.alt = "";
      const title = document.createElement("span");
      title.className = "game-title";
      title.textContent = game.name;
      const playing = document.createElement("span");
      playing.className = "game-playing";
      playing.dataset.playingGame = game.id;
      playing.textContent = "0 Playing";
      card.append(image, title, playing);
      if (window.__larpbloxHost) card.addEventListener("click", (event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.__larpbloxHost.navigate("preview", { query: game.id === "baseplate" ? "" : `?place=${encodeURIComponent(game.id)}` });
      });
      homeFavoritesList.append(card);
    }
    updateHomeGameList(homeFavoritesList);
    refreshPlayingCounts();
  } catch (error) {
    homeFavoritesList.textContent = "Favorites could not be loaded.";
    updateHomeGameList(homeFavoritesList);
    console.warn("Could not load home favorites", error);
  }
}
async function loadHomeFeed() {
  try {
    const response = await fetch("/api/feed", { cache: "no-store" });
    if (!response.ok) throw new Error("Feed is unavailable.");
    const { posts = [] } = await response.json();
    homeFeedList.replaceChildren();
    if (!posts.length) {
      const empty = document.createElement("p");
      empty.className = "home-feed-empty";
      empty.textContent = "No posts yet.";
      homeFeedList.append(empty);
      return;
    }
    for (const post of posts) {
      const article = document.createElement("article");
      article.className = "home-feed-post";
      const head = document.createElement("div");
      head.className = "home-feed-post-head";
      const link = document.createElement("a");
      link.href = "./profile.html?user=" + encodeURIComponent(post.username);
      const imageLink = link.cloneNode();
      const image = document.createElement("img");
      setProfileIcon(image, post.username);
      image.alt = "";
      imageLink.append(image);
      link.textContent = post.username;
      head.append(imageLink, link);
      const content = document.createElement("p");
      content.textContent = post.content;
      const time = document.createElement("time");
      time.className = "home-feed-post-date";
      time.dateTime = post.createdAt;
      const created = new Date(post.createdAt);
      time.textContent = Number.isNaN(created.valueOf()) ? "" : `${String(created.getDate()).padStart(2, "0")}/${String(created.getMonth() + 1).padStart(2, "0")}/${created.getFullYear()} at ${created.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit", hour12: true })}`;
      article.append(head, content, time);
      if (post.isOwn) {
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "home-feed-delete";
        remove.textContent = "Delete";
        remove.setAttribute("aria-label", "Delete your feed post");
        remove.addEventListener("click", async () => {
          remove.disabled = true;
          homeFeedStatus.textContent = "Deleting\u2026";
          try {
            const result = await fetch(`/api/feed/${encodeURIComponent(post.id)}`, { method: "DELETE" });
            const payload = await result.json().catch(() => ({}));
            if (!result.ok) throw new Error(payload.error || "Could not delete post.");
            homeFeedStatus.textContent = "Post deleted.";
            await loadHomeFeed();
          } catch (error) {
            homeFeedStatus.textContent = error.message;
            remove.disabled = false;
          }
        });
        article.append(remove);
      }
      homeFeedList.append(article);
    }
  } catch (error) {
    homeFeedList.textContent = error.message || "Feed is unavailable.";
  }
}
function resizeFeedInput() {
  homeFeedInput.style.height = "auto";
  homeFeedInput.style.height = `${Math.min(homeFeedInput.scrollHeight, 150)}px`;
}
homeFeedInput.addEventListener("input", resizeFeedInput);
resizeFeedInput();
homeFeedForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const content = homeFeedInput.value.trim();
  if (!content || homeFeedSubmit.disabled) return;
  homeFeedSubmit.disabled = true;
  homeFeedStatus.textContent = "Posting\u2026";
  try {
    const response = await fetch("/api/feed", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ content }) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not post.");
    homeFeedInput.value = "";
    resizeFeedInput();
    homeFeedStatus.textContent = "Shared.";
    await loadHomeFeed();
  } catch (error) {
    homeFeedStatus.textContent = error.message;
  } finally {
    homeFeedSubmit.disabled = !signedIn;
  }
});
async function loadRecentlyPlayedGames() {
  const gameList = document.getElementById("home-recent-list");
  for (const card of gameList.querySelectorAll("[data-published-game]")) card.remove();
  let recentIds;
  try {
    const stored = JSON.parse(localStorage.getItem("larpblox-recent-games") || "[]");
    recentIds = Array.isArray(stored) ? [...new Set(stored.filter((id) => typeof id === "string" && id !== "baseplate"))].slice(0, 12) : [];
  } catch {
    updateHomeGameList(document.getElementById("home-recent-list"));
    return;
  }
  if (!recentIds.length) {
    updateHomeGameList(document.getElementById("home-recent-list"));
    return;
  }
  try {
    const response = await fetch("/api/published-games");
    if (!response.ok) {
      updateHomeGameList(gameList);
      return;
    }
    const { games = [] } = await response.json();
    const gamesById = new Map(games.map((game) => [game.id, game]));
    for (const id of recentIds) {
      const game = gamesById.get(id);
      if (!game) continue;
      const card = document.createElement("a");
      card.className = "game-card";
      card.href = "./preview.html?place=" + encodeURIComponent(game.id);
      card.setAttribute("aria-label", "View " + game.name);
      card.title = "View " + game.name;
      card.dataset.publishedGame = game.id;
      card.dataset.name = game.name.toLowerCase();
      const image = document.createElement("img");
      image.src = game.iconUrl || game.thumbnailUrl;
      image.alt = "";
      const title = document.createElement("span");
      title.className = "game-title";
      title.textContent = game.name;
      const playing = document.createElement("span");
      playing.className = "game-playing";
      playing.dataset.playingGame = game.id;
      playing.textContent = "0 Playing";
      card.append(image, title, playing);
      gameList.append(card);
      card.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate("preview", { query: "?place=" + encodeURIComponent(game.id) });
      });
    }
    updateHomeGameList(gameList);
    refreshPlayingCounts();
  } catch (error) {
    console.warn("Could not load recently played games", error);
    updateHomeGameList(document.getElementById("home-recent-list"));
  }
}
function updateHomeGameList(list) {
  if (!list) return;
  const toggle = document.querySelector(`[data-home-games-toggle][data-list="${list.id}"]`);
  if (!toggle) return;
  const cards = [...list.querySelectorAll(".game-card")];
  const expanded = toggle.dataset.expanded === "true";
  list.classList.toggle("is-expanded", expanded);
  cards.forEach((card, index) => {
    card.hidden = !expanded && index >= HOME_GAME_PREVIEW_LIMIT;
  });
  toggle.hidden = cards.length <= HOME_GAME_PREVIEW_LIMIT;
  toggle.textContent = expanded ? "Show Less" : "See All";
  toggle.setAttribute("aria-expanded", String(expanded));
}
document.querySelectorAll("[data-home-games-toggle]").forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    toggle.dataset.expanded = String(toggle.dataset.expanded !== "true");
    updateHomeGameList(document.getElementById(toggle.dataset.list));
  });
});
loadRecentlyPlayedGames();
loadHomeFeed();
document.querySelectorAll('a[href="./index.html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate("home");
  });
});
for (const view of ["games", "groups", "forums", "catalog", "develop", "avatar", "robux", "promocodes", "profile", "friends", "blog", "settings", "credits-event"]) {
  document.querySelectorAll(`a[href="./${view}.html"]`).forEach((link) => {
    if (view === "credits-event") link.href = new URL("credits-event.html", assetBase).href;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(view);
    });
  });
}
function routeInfoFromPath(pathname) {
  const parts = pathname.replace(/\/$/, "").split("/").filter(Boolean);
  const routeIndex = parts.lastIndexOf("larpblox") + 1;
  const route = parts[routeIndex] || "";
  const tail = parts.at(-1) || "";
  const id = tail.match(/-(\d+)$/)?.[1] || "";
  const ownerId = Number(parts[routeIndex + 1]);
  if (route === "games" && /-baseplate$/i.test(tail)) return { view: "preview", query: "" };
  if (["games", "groups", "clothes"].includes(route) && id && Number.isSafeInteger(ownerId)) return { view: "route-resource", query: "", routeKind: route, routeId: id, ownerId };
  const known = { forums: "forums", catalog: "catalog", games: "games", groups: "groups", clothes: "catalog", clothing: "catalog", avatar: "avatar", profile: "profile", develop: "develop", robux: "robux", friends: "friends" };
  return { view: known[route] || "home", query: "" };
}
async function materializeRoute(route) {
  if (route.view !== "route-resource") return route;
  const params = new URLSearchParams({ kind: route.routeKind, owner: route.ownerId, id: route.routeId });
  const result = await fetch(`/api/larpblox/route?${params}`).then((response) => response.ok ? response.json() : null).catch(() => null);
  if (!result) return { view: route.routeKind === "games" ? "games" : route.routeKind === "groups" ? "groups" : "catalog", query: "" };
  return {
    view: route.routeKind === "games" ? "preview" : route.routeKind === "groups" ? "groups" : "catalog-item",
    query: route.routeKind === "games" ? `?place=${encodeURIComponent(result.resourceId)}` : route.routeKind === "groups" ? `?group=${encodeURIComponent(result.resourceId)}` : `?item=${encodeURIComponent(result.resourceId)}`
  };
}
window.addEventListener("popstate", async (event) => {
  const route = await materializeRoute(routeInfoFromPath(location.pathname));
  navigate(event.state?.larpbloxView || route.view, { record: false, query: event.state?.larpbloxQuery ?? route.query, gameTitle: event.state?.larpbloxTitle || "" });
});
var user = await accountPromise;
accountResolved = true;
signedIn = Boolean(user?.id && user.username && user.username !== "anonymous");
if (location.pathname.startsWith(canonicalRoot)) {
  const route = await materializeRoute(routeInfoFromPath(location.pathname));
  if (route.view !== "home") navigate(route.view, { record: false, query: route.query });
}
if (signedIn) {
  try {
    const identityResponse = await fetch("/api/larpblox/player-id", { cache: "no-store" });
    if (identityResponse.ok) playerNumericId = (await identityResponse.json()).id;
    window.__larpbloxHost.playerId = playerNumericId;
  } catch (error) {
    console.warn("Could not load LARPBLOX player ID", error);
  }
  loadHomeFriends();
  loadHomeFavorites(user.username);
  window.__larpbloxHost.user = user;
  homeFeedSubmit.disabled = false;
  homeFeedInput.disabled = false;
  homeUsername.textContent = user.username;
  sidebarUsername.textContent = user.username;
  avatarLink.href = "./profile.html";
  avatarLink.setAttribute("aria-label", `View @${user.username}'s profile`);
  const ownActivity = createActivityBadge("online");
  if (ownActivity) avatarLink.append(ownActivity);
  avatar.onload = () => {
    avatar.hidden = false;
    avatarFallback.hidden = true;
  };
  setProfileIcon(avatar, user.username, user.avatar_url || "");
  blogAnnouncementStorageKey = `larpblox-blog-announcement-dismissed:xbox-mode-account-fix-2026:${user.id || user.username}`;
  let blogAnnouncementDismissed = false;
  try {
    blogAnnouncementDismissed = localStorage.getItem(blogAnnouncementStorageKey) === "true";
  } catch (error) {
    console.warn("Could not check popup dismissal state", error);
  }
  if (!blogAnnouncementDismissed) {
    showBlogAnnouncement();
  }
} else {
  homeFriendsList.textContent = "Sign in to see friends.";
}
