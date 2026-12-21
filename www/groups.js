import {
  setProfileIcon
} from "./chunk-G2E2KC3K.js";
import "./chunk-ELAC3O5B.js";
import "./chunk-HPZGZVXU.js";
import "./chunk-BBEVJAKD.js";
import {
  resourceRoute
} from "./chunk-XKZMX5HX.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/groups.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var permissions = [
  ["timeout", "Time out users"],
  ["kick", "Kick users"],
  ["ban", "Ban users"],
  ["changeRoles", "Change users roles"],
  ["makeRoles", "Make roles"],
  ["editRoles", "Edit roles"],
  ["shout", "Group shout"],
  ["customize", "Customize group"]
];
var byId = (id) => document.getElementById(id);
var indexView = byId("groups-index");
var detailView = byId("group-detail");
var list = byId("groups-list");
var createForm = byId("create-group-form");
var searchInput = byId("groups-search-input");
var groupIdFromUrl = new URLSearchParams(location.search).get("group");
var groups = [];
var current = null;
var currentGroupId = null;
var currentUser = null;
async function api(path, options = {}) {
  const response = await fetch(path, { cache: "no-store", ...options, headers: { ...options.body ? { "content-type": "application/json" } : {}, ...options.headers || {} } });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || `Request failed (HTTP ${response.status}).`);
  return result;
}
function escapeDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "" : date.toLocaleDateString();
}
function groupHref(id) {
  return "./groups.html?group=" + encodeURIComponent(id);
}
function renderGroups() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = groups.filter((group) => (group.name + " " + group.description + " " + group.owner).toLowerCase().includes(query));
  list.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "group-empty";
    empty.textContent = groups.length ? "No groups match your search." : "No groups yet. Create one to get started.";
    list.append(empty);
    return;
  }
  for (const group of filtered) {
    const card = document.createElement("article");
    card.className = "group-card";
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    const emblem = document.createElement("span");
    emblem.className = "group-card-emblem";
    if (group.iconUrl) {
      const icon = document.createElement("img");
      icon.src = group.iconUrl;
      icon.alt = "";
      emblem.append(icon);
    } else emblem.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#icon-groups"/></svg>';
    const copy = document.createElement("div");
    copy.className = "group-card-copy";
    const title = document.createElement("strong");
    title.textContent = group.name;
    const description = document.createElement("p");
    description.textContent = group.description || "A LARPBLOX community group.";
    copy.append(title, description);
    const meta = document.createElement("span");
    meta.className = "group-card-meta";
    meta.textContent = group.memberCount + " members" + (group.joined ? " \xB7 Joined" : "");
    card.append(emblem, copy, meta);
    card.addEventListener("click", async () => {
      const query2 = "?group=" + encodeURIComponent(group.id);
      if (host) host.navigate("groups", { query: query2, path: await resourceRoute("groups", group.id).catch(() => null) || "/@stearly/larpblox/groups" });
      else openGroup(group.id);
    });
    card.addEventListener("keydown", async (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (host) host.navigate("groups", { query: "?group=" + encodeURIComponent(group.id), path: await resourceRoute("groups", group.id).catch(() => null) || "/@stearly/larpblox/groups" });
      else openGroup(group.id);
    });
    list.append(card);
  }
}
async function loadGroups() {
  try {
    const result = await api("/api/groups");
    groups = result.groups || [];
    renderGroups();
  } catch (error) {
    list.textContent = error.message;
  }
}
function setTab(name) {
  document.querySelectorAll("[data-group-tab]").forEach((tab) => tab.classList.toggle("selected", tab.dataset.groupTab === name));
  byId("group-wall-panel").hidden = name !== "wall";
  byId("group-members-panel").hidden = name !== "members";
  byId("group-admin-panel").hidden = name !== "admin";
}
function makePermissionFields(container, selected = {}) {
  container.replaceChildren();
  for (const [key, label] of permissions) {
    const wrapper = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = key;
    input.value = key;
    input.checked = Boolean(selected[key]);
    const text = document.createElement("span");
    text.textContent = label;
    wrapper.append(input, text);
    container.append(wrapper);
  }
}
function permissionValues(container) {
  return Object.fromEntries([...container.querySelectorAll('input[type="checkbox"]')].filter((input) => input.checked).map((input) => [input.value, true]));
}
function renderWall() {
  const wall = byId("group-wall-list");
  wall.replaceChildren();
  if (!current.posts.length) {
    const empty = document.createElement("p");
    empty.className = "group-empty";
    empty.textContent = "There are no wall posts yet.";
    wall.append(empty);
  }
  for (const post of current.posts) {
    const article = document.createElement("article");
    article.className = "group-wall-post";
    const avatar = document.createElement("img");
    setProfileIcon(avatar, post.username);
    avatar.alt = "";
    const body = document.createElement("div");
    const header = document.createElement("header");
    const link = document.createElement("a");
    link.href = "./profile.html?user=" + encodeURIComponent(post.username);
    link.textContent = "@" + post.username;
    const time = document.createElement("time");
    time.dateTime = post.createdAt;
    time.textContent = escapeDate(post.createdAt);
    header.append(link, time);
    const content = document.createElement("p");
    content.textContent = post.content;
    body.append(header, content);
    article.append(avatar, body);
    wall.append(article);
  }
  byId("group-wall-form").hidden = !current.joined || current.muted;
}
function renderMembers() {
  const target = byId("group-members-list");
  target.replaceChildren();
  byId("group-member-count").textContent = current.members.length + " members";
  for (const member of current.members) {
    const row = document.createElement("div");
    row.className = "group-member";
    const avatar = document.createElement("img");
    setProfileIcon(avatar, member.username);
    avatar.alt = "";
    const profile = document.createElement("a");
    profile.href = "./profile.html?user=" + encodeURIComponent(member.username);
    profile.textContent = member.username;
    const roleName = document.createElement("span");
    roleName.textContent = member.role;
    row.append(avatar, profile, roleName);
    if (current.permissions.changeRoles && member.id !== current.group.ownerId && member.id !== currentUser?.id) {
      const select = document.createElement("select");
      select.setAttribute("aria-label", "Role for " + member.username);
      for (const role of current.roles) {
        const option = document.createElement("option");
        option.value = role.id;
        option.textContent = role.name;
        option.selected = role.id === member.roleId;
        select.append(option);
      }
      select.addEventListener("change", async () => {
        try {
          await api("/api/groups/" + currentGroupId + "/assign", { method: "POST", body: JSON.stringify({ userId: member.id, roleId: select.value }) });
          await openGroup(currentGroupId, false);
        } catch (error) {
          byId("group-page-status").textContent = error.message;
        }
      });
      row.append(select);
    }
    const actions = document.createElement("div");
    actions.className = "group-member-actions";
    if (member.id !== current.group.ownerId && member.id !== currentUser?.id) {
      for (const action of ["timeout", "kick", "ban"]) if (current.permissions[action]) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = action === "timeout" ? "Time Out" : action[0].toUpperCase() + action.slice(1);
        button.addEventListener("click", async () => {
          if (action !== "timeout" && !window.confirm(action === "ban" ? "Ban this member for 7 days?" : "Remove this member from the group?")) return;
          try {
            await api("/api/groups/" + currentGroupId + "/moderate", { method: "POST", body: JSON.stringify({ userId: member.id, action, minutes: 10 }) });
            await openGroup(currentGroupId, false);
          } catch (error) {
            byId("group-page-status").textContent = error.message;
          }
        });
        actions.append(button);
      }
    }
    if (actions.children.length) row.append(actions);
    target.append(row);
  }
}
function renderRoles() {
  const target = byId("group-roles-list");
  target.replaceChildren();
  byId("customize-name").value = current.group.name;
  byId("customize-description").value = current.group.description || "";
  byId("group-role-form").hidden = !(current.permissions.makeRoles || current.owner);
  byId("group-customize-form").hidden = !(current.permissions.customize || current.owner);
  byId("group-icon-form").hidden = !current.owner;
  byId("group-admin-tab").hidden = !current.owner && !Object.values(current.permissions).some(Boolean);
  byId("group-shout-form").hidden = !current.joined || !(current.permissions.shout || current.owner);
  byId("group-shout").hidden = !current.shout;
  if (current.shout) {
    byId("group-shout").replaceChildren();
    const strong = document.createElement("strong");
    strong.textContent = "GROUP SHOUT \xB7 " + current.shout.username + " \xB7 " + escapeDate(current.shout.updatedAt);
    const text = document.createElement("span");
    text.textContent = current.shout.content;
    byId("group-shout").append(strong, text);
  }
  if (current.permissions.makeRoles || current.permissions.editRoles || current.owner) {
    for (const role of current.roles) {
      const card = document.createElement("div");
      card.className = "group-role-card";
      const name = document.createElement("strong");
      name.textContent = role.name;
      const summary = document.createElement("p");
      summary.textContent = permissions.filter(([key]) => role.permissions[key]).map(([, label]) => label).join(", ") || "No special permissions";
      card.append(name, summary);
      if ((current.permissions.editRoles || current.owner) && !role.isDefault && role.name !== "Owner") {
        const details = document.createElement("details");
        const summaryToggle = document.createElement("summary");
        summaryToggle.textContent = "Edit Role";
        const form = document.createElement("form");
        const roleName = document.createElement("input");
        roleName.value = role.name;
        roleName.maxLength = 32;
        roleName.setAttribute("aria-label", "Role name");
        const fields = document.createElement("div");
        fields.className = "permission-grid";
        makePermissionFields(fields, role.permissions);
        const save = document.createElement("button");
        save.type = "submit";
        save.textContent = "Save Role";
        form.append(roleName, fields, save);
        form.addEventListener("submit", async (event) => {
          event.preventDefault();
          try {
            await api("/api/groups/" + currentGroupId + "/roles/" + role.id, { method: "PATCH", body: JSON.stringify({ name: roleName.value, permissions: permissionValues(fields) }) });
            await openGroup(currentGroupId, false);
          } catch (error) {
            byId("group-page-status").textContent = error.message;
          }
        });
        details.append(summaryToggle, form);
        card.append(details);
      }
      target.append(card);
    }
  }
}
async function openGroup(id, updateHistory = true) {
  currentGroupId = id;
  byId("group-page-status").textContent = "";
  try {
    const data = await api("/api/groups/" + encodeURIComponent(id));
    current = data;
    if (updateHistory) history.pushState({ groupId: id }, "", groupHref(id));
    indexView.hidden = true;
    detailView.hidden = false;
    byId("group-name").textContent = data.group.name;
    byId("group-owner").textContent = "By " + data.group.owner + " \xB7 " + data.group.memberCount + " members";
    byId("group-description").textContent = data.group.description || "Welcome to our group.";
    const emblem = byId("group-emblem");
    if (data.group.iconUrl) {
      const icon = document.createElement("img");
      icon.src = data.group.iconUrl;
      icon.alt = data.group.name + " icon";
      emblem.replaceChildren(icon);
    } else {
      emblem.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><use href="#icon-groups"/></svg>';
    }
    const join = byId("group-join");
    join.hidden = Boolean(data.owner);
    join.textContent = data.joined ? "Leave Group" : "Join Group";
    byId("group-shout-form").hidden = !data.joined || !data.permissions.shout;
    byId("group-admin-tab").hidden = !data.owner && !Object.values(data.permissions).some(Boolean);
    byId("group-wall-form").hidden = !data.joined || data.muted;
    renderWall();
    renderMembers();
    renderRoles();
    setTab("wall");
  } catch (error) {
    indexView.hidden = false;
    detailView.hidden = true;
    byId("group-page-status").textContent = error.message;
    await loadGroups();
  }
}
byId("create-group-open").addEventListener("click", () => {
  createForm.hidden = !createForm.hidden;
  byId("create-group-status").textContent = "";
});
byId("create-group-cancel").addEventListener("click", () => {
  createForm.hidden = true;
});
createForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = createForm.querySelector('[type="submit"]');
  button.disabled = true;
  byId("create-group-status").textContent = "Creating\u2026";
  try {
    const result = await api("/api/groups", { method: "POST", body: JSON.stringify({ name: createForm.elements.name.value, description: createForm.elements.description.value }) });
    createForm.reset();
    createForm.hidden = true;
    await loadGroups();
    await openGroup(result.id);
  } catch (error) {
    byId("create-group-status").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
searchInput.addEventListener("input", renderGroups);
byId("groups-search-button").addEventListener("click", renderGroups);
byId("group-back").addEventListener("click", () => {
  if (host) {
    host.navigate("groups", { query: "", path: "/@stearly/larpblox/groups" });
    return;
  }
  history.pushState({}, "", "./groups.html");
  detailView.hidden = true;
  indexView.hidden = false;
  byId("group-page-status").textContent = "";
  loadGroups();
});
byId("group-join").addEventListener("click", async () => {
  const action = current.joined ? "leave" : "join";
  try {
    await api("/api/groups/" + currentGroupId + "/" + action, { method: "POST" });
    await openGroup(currentGroupId, false);
    await loadGroups();
  } catch (error) {
    byId("group-page-status").textContent = error.message;
  }
});
document.querySelectorAll("[data-group-tab]").forEach((tab) => tab.addEventListener("click", () => setTab(tab.dataset.groupTab)));
byId("group-wall-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = byId("group-wall-input"), status = byId("group-wall-status");
  try {
    await api("/api/groups/" + currentGroupId + "/wall", { method: "POST", body: JSON.stringify({ content: input.value }) });
    input.value = "";
    status.textContent = "Posted.";
    await openGroup(currentGroupId, false);
    setTab("wall");
  } catch (error) {
    status.textContent = error.message;
  }
});
byId("group-shout-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = byId("group-shout-status");
  try {
    await api("/api/groups/" + currentGroupId + "/shout", { method: "POST", body: JSON.stringify({ content: byId("group-shout-input").value }) });
    byId("group-shout-input").value = "";
    status.textContent = "Shout posted.";
    await openGroup(currentGroupId, false);
  } catch (error) {
    status.textContent = error.message;
  }
});
byId("group-role-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = byId("role-status"), fields = byId("role-permissions");
  try {
    await api("/api/groups/" + currentGroupId + "/roles", { method: "POST", body: JSON.stringify({ name: byId("role-name").value, permissions: permissionValues(fields) }) });
    byId("role-name").value = "";
    makePermissionFields(fields);
    status.textContent = "Role created.";
    await openGroup(currentGroupId, false);
    setTab("admin");
  } catch (error) {
    status.textContent = error.message;
  }
});
byId("group-customize-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await api("/api/groups/" + currentGroupId, { method: "PATCH", body: JSON.stringify({ name: byId("customize-name").value, description: byId("customize-description").value }) });
    await openGroup(currentGroupId, false);
    setTab("admin");
    byId("customize-status").textContent = "Saved.";
  } catch (error) {
    byId("customize-status").textContent = error.message;
  }
});
byId("group-icon-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = byId("group-icon-file");
  const file = input.files?.[0];
  const status = byId("group-icon-status");
  if (!file) {
    status.textContent = "Choose an image first.";
    return;
  }
  const button = event.currentTarget.querySelector('[type="submit"]');
  button.disabled = true;
  status.textContent = "Uploading\u2026";
  try {
    const result = await api("/api/groups/" + encodeURIComponent(currentGroupId) + "/icon", {
      method: "PUT",
      headers: { "content-type": file.type },
      body: file
    });
    input.value = "";
    await openGroup(currentGroupId, false);
    await loadGroups();
    setTab("admin");
    status.textContent = "Icon saved.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
window.addEventListener("popstate", () => {
  const id = new URLSearchParams(location.search).get("group");
  if (id) openGroup(id, false);
  else {
    detailView.hidden = true;
    indexView.hidden = false;
    loadGroups();
  }
});
try {
  currentUser = await window.websim?.getUser();
  if (currentUser?.username && currentUser.username !== "anonymous") byId("sidebar-username").textContent = currentUser.username;
} catch {
}
makePermissionFields(byId("role-permissions"));
await loadGroups();
if (groupIdFromUrl) await openGroup(groupIdFromUrl, false);
