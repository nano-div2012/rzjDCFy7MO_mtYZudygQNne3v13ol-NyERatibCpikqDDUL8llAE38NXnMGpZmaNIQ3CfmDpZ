import {
  clearProfileIconCache,
  setProfileIcon
} from "./chunk-G2E2KC3K.js";
import "./chunk-ELAC3O5B.js";
import "./chunk-HPZGZVXU.js";
import "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/settings.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var platform = host?.websim || window.websim;
var music = host?.music || window.larpbloxMusic;
if (host) {
  document.querySelectorAll('a[href^="./"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const view = link.pathname.split("/").pop().replace(".html", "");
      host.navigate(view === "index" ? "home" : view, { query: link.search });
    });
  });
}
var tabs = document.querySelectorAll(".settings-tabs button:not(:disabled)");
function showTab(id) {
  for (const tab of tabs) {
    const active = tab.dataset.tab === id;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(`settings-${tab.dataset.tab}`).hidden = !active;
  }
}
tabs.forEach((tab) => tab.addEventListener("click", () => showTab(tab.dataset.tab)));
var xboxButton = document.getElementById("settings-xbox-launcher");
var xboxDialog = document.getElementById("settings-xbox-confirm");
var xboxAudio = new Audio("./01. Button Press.mp3");
function pressXboxButton() {
  xboxAudio.currentTime = 0;
  xboxAudio.play().catch(() => {
  });
}
xboxButton.addEventListener("click", () => {
  pressXboxButton();
  xboxDialog.showModal();
});
document.getElementById("settings-xbox-no").addEventListener("click", () => {
  pressXboxButton();
  xboxDialog.close();
});
document.getElementById("settings-xbox-yes").addEventListener("click", () => {
  pressXboxButton();
  xboxDialog.close();
  setTimeout(() => {
    if (host) host.navigate("xbox");
    else location.href = "./xbox.html";
  }, 120);
});
xboxDialog.addEventListener("click", (event) => {
  if (event.target === xboxDialog) xboxDialog.close();
});
var songSelect = document.getElementById("music-select");
var muteButton = document.getElementById("music-mute");
var musicTrackList = document.getElementById("music-track-list");
var musicListStatus = document.getElementById("music-list-status");
var musicUploadForm = document.getElementById("music-upload-form");
var musicUploadName = document.getElementById("music-upload-name");
var musicUploadFile = document.getElementById("music-upload-file");
var musicUploadButton = document.getElementById("music-upload-button");
var musicUploadStatus = document.getElementById("music-upload-status");
function syncMusic() {
  if (!music) return;
  const tracks = music.tracks || [];
  songSelect.replaceChildren(...tracks.map((track) => {
    const option = document.createElement("option");
    option.value = track.id;
    option.textContent = track.name;
    return option;
  }));
  songSelect.disabled = !tracks.length;
  songSelect.value = music.state.track;
  muteButton.textContent = music.state.muted ? "Unmute Music" : "Mute Music";
  muteButton.setAttribute("aria-pressed", String(music.state.muted));
  const allTracks = music.allTracks || tracks;
  musicTrackList.replaceChildren(...allTracks.map((track) => {
    const row = document.createElement("div");
    row.className = `music-track-row${track.excluded ? " is-excluded" : ""}`;
    const name = document.createElement("span");
    name.textContent = track.name;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = track.excluded ? "Unexclude" : "Exclude";
    button.setAttribute("aria-label", `${track.excluded ? "Unexclude" : "Exclude"} ${track.name}`);
    button.addEventListener("click", async () => {
      button.disabled = true;
      musicListStatus.textContent = "";
      try {
        await music.setExcluded(track.id, !track.excluded);
      } catch (error) {
        musicListStatus.textContent = error.message || "Could not update this music.";
      } finally {
        button.disabled = false;
      }
    });
    row.append(name, button);
    return row;
  }));
}
songSelect.addEventListener("change", () => music?.changeTrack(songSelect.value));
muteButton.addEventListener("click", () => music?.setMuted(!music.state.muted));
(host ? window.parent : window).addEventListener("larpblox-music-change", syncMusic);
syncMusic();
musicUploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const file = musicUploadFile.files?.[0];
  const extension = file?.name.split(".").pop().toLowerCase();
  const types = { mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg" };
  if (!file || !types[extension] || file.size > 10 * 1024 * 1024) {
    musicUploadStatus.textContent = "Choose an MP3, WAV, or OGG file under 10 MB.";
    return;
  }
  musicUploadButton.disabled = true;
  musicUploadStatus.textContent = "Adding music\u2026";
  try {
    const uploadResponse = await fetch("/api/sound-assets", {
      method: "POST",
      headers: { "content-type": types[extension] },
      body: file
    });
    const upload = await uploadResponse.json();
    if (!uploadResponse.ok || !upload.assetId) throw new Error(upload.error || "Could not upload this audio file.");
    const trackResponse = await fetch("/api/music-tracks", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ assetId: upload.assetId, name: musicUploadName.value.trim() })
    });
    const result = await trackResponse.json();
    if (!trackResponse.ok || !result.track) throw new Error(result.error || "Could not add this music.");
    music?.addTrack(result.track);
    music?.changeTrack(result.track.id);
    musicUploadForm.reset();
    musicUploadStatus.textContent = "Music added to your list.";
  } catch (error) {
    musicUploadStatus.textContent = error.message || "Could not add this music.";
  } finally {
    musicUploadButton.disabled = false;
  }
});
var dateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
var shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
var formatDate = (iso, formatter) => iso && !Number.isNaN(Date.parse(iso)) ? formatter.format(new Date(iso)) : "\u2014";
var username = document.getElementById("settings-username");
var profileLink = document.getElementById("settings-profile-link");
var avatar = document.getElementById("settings-avatar");
var started = document.getElementById("settings-started");
var billingRows = document.getElementById("billing-rows");
try {
  const user = host?.user || await platform?.getUser();
  if (user?.username && user.username !== "anonymous") {
    username.textContent = `@${user.username}`;
    document.getElementById("sidebar-username").textContent = user.username;
    setProfileIcon(avatar, user.username, user.avatar_url || "");
    avatar.hidden = false;
  }
  const response = await fetch("/api/settings", { cache: "no-store" });
  if (!response.ok) throw new Error("Could not load settings");
  const data = await response.json();
  const logTools = document.getElementById("message-log-tools");
  if (data.canReviewLogs) {
    logTools.hidden = false;
    const logForm = document.getElementById("message-log-form");
    const logUsername = document.getElementById("message-log-username");
    const logSource = document.getElementById("message-log-source");
    if (data.moderationRole === "moderator") logSource.querySelector('option[value="feed"]').remove();
    const logSearch = document.getElementById("message-log-search");
    const logStatus = document.getElementById("message-log-status");
    const logResults = document.getElementById("message-log-results");
    const logPrevious = document.getElementById("message-log-previous");
    const logNext = document.getElementById("message-log-next");
    const logPage = document.getElementById("message-log-page");
    let cursors = [null];
    let pageIndex = 0;
    async function loadLogPage(index) {
      pageIndex = index;
      logSearch.disabled = true;
      logPrevious.disabled = true;
      logNext.disabled = true;
      logStatus.textContent = "Loading\u2026";
      logResults.replaceChildren();
      try {
        const params = new URLSearchParams({ username: logUsername.value.trim(), source: logSource.value });
        const cursor = cursors[index];
        if (cursor) {
          params.set("beforeAt", cursor.beforeAt);
          params.set("beforeId", cursor.beforeId);
        }
        const result = await fetch(`/api/settings/message-logs?${params}`, { cache: "no-store" });
        const body = await result.json();
        if (!result.ok) throw new Error(body.error || "Could not load message logs.");
        if (!body.items.length) {
          logStatus.textContent = index === 0 ? "No logs found for that username." : "No more logs.";
        } else {
          logStatus.textContent = "";
          for (const item of body.items) {
            const row = document.createElement("article");
            row.className = "message-log-row";
            const meta = document.createElement("time");
            meta.textContent = item.createdAt && !Number.isNaN(Date.parse(item.createdAt)) ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.createdAt)) : "";
            const text = document.createElement("p");
            text.textContent = item.content;
            row.append(meta, text);
            logResults.append(row);
          }
        }
        if (body.hasMore && body.nextCursor) cursors[index + 1] = body.nextCursor;
        else cursors.length = Math.min(cursors.length, index + 1);
        logPrevious.disabled = index === 0;
        logNext.disabled = !body.hasMore;
        logPage.textContent = `Page ${index + 1}`;
      } catch (error) {
        logStatus.textContent = error.message || "Could not load message logs.";
      } finally {
        logSearch.disabled = false;
      }
    }
    logForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!/^[a-zA-Z0-9_]{1,60}$/.test(logUsername.value.trim())) {
        logStatus.textContent = "Enter a valid username.";
        return;
      }
      cursors = [null];
      loadLogPage(0);
    });
    logPrevious.addEventListener("click", () => {
      if (pageIndex > 0) loadLogPage(pageIndex - 1);
    });
    logNext.addEventListener("click", () => {
      if (cursors[pageIndex + 1]) loadLogPage(pageIndex + 1);
    });
  }
  const badWordTools = document.getElementById("bad-word-tools");
  if (data.canReviewLogs) {
    badWordTools.hidden = false;
    const list = document.getElementById("bad-word-list");
    const status = document.getElementById("bad-word-status");
    try {
      const response2 = await fetch("/api/moderation/bad-word-logs", { cache: "no-store" });
      const body = await response2.json();
      if (!response2.ok) throw new Error(body.error || "Could not load flagged messages.");
      status.textContent = body.items.length ? "" : "No flagged messages yet.";
      for (const item of body.items) {
        const row = document.createElement("article");
        row.className = "moderation-row";
        const details = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = `@${item.username} \xB7 ${item.source}`;
        const message = document.createElement("p");
        message.textContent = item.message;
        const review = document.createElement("small");
        review.textContent = `AI review: ${item.aiReview || "flagged"}`;
        const time = document.createElement("time");
        time.textContent = item.createdAt && !Number.isNaN(Date.parse(item.createdAt)) ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.createdAt)) : "";
        details.append(title, message, review);
        row.append(details, time);
        list.append(row);
      }
    } catch (error) {
      status.textContent = error.message || "Could not load flagged messages.";
    }
  }
  if (data.isProjectOwner) {
    const roleTools = document.getElementById("staff-role-tools");
    roleTools.hidden = false;
    const roleList = document.getElementById("staff-role-list");
    const roleStatus = document.getElementById("staff-role-status");
    async function loadRoles() {
      roleList.replaceChildren();
      const response2 = await fetch("/api/moderation/roles", { cache: "no-store" });
      const body = await response2.json();
      if (!response2.ok) throw new Error(body.error || "Could not load staff roles.");
      if (!body.roles.length) {
        roleStatus.textContent = "No moderators or admins yet.";
        return;
      }
      roleStatus.textContent = "";
      for (const role of body.roles) {
        const row = document.createElement("article");
        row.className = "moderation-row";
        const name = document.createElement("strong");
        name.textContent = `@${role.username} \xB7 ${role.role}`;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", async () => {
          remove.disabled = true;
          try {
            const result = await fetch(`/api/moderation/roles?username=${encodeURIComponent(role.username)}`, { method: "DELETE" });
            const saved = await result.json();
            if (!result.ok) throw new Error(saved.error || "Could not remove role.");
            await loadRoles();
          } catch (error) {
            roleStatus.textContent = error.message;
            remove.disabled = false;
          }
        });
        row.append(name, remove);
        roleList.append(row);
      }
    }
    document.getElementById("staff-role-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = event.currentTarget.querySelector("button");
      button.disabled = true;
      roleStatus.textContent = "Saving\u2026";
      try {
        const response2 = await fetch("/api/moderation/roles", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ username: document.getElementById("staff-role-username").value.trim(), role: document.getElementById("staff-role-choice").value }) });
        const body = await response2.json();
        if (!response2.ok) throw new Error(body.error || "Could not assign role.");
        document.getElementById("staff-role-username").value = "";
        roleStatus.textContent = `@${body.username} is now ${body.role}.`;
        await loadRoles();
      } catch (error) {
        roleStatus.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    });
    try {
      await loadRoles();
    } catch (error) {
      roleStatus.textContent = error.message;
    }
    const actionTools = document.getElementById("admin-action-tools");
    actionTools.hidden = false;
    const actionStatus = document.getElementById("admin-action-status");
    try {
      const response2 = await fetch("/api/moderation/action-logs", { cache: "no-store" });
      const body = await response2.json();
      if (!response2.ok) throw new Error(body.error || "Could not load action logs.");
      const list = document.getElementById("admin-action-list");
      actionStatus.textContent = body.items.length ? "" : "No admin actions yet.";
      for (const item of body.items) {
        const row = document.createElement("article");
        row.className = "moderation-row";
        const details = document.createElement("div");
        const text = document.createElement("strong");
        text.textContent = `@${item.actor} ${item.action} @${item.target}${item.role ? ` (${item.role})` : ""}`;
        const time = document.createElement("time");
        time.textContent = item.createdAt && !Number.isNaN(Date.parse(item.createdAt)) ? new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.createdAt)) : "";
        details.append(text);
        if (item.action === "ban player" && item.reason) {
          const reason = document.createElement("p");
          reason.textContent = `Reason: ${item.reason}`;
          details.append(reason);
        }
        row.append(details, time);
        list.append(row);
      }
    } catch (error) {
      actionStatus.textContent = error.message || "Could not load action logs.";
    }
  }
  const chatColorInput = document.getElementById("chat-name-color");
  const chatColorSave = document.getElementById("save-chat-color");
  const chatColorStatus = document.getElementById("chat-color-status");
  chatColorInput.value = /^#[0-9a-f]{6}$/i.test(data.chatColor || "") ? data.chatColor : "#01a2ff";
  const iconStatus = document.getElementById("profile-icon-status");
  const iconSave = document.getElementById("save-profile-icon");
  const iconChoices = [...document.querySelectorAll('input[name="profile-icon-choice"]')];
  iconSave.disabled = !data.signedIn;
  try {
    const response2 = await fetch("/api/settings/profile-icon", { cache: "no-store" });
    if (response2.ok) {
      const preference = (await response2.json()).preference;
      const choice = iconChoices.find((input) => input.value === preference);
      if (choice) choice.checked = true;
    }
  } catch {
  }
  iconSave.addEventListener("click", async () => {
    const preference = iconChoices.find((input) => input.checked)?.value || "websim";
    iconSave.disabled = true;
    iconStatus.textContent = "Saving\u2026";
    try {
      const response2 = await fetch("/api/settings/profile-icon", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ preference })
      });
      const result = await response2.json();
      if (!response2.ok) throw new Error(result.error || "Could not save profile icon.");
      clearProfileIconCache();
      iconStatus.textContent = "Saved.";
    } catch (error) {
      iconStatus.textContent = error.message;
    } finally {
      iconSave.disabled = !data.signedIn;
    }
  });
  chatColorSave.disabled = !data.signedIn;
  chatColorSave.addEventListener("click", async () => {
    chatColorSave.disabled = true;
    chatColorStatus.textContent = "Saving\u2026";
    try {
      const result = await fetch("/api/settings/chat-color", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ color: chatColorInput.value }) });
      const saved = await result.json();
      if (!result.ok) throw new Error(saved.error || "Could not save color.");
      chatColorInput.value = saved.color;
      chatColorStatus.textContent = "Saved.";
    } catch (error) {
      chatColorStatus.textContent = error.message;
    } finally {
      chatColorSave.disabled = false;
    }
  });
  if (data.signedIn) {
    username.textContent = `@${data.username}`;
    profileLink.href = `https://websim.com/@${encodeURIComponent(data.username)}`;
    profileLink.target = "_blank";
    profileLink.rel = "noopener";
    if (!avatar.src) setProfileIcon(avatar, data.username);
    avatar.hidden = false;
    started.textContent = formatDate(data.startedAt, dateFormat);
    document.getElementById("billing-total").textContent = `${data.totalSpent.toLocaleString()} R$`;
    document.getElementById("billing-today").textContent = `${data.spentToday.toLocaleString()} R$`;
    document.getElementById("billing-estimate").hidden = !data.spendingEstimated;
    if (data.purchases.length) {
      billingRows.replaceChildren();
      billingRows.classList.remove("billing-empty");
      for (const purchase of data.purchases) {
        const row = document.createElement("div");
        row.className = "billing-row";
        for (const value of [purchase.content, purchase.name, `${purchase.estimated ? "\u2248" : ""}${purchase.robux.toLocaleString()} R$`, formatDate(purchase.bought_at, shortDate)]) {
          const cell = document.createElement("span");
          cell.textContent = value;
          row.append(cell);
        }
        billingRows.append(row);
      }
    } else billingRows.textContent = "No purchases yet.";
  } else {
    username.textContent = "Guest";
    started.textContent = "Sign in to track your start date";
    billingRows.textContent = "Sign in with Websim to see your purchases.";
  }
} catch (error) {
  console.warn("Could not load account settings", error);
  started.textContent = "Unavailable";
  billingRows.textContent = "Purchase history is unavailable right now.";
}
