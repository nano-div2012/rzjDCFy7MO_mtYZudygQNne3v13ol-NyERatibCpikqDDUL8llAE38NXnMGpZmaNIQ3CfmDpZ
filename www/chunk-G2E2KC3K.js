import {
  renderFriendAvatar
} from "./chunk-ELAC3O5B.js";
import {
  sharedJson
} from "./chunk-F6VRFQJT.js";

// larpblox_v8/profile-icon.js
var iconJobs = /* @__PURE__ */ new Map();
function clearProfileIconCache() {
  iconJobs.clear();
}
function getIcon(username) {
  const key = username.toLowerCase();
  if (iconJobs.has(key)) return iconJobs.get(key);
  const job = (async () => {
    try {
      const data = await sharedJson(`/api/public-avatar/${encodeURIComponent(username)}`, 12e4).catch(() => null);
      if (data?.preference === "avatar") return await renderFriendAvatar(username, data.avatar, true);
    } catch {
    }
    return null;
  })();
  iconJobs.set(key, job);
  return job;
}
async function setProfileIcon(image, username, websimUrl = "") {
  const safeName = String(username || "").trim();
  if (!safeName) return;
  const websimIcon = websimUrl || `https://images.websim.com/avatar/${encodeURIComponent(safeName)}`;
  image.onerror = () => {
    image.onerror = null;
    image.src = websimIcon;
  };
  image.src = await getIcon(safeName) || websimIcon;
}

export {
  clearProfileIconCache,
  setProfileIcon
};
