// larpblox_v8/catalog-limited.js
function makeLimitedBadge(type) {
  if (type !== "limited" && type !== "limited-u") return null;
  const badge = document.createElement("span");
  badge.className = `limited-badge limited-badge--${type}`;
  badge.setAttribute("role", "img");
  badge.setAttribute("aria-label", type === "limited-u" ? "Limited U item" : "Limited item");
  const label = document.createElement("span");
  label.className = "limited-badge__label";
  label.textContent = "LIMITED";
  badge.append(label);
  if (type === "limited-u") {
    const suffix = document.createElement("span");
    suffix.className = "limited-badge__suffix";
    suffix.textContent = "U";
    badge.append(suffix);
  }
  return badge;
}

export {
  makeLimitedBadge
};
