// larpblox_v8/activity-icons.js
var icons = { online: "online.png", playing: "playing.png", studio: "studio.png" };
function createActivityBadge(activity, className = "") {
  if (!icons[activity]) return null;
  const badge = document.createElement("span");
  badge.className = `activity-badge activity-${activity}${className ? ` ${className}` : ""}`;
  const label = activity === "online" ? "Online" : activity === "playing" ? "Playing a game" : "In Studio";
  badge.setAttribute("role", "img");
  badge.setAttribute("aria-label", label);
  badge.title = label;
  const image = document.createElement("img");
  image.src = `./assets/activity-icons/${icons[activity]}`;
  image.alt = "";
  image.draggable = false;
  badge.append(image);
  return badge;
}

export {
  createActivityBadge
};
