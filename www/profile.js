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
  watchPlayingCounts
} from "./chunk-DUF2OOUL.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/profile.js
startWebPresence("online");
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var platform = host?.websim || window.websim;
var params = new URLSearchParams(location.search);
var requestedUser = params.get("user")?.trim() || "";
var tabs = [document.getElementById("tab-about"), document.getElementById("tab-creations")];
function selectTab(name) {
  for (const tab of tabs) {
    const active = tab.id === `tab-${name}`;
    tab.classList.toggle("selected", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}
for (const tab of tabs) {
  tab.addEventListener("click", () => selectTab(tab.id.slice(4)));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = tabs[1 - tabs.indexOf(tab)];
    selectTab(next.id.slice(4));
    next.focus();
  });
}
if (location.hash === "#creations") selectTab("creations");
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
var currentUserPromise = Promise.resolve(host?.user || platform?.getUser()).catch((error) => {
  console.warn("Could not load current player", error);
  return null;
});
var currentUser = await currentUserPromise;
currentUserPromise.then((user) => {
  if (user?.username && user.username !== "anonymous") document.getElementById("sidebar-username").textContent = user.username;
});
var username = requestedUser || (currentUser?.username !== "anonymous" ? currentUser?.username : "") || "";
if (!username || !/^[a-zA-Z0-9_]{1,60}$/.test(username)) {
  document.getElementById("profile-name").textContent = "Player unavailable";
  document.getElementById("profile-about").textContent = username ? "Invalid player name." : "Sign in to view your profile.";
  document.getElementById("profile-game-count").textContent = "\u2014";
  document.getElementById("profile-stat-games").textContent = "\u2014";
  document.getElementById("profile-friend-count").textContent = "\u2014";
  document.getElementById("profile-follower-count").textContent = "\u2014";
  document.getElementById("profile-following-count").textContent = "\u2014";
  document.getElementById("profile-games-empty").hidden = false;
} else {
  let showProfileGroup = function(index) {
    if (!profileGroups.length) return;
    activeGroupIndex = (index + profileGroups.length) % profileGroups.length;
    const group = profileGroups[activeGroupIndex];
    document.getElementById("group-view-name").textContent = group.name;
    document.getElementById("group-view-description").textContent = group.description || "Welcome to our group.";
    document.getElementById("group-view-count").textContent = group.memberCount + (group.memberCount === 1 ? " member" : " members");
    if (!groupDialog.open) groupDialog.showModal();
  }, renderProfileGroups = function(groups = []) {
    profileGroups = groups;
    const list = document.getElementById("profile-groups");
    list.replaceChildren();
    document.getElementById("profile-groups-empty").hidden = groups.length > 0;
    groups.forEach((group, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "profile-group-card";
      card.setAttribute("aria-label", group.name + ", " + group.memberCount + " members. Hold to preview groups.");
      const badge = group.iconUrl ? document.createElement("img") : document.createElement("span");
      badge.className = "profile-group-badge";
      if (group.iconUrl) {
        badge.src = group.iconUrl;
        badge.alt = group.name + " icon";
      } else badge.textContent = "G";
      const copy = document.createElement("span");
      copy.className = "profile-group-copy";
      const name = document.createElement("strong");
      name.textContent = group.name;
      const members = document.createElement("small");
      members.textContent = group.memberCount + (group.memberCount === 1 ? " member" : " members");
      copy.append(name, members);
      card.append(badge, copy);
      let holdTimer = 0;
      let didHold = false;
      card.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        didHold = false;
        holdTimer = window.setTimeout(() => {
          didHold = true;
          showProfileGroup(index);
          window.setTimeout(() => {
            didHold = false;
          }, 900);
        }, 550);
      });
      const cancelHold = () => window.clearTimeout(holdTimer);
      card.addEventListener("pointerup", cancelHold);
      card.addEventListener("pointerleave", cancelHold);
      card.addEventListener("pointercancel", cancelHold);
      card.addEventListener("click", (event) => {
        if (didHold) {
          event.preventDefault();
          event.stopPropagation();
          didHold = false;
          return;
        }
        if (host) host.navigate("groups", { query: "?group=" + encodeURIComponent(group.id) });
        else location.href = "./groups.html?group=" + encodeURIComponent(group.id);
      });
      list.append(card);
    });
  };
  document.title = username;
  if (host) window.parent.document.title = username;
  document.getElementById("profile-name").textContent = username;
  document.getElementById("profile-handle").textContent = `@${username}`;
  const portrait = document.getElementById("profile-avatar");
  portrait.onload = () => {
    portrait.hidden = false;
    document.getElementById("profile-avatar-fallback").hidden = true;
  };
  setProfileIcon(
    portrait,
    username,
    currentUser?.username?.toLowerCase() === username.toLowerCase() ? currentUser.avatar_url : ""
  );
  const profileMenu = document.getElementById("profile-menu");
  const statusButton = document.getElementById("profile-status");
  const ownProfile = currentUser?.username?.toLowerCase() === username.toLowerCase() && currentUser.username !== "anonymous";
  const profileActionStatus = document.getElementById("profile-friend-status");
  const updateStatus = async () => {
    const value = window.prompt("Update your status (280 characters max):", statusButton.textContent);
    if (value === null) return;
    try {
      const response = await fetch("/api/profile/action", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, action: "status", status: value.slice(0, 280) })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update status.");
      statusButton.textContent = value.trim();
      statusButton.hidden = !ownProfile && !value.trim();
    } catch (error) {
      profileActionStatus.textContent = error.message;
    }
  };
  document.getElementById("profile-update-status").hidden = !ownProfile;
  statusButton.disabled = !ownProfile;
  if (!ownProfile) {
    document.getElementById("profile-follow").addEventListener("click", () => changeProfileAction(profileData?.isFollowing ? "unfollow" : "follow"));
    document.getElementById("profile-block").addEventListener("click", () => changeProfileAction(profileData?.isBlocked ? "unblock" : "block"));
  } else {
    document.getElementById("profile-follow").hidden = true;
    document.getElementById("profile-block").hidden = true;
  }
  document.getElementById("profile-update-status").addEventListener("click", updateStatus);
  statusButton.addEventListener("click", updateStatus);
  document.addEventListener("click", (event) => {
    if (!profileMenu.contains(event.target)) profileMenu.open = false;
  });
  let profileData = null;
  let targetFriendId = "";
  let profileGroups = [];
  let activeGroupIndex = 0;
  const banDialog = document.getElementById("profile-ban-dialog");
  const banForm = document.getElementById("profile-ban-form");
  const banDuration = document.getElementById("profile-ban-duration");
  const banCustom = document.getElementById("profile-ban-custom");
  const banError = document.getElementById("profile-ban-error");
  async function loadModerationStatus() {
    try {
      const response = await fetch(`/api/moderation/status?user=${encodeURIComponent(username)}`, { cache: "no-store" });
      const result = response.ok ? await response.json() : null;
      const canModerate = Boolean(result?.isModerator && !ownProfile);
      document.getElementById("profile-ban").hidden = !canModerate || Boolean(result?.active);
      document.getElementById("profile-unban").hidden = !canModerate || !result?.active;
    } catch {
      document.getElementById("profile-ban").hidden = true;
      document.getElementById("profile-unban").hidden = true;
    }
  }
  banDuration.addEventListener("change", () => {
    banCustom.hidden = banDuration.value !== "custom";
  });
  document.getElementById("profile-ban").addEventListener("click", () => {
    banForm.reset();
    banDuration.value = "10080";
    banCustom.hidden = true;
    if (username.toLowerCase() === "wispynight32180087") {
      banDuration.value = "4320";
      document.getElementById("profile-ban-reason").value = "Explicit Message";
      document.getElementById("profile-ban-note").value = "On Oct 29, 2026 at 6:46 AM, you've said 'I jerk off to anime girl big breasts'. Please keep LARPBLOX safe for everyone. Doing this two more times will permanently ban you.";
    }
    banError.textContent = "";
    document.getElementById("profile-ban-title").textContent = `Ban @${username}`;
    banDialog.showModal();
  });
  document.getElementById("profile-ban-cancel").addEventListener("click", () => banDialog.close());
  banDialog.addEventListener("click", (event) => {
    if (event.target === banDialog) banDialog.close();
  });
  banForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const selected = banDuration.value;
    let permanent = selected === "permanent";
    let durationMinutes = Number(selected);
    if (selected === "custom") {
      const multiplier = { minutes: 1, hours: 60, days: 1440 }[document.getElementById("profile-ban-unit").value];
      durationMinutes = Number(document.getElementById("profile-ban-length").value) * multiplier;
    }
    const submit = document.getElementById("profile-ban-submit");
    submit.disabled = true;
    banError.textContent = "";
    try {
      const response = await fetch("/api/moderation/ban", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, reason: document.getElementById("profile-ban-reason").value.trim(), moderatorNote: document.getElementById("profile-ban-note").value.trim(), permanent, durationMinutes })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not ban this player.");
      banDialog.close();
      profileActionStatus.textContent = `@${username} has been banned.`;
      await loadModerationStatus();
    } catch (error) {
      banError.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  });
  document.getElementById("profile-unban").addEventListener("click", async () => {
    const button = document.getElementById("profile-unban");
    button.disabled = true;
    profileActionStatus.textContent = "";
    try {
      const response = await fetch("/api/moderation/unban", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not unban this player.");
      profileActionStatus.textContent = `@${username} has been unbanned.`;
      await loadModerationStatus();
    } catch (error) {
      profileActionStatus.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
  const groupDialog = document.getElementById("profile-group-view");
  document.querySelector(".group-view-previous").addEventListener("click", () => showProfileGroup(activeGroupIndex - 1));
  document.querySelector(".group-view-next").addEventListener("click", () => showProfileGroup(activeGroupIndex + 1));
  document.querySelector(".group-view-close").addEventListener("click", () => groupDialog.close());
  groupDialog.addEventListener("click", (event) => {
    if (event.target === groupDialog) groupDialog.close();
  });
  async function loadProfileData() {
    const response = await fetch(`/api/profile?user=${encodeURIComponent(username)}`, { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load profile.");
    profileData = data;
    if (data.profile?.id) targetFriendId = data.profile.id;
    const activitySlot = document.getElementById("profile-activity");
    activitySlot.replaceChildren();
    const activityBadge = createActivityBadge(data.activity);
    if (activityBadge) activitySlot.append(activityBadge);
    document.getElementById("profile-join-button").hidden = !(data.isFriend && data.activity === "playing");
    renderProfileGroups(data.groups || []);
    document.getElementById("profile-friend-count").textContent = data.friends ?? 0;
    document.getElementById("profile-follower-count").textContent = data.followers ?? 0;
    document.getElementById("profile-following-count").textContent = data.following ?? 0;
    document.getElementById("profile-stat-forum-posts").textContent = data.forumPosts ?? 0;
    statusButton.textContent = data.status || "";
    statusButton.hidden = !ownProfile && !data.status;
    const favoritesList = document.getElementById("profile-favorites");
    favoritesList.replaceChildren();
    const favoriteGames = data.favorites || [];
    document.getElementById("profile-favorites-empty").hidden = favoriteGames.length > 0;
    for (const game of favoriteGames) {
      const card = document.createElement("a");
      card.className = "profile-game";
      card.href = game.id === "baseplate" ? "./preview.html" : `./preview.html?place=${encodeURIComponent(game.id)}`;
      card.setAttribute("aria-label", `View ${game.name}`);
      const art = document.createElement("span");
      art.className = "profile-game-art";
      const image = document.createElement("img");
      image.src = game.iconUrl || "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACAWGBwYFCAcGhwkIiAmMFA0MCwsMGJGSjpQdGZ6eHJmcG6AkLicgIiuim5woNqirr7EztDOfJri8uDI8LjKzsb/2wBDASIkJDAqMF40NF7GhHCExsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsb/wAARCABAAEADASIAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAECAwQF/8QAJxAAAgACCgMAAwAAAAAAAAAAAAEDEQISExQhMUFScaFRU2GB4fD/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQMCBP/EABYRAQEBAAAAAAAAAAAAAAAAAAASEf/aAAwDAQACEQMRAD8A9SS1I14OiS1I6JvrzMSEjUhIqMpFa8GtA8SKzItFtYoshkEdKoqmbeF7ELxB9nRxTSVqiqZvMHf0y3iBv6YohapJEvEDf0LeDvQolZEkLaDvRLWD7EKSXzwAZtwAAAAAAAADFfSpTxo9gQDr6OGn9Af0hlyOM+BJ0dHMB8X5CxfAyWanyMFR/UwP/9k=";
      image.alt = "";
      art.append(image);
      const title = document.createElement("span");
      title.className = "profile-game-name";
      title.textContent = game.name;
      const playing = document.createElement("span");
      playing.className = "profile-game-playing";
      playing.dataset.playingGame = game.id;
      playing.textContent = "0 Playing";
      card.append(art, title, playing);
      if (host) card.addEventListener("click", (event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        host.navigate("preview", { query: game.id === "baseplate" ? "" : `?place=${encodeURIComponent(game.id)}` });
      });
      favoritesList.append(card);
    }
    if (favoriteGames.length) watchPlayingCounts(favoritesList);
    profileMenu.hidden = false;
    await loadModerationStatus();
    if (!ownProfile) {
      document.getElementById("profile-follow").textContent = data.isFollowing ? "Unfollow" : "Follow";
      document.getElementById("profile-block").textContent = data.isBlocked ? "Unblock" : "Block";
    }
  }
  async function changeProfileAction(action) {
    const button = action === "follow" || action === "unfollow" ? document.getElementById("profile-follow") : document.getElementById("profile-block");
    button.disabled = true;
    profileActionStatus.textContent = "";
    try {
      const response = await fetch("/api/profile/action", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, action })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update profile.");
      await loadProfileData();
    } catch (error) {
      profileActionStatus.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }
  try {
    if (currentUser?.id && currentUser.username !== "anonymous") await fetch("/api/friends/me", { method: "POST" });
    await loadProfileData();
  } catch (error) {
    profileActionStatus.textContent = error.message;
  }
  const friendButton = document.getElementById("profile-friend-button");
  const joinButton = document.getElementById("profile-join-button");
  const friendStatus = document.getElementById("profile-friend-status");
  joinButton.addEventListener("click", async () => {
    joinButton.disabled = true;
    friendStatus.textContent = "";
    try {
      const response = await fetch("/api/friends/join", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ friendId: targetFriendId })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not join this friend.");
      const query = `?place=${encodeURIComponent(result.gameId)}&server=${encodeURIComponent(result.serverId)}&friendJoin=1`;
      if (host) host.navigate("game", { query, gameTitle: result.gameName });
      else location.href = `./game.html${query}`;
    } catch (error) {
      friendStatus.textContent = error.message;
    } finally {
      joinButton.disabled = false;
    }
  });
  if (currentUser?.id && currentUser.username !== "anonymous" && currentUser.username.toLowerCase() !== username.toLowerCase()) {
    const buttonStates = {
      none: ["Add Friend", "request"],
      sent: ["Cancel Request", "cancel"],
      received: ["Accept Request", "accept"],
      friends: ["Unfriend", "unfriend"]
    };
    let action = null;
    async function showFriendStatus() {
      const response = await fetch(`/api/friends/status?user=${encodeURIComponent(username)}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load friendship.");
      const result = await response.json();
      if (!result.target) {
        targetFriendId = "";
        friendStatus.textContent = "This player has not visited LARPBLOX yet.";
        friendButton.hidden = true;
        joinButton.hidden = true;
        return;
      }
      targetFriendId = result.target.id;
      joinButton.hidden = !(result.status === "friends" && profileData?.activity === "playing");
      const state = buttonStates[result.status];
      friendButton.hidden = !state;
      if (state) [friendButton.textContent, action] = state;
    }
    friendButton.addEventListener("click", async () => {
      if (!action) return;
      friendButton.disabled = true;
      friendStatus.textContent = "";
      try {
        const response = await fetch("/api/friends/action", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ username, action })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not update friendship.");
        await showFriendStatus();
      } catch (error) {
        friendStatus.textContent = error.message;
      } finally {
        friendButton.disabled = false;
      }
    });
    (async () => {
      try {
        await fetch("/api/friends/me", { method: "POST" });
        await showFriendStatus();
      } catch (error) {
        friendStatus.textContent = error.message;
      }
    })();
  }
  try {
    const response = await fetch(`/api/published-games?username=${encodeURIComponent(username)}`);
    if (!response.ok) throw new Error("Could not load games");
    const { games = [] } = await response.json();
    const gameList = document.getElementById("profile-games");
    document.getElementById("profile-game-count").textContent = games.length;
    document.getElementById("profile-stat-games").textContent = games.length;
    document.getElementById("profile-games-empty").hidden = games.length > 0;
    for (const game of games) {
      const card = document.createElement("a");
      card.className = "profile-game";
      card.href = `./preview.html?place=${encodeURIComponent(game.id)}`;
      card.setAttribute("aria-label", `View ${game.name}`);
      const art = document.createElement("span");
      art.className = "profile-game-art";
      const image = document.createElement("img");
      image.src = game.iconUrl || game.thumbnailUrl;
      image.alt = "";
      const date = document.createElement("small");
      const created = new Date(game.createdAt);
      date.textContent = Number.isNaN(created.valueOf()) ? "" : created.toLocaleDateString(void 0, { month: "short", year: "numeric" });
      art.append(image, date);
      const title = document.createElement("span");
      title.className = "profile-game-name";
      title.textContent = game.name;
      const playing = document.createElement("span");
      playing.className = "profile-game-playing";
      playing.dataset.playingGame = game.id;
      playing.textContent = "0 Playing";
      card.append(art, title, playing);
      gameList.append(card);
      if (host) card.addEventListener("click", (event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        host.navigate("preview", { query: card.search });
      });
    }
    if (games.length) watchPlayingCounts(gameList);
  } catch (error) {
    document.getElementById("profile-game-count").textContent = "\u2014";
    document.getElementById("profile-stat-games").textContent = "\u2014";
    document.getElementById("profile-games-empty").textContent = "Games could not be loaded.";
    document.getElementById("profile-games-empty").hidden = false;
    console.warn("Could not load profile games", error);
  }
}
