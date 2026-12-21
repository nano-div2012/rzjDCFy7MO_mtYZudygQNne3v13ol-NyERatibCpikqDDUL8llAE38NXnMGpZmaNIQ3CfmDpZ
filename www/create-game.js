// larpblox_v8/create-game.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host) {
  const routes = { "index.html": "home", "games.html": "games", "catalog.html": "catalog", "robux.html": "robux", "promocodes.html": "promocodes", "develop.html": "develop", "avatar.html": "avatar", "profile.html": "profile" };
  document.querySelectorAll('a[href^="./"]').forEach((link) => {
    const view = routes[link.getAttribute("href").slice(2)];
    if (!view) return;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      host.navigate(view);
    });
  });
}
var tabs = [...document.querySelectorAll("[data-game-tab]")];
var panels = [...document.querySelectorAll(".game-panel")];
function selectTab(tab) {
  tabs.forEach((button) => {
    const active = button === tab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  panels.forEach((panel) => {
    panel.hidden = panel.id !== `panel-${tab.dataset.gameTab}`;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    selectTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});
document.getElementById("game-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("submit-game").textContent = "doesnt work xd";
});
try {
  const user = host?.user || await (host?.websim || window.websim)?.getUser();
  if (user?.username && user.username !== "anonymous") {
    document.getElementById("sidebar-username").textContent = user.username;
  }
} catch (error) {
  console.warn("Could not load Create Game profile", error);
}
