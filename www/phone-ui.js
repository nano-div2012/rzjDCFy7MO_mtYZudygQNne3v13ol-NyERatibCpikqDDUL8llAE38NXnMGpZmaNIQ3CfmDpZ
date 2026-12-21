// larpblox_v8/phone-ui.js
var root = document.documentElement;
if (root.classList.contains("phone-ui")) {
  let setActive2 = function(view) {
    const primary = ["home", "games", "avatar"].includes(view) ? view : "more";
    document.querySelector(".phone-topbar")?.classList.toggle("phone-home-mode", view === "home");
    document.querySelectorAll("[data-phone-tab]").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.phoneTab === primary));
    title.textContent = pageName[view] || (view === "catalog-item" ? "Catalog" : "Home");
  }, currentView2 = function() {
    return history.state?.larpbloxView || "home";
  }, closeMore2 = function() {
    moreMenu.hidden = true;
    backdrop.hidden = true;
    moreButton.setAttribute("aria-expanded", "false");
  }, toggleMore2 = function() {
    const opening = moreMenu.hidden;
    moreMenu.hidden = !opening;
    backdrop.hidden = !opening;
    moreButton.setAttribute("aria-expanded", String(opening));
  }, requestPhoneFullscreen2 = function() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {
      });
    }
  };
  setActive = setActive2, currentView = currentView2, closeMore = closeMore2, toggleMore = toggleMore2, requestPhoneFullscreen = requestPhoneFullscreen2;
  const title = document.getElementById("phone-page-title");
  const moreMenu = document.getElementById("phone-more-menu");
  const moreButton = document.getElementById("phone-more-button");
  const moreTab = document.getElementById("phone-more-tab");
  const backdrop = document.getElementById("phone-more-backdrop");
  const searchButton = document.getElementById("phone-search-button");
  const searchInput = document.getElementById("home-search");
  const userSubtitle = document.getElementById("phone-user-subtitle");
  const sidebarName = document.getElementById("sidebar-username");
  const pageName = {
    home: "Home",
    games: "Games",
    avatar: "Avatar",
    friends: "Friends",
    catalog: "Catalog",
    groups: "Groups",
    profile: "Profile",
    robux: "Robux",
    settings: "Settings",
    develop: "Develop",
    blog: "Blog",
    promocodes: "Promocodes",
    search: "Search",
    "credits-event": "Credits Event"
  };
  if (sidebarName && userSubtitle) userSubtitle.textContent = sidebarName.textContent.trim() || "Guest";
  moreButton.addEventListener("click", toggleMore2);
  moreTab.addEventListener("click", toggleMore2);
  backdrop.addEventListener("click", closeMore2);
  moreMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMore2();
  });
  searchButton.addEventListener("click", () => {
    const opening = !document.body.classList.contains("phone-search-open");
    document.body.classList.toggle("phone-search-open", opening);
    if (opening) searchInput?.focus({ preventScroll: true });
    else searchInput?.blur();
  });
  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.body.classList.remove("phone-search-open");
      searchInput.blur();
    }
  });
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener("click", () => {
      const file = link.getAttribute("href").split("/").pop().replace(".html", "");
      const view = file === "index" ? "home" : file;
      closeMore2();
      setTimeout(() => setActive2(view), 0);
    });
  });
  window.addEventListener("popstate", () => setActive2(currentView2()));
  window.addEventListener("larpblox-view-change", (event) => setActive2(event.detail));
  window.addEventListener("pageshow", () => setActive2(currentView2()));
  setActive2(currentView2());
  requestPhoneFullscreen2();
  document.addEventListener("pointerdown", requestPhoneFullscreen2, { once: true, passive: true });
}
var setActive;
var currentView;
var closeMore;
var toggleMore;
var requestPhoneFullscreen;
