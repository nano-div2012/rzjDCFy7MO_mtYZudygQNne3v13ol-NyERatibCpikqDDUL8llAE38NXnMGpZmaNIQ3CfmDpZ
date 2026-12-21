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
import "./chunk-BBEVJAKD.js";
import {
  invalidateSharedStatus,
  sharedJson
} from "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/friends.js
startWebPresence("online");
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var platform = host?.websim || window.websim;
var tabs = [...document.querySelectorAll(".friends-tabs button")];
var grid = document.getElementById("friends-grid");
var empty = document.getElementById("friends-empty");
var title = document.getElementById("friends-list-title");
var pager = document.getElementById("friends-pagination");
var sentSection = document.getElementById("sent-requests");
var statusMessage = document.getElementById("friends-status");
var pageSize = 12;
var activeTab = new URLSearchParams(location.search).get("tab") === "requests" ? "requests" : "friends";
var page = 0;
var lists = { friends: [], requests: [], sent: [] };
function profileLink(username) {
  return `./profile.html?user=${encodeURIComponent(username)}`;
}
function openProfile(event, username) {
  if (!host || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  host.navigate("profile", { query: `?user=${encodeURIComponent(username)}` });
}
async function joinFriend(person, button) {
  button.disabled = true;
  statusMessage.textContent = "";
  try {
    const response = await fetch("/api/friends/join", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ friendId: person.id })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not join this friend.");
    const query = `?place=${encodeURIComponent(result.gameId)}&server=${encodeURIComponent(result.serverId)}&friendJoin=1`;
    if (host) host.navigate("game", { query, gameTitle: result.gameName });
    else location.href = `./game.html${query}`;
  } catch (error) {
    statusMessage.textContent = error.message;
    button.disabled = false;
  }
}
async function runAction(person, action, button) {
  button.disabled = true;
  statusMessage.textContent = "";
  try {
    const response = await fetch("/api/friends/action", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: person.username, id: person.id, action })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not update friendship.");
    invalidateSharedStatus("/api/friends");
    await refresh();
  } catch (error) {
    statusMessage.textContent = error.message;
    button.disabled = false;
  }
}
function makeCard(person, kind) {
  const card = document.createElement("article");
  card.className = "friend-card";
  const link = document.createElement("a");
  link.className = "friend-card-link";
  link.href = profileLink(person.username);
  link.addEventListener("click", (event) => openProfile(event, person.username));
  const avatar = document.createElement("img");
  setProfileIcon(avatar, person.username);
  avatar.alt = "";
  const portrait = document.createElement("span");
  portrait.className = "friend-card-portrait";
  portrait.append(avatar);
  const badge = createActivityBadge(person.activity);
  if (badge) portrait.append(badge);
  const name = document.createElement("span");
  name.className = "friend-card-name";
  name.textContent = person.username;
  link.append(portrait, name);
  const menu = document.createElement("details");
  menu.className = "friend-card-menu";
  const toggle = document.createElement("summary");
  toggle.textContent = "\u2022\u2022\u2022";
  toggle.setAttribute("aria-label", `Actions for ${person.username}`);
  const options = document.createElement("div");
  options.className = "friend-card-options";
  const actions = kind === "requests" ? [["Ignore", "ignore"], ["Accept", "accept"]] : kind === "sent" ? [["Cancel Request", "cancel"]] : [["Unfriend", "unfriend"]];
  for (const [label, action] of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => runAction(person, action, button));
    options.append(button);
  }
  menu.append(toggle, options);
  card.append(link, menu);
  if (kind === "friends" && person.activity === "playing") {
    const join = document.createElement("button");
    join.type = "button";
    join.className = "friend-join-button";
    join.textContent = "Join";
    join.addEventListener("click", () => joinFriend(person, join));
    card.append(join);
  }
  return card;
}
function render() {
  tabs.forEach((button) => button.setAttribute("aria-selected", String(button.dataset.tab === activeTab)));
  statusMessage.textContent = "";
  grid.replaceChildren();
  sentSection.hidden = true;
  const unavailable = activeTab === "following" || activeTab === "followers";
  const items = unavailable ? [] : lists[activeTab];
  const heading = activeTab === "requests" ? "Friend Requests" : activeTab[0].toUpperCase() + activeTab.slice(1);
  title.textContent = `${heading} (${items.length})`;
  empty.hidden = items.length > 0;
  if (!items.length) empty.textContent = unavailable ? "Didn't add that system yet!" : "No Results Found";
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  page = Math.min(page, totalPages - 1);
  for (const person of items.slice(page * pageSize, (page + 1) * pageSize)) grid.append(makeCard(person, activeTab));
  pager.hidden = items.length === 0;
  if (!pager.hidden) {
    document.getElementById("friends-page-label").textContent = `${page + 1} of ${totalPages}`;
    for (const id of ["friends-first", "friends-prev"]) document.getElementById(id).disabled = page === 0;
    for (const id of ["friends-next", "friends-last"]) document.getElementById(id).disabled = page === totalPages - 1;
  }
  if (activeTab === "requests" && lists.sent.length) {
    sentSection.hidden = false;
    document.getElementById("sent-requests-title").textContent = `Sent Requests (${lists.sent.length})`;
    document.getElementById("sent-grid").replaceChildren(...lists.sent.map((person) => makeCard(person, "sent")));
  }
}
async function refresh() {
  lists = await sharedJson("/api/friends", 15e3);
  render();
}
async function refreshActivity() {
  if (document.hidden || !lists.friends.length) return;
  try {
    const { friends = [] } = await sharedJson("/api/friends/activity", 45e3);
    const byId = new Map(friends.map((person) => [person.id, person]));
    lists.friends = lists.friends.map((person) => ({ ...person, ...byId.get(person.id) || {} }));
    if (activeTab === "friends") render();
  } catch {
  }
}
tabs.forEach((button) => button.addEventListener("click", () => {
  activeTab = button.dataset.tab;
  page = 0;
  render();
}));
document.getElementById("friends-first").addEventListener("click", () => {
  page = 0;
  render();
});
document.getElementById("friends-prev").addEventListener("click", () => {
  page--;
  render();
});
document.getElementById("friends-next").addEventListener("click", () => {
  page++;
  render();
});
document.getElementById("friends-last").addEventListener("click", () => {
  page = Math.max(0, Math.ceil(lists[activeTab].length / pageSize) - 1);
  render();
});
document.addEventListener("click", (event) => {
  for (const menu of document.querySelectorAll(".friend-card-menu[open]")) if (!menu.contains(event.target)) menu.open = false;
});
var activityTimer = setInterval(refreshActivity, 6e4);
window.addEventListener("pagehide", () => clearInterval(activityTimer), { once: true });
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
var user = await Promise.resolve(host?.userPromise || platform?.getUser()).catch(() => null);
if (!user?.id || user.username === "anonymous") {
  empty.hidden = false;
  empty.textContent = "Sign in to use Friends.";
} else try {
  document.getElementById("sidebar-username").textContent = user.username;
  const registered = await fetch("/api/friends/me", { method: "POST" });
  if (!registered.ok) throw new Error("Could not load your account.");
  await refresh();
} catch (error) {
  empty.hidden = false;
  empty.textContent = error.message;
  console.warn("Could not initialize friends", error);
}
