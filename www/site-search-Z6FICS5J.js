// larpblox_v8/site-search.js
var searchBox = document.querySelector(".site-header .search-box");
var searchInput = searchBox?.querySelector('input[type="search"]');
if (searchInput) {
  let host2 = function() {
    if (window.__larpbloxHost) return window.__larpbloxHost;
    try {
      return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
    } catch {
      return null;
    }
  }, position2 = function() {
    const rect = searchBox.getBoundingClientRect();
    menu.style.left = `${Math.max(4, rect.left)}px`;
    menu.style.top = `${rect.bottom + 1}px`;
    menu.style.width = `${rect.width}px`;
  }, close2 = function() {
    menu.hidden = true;
    selected = -1;
    searchInput.setAttribute("aria-expanded", "false");
    searchInput.removeAttribute("aria-activedescendant");
  }, choose2 = function(index) {
    selected = index;
    [...menu.children].forEach((button, i) => {
      button.classList.toggle("selected", i === index);
      button.setAttribute("aria-selected", String(i === index));
    });
    if (index >= 0) searchInput.setAttribute("aria-activedescendant", `site-search-option-${index}`);
    else searchInput.removeAttribute("aria-activedescendant");
  }, go2 = function(type) {
    const q = searchInput.value.trim();
    if (!q) return;
    close2();
    const view = type === "catalog" ? "catalog" : "search";
    const query = type === "catalog" ? `?q=${encodeURIComponent(q)}` : `?type=${encodeURIComponent(type)}&q=${encodeURIComponent(q)}`;
    const app = host2();
    if (app?.navigate) app.navigate(view, { query });
    else location.href = `./${view}.html${query}`;
  }, update2 = function() {
    const q = searchInput.value.trim();
    if (!q) {
      close2();
      return;
    }
    menu.replaceChildren();
    for (const [index, [type, label]] of categories.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.id = `site-search-option-${index}`;
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", "false");
      button.textContent = `Search "${q}" in ${label}`;
      button.addEventListener("pointerdown", (event) => event.preventDefault());
      button.addEventListener("click", () => go2(type));
      menu.append(button);
    }
    position2();
    menu.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
    choose2(-1);
  };
  host = host2, position = position2, close = close2, choose = choose2, go = go2, update = update2;
  const categories = [
    ["people", "People"],
    ["games", "Games"],
    ["catalog", "Catalog"],
    ["groups", "Groups"],
    ["library", "Library"]
  ];
  const menu = document.createElement("div");
  menu.id = "site-search-menu";
  menu.className = "site-search-menu";
  menu.setAttribute("role", "listbox");
  menu.setAttribute("aria-label", "Search categories");
  menu.hidden = true;
  document.body.append(menu);
  searchInput.setAttribute("aria-controls", menu.id);
  searchInput.setAttribute("aria-expanded", "false");
  searchInput.setAttribute("aria-autocomplete", "list");
  let selected = -1;
  searchInput.addEventListener("input", update2);
  searchInput.addEventListener("focus", update2);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close2();
      return;
    }
    if (event.key === "Tab") {
      close2();
      return;
    }
    if (!searchInput.value.trim()) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (menu.hidden) update2();
      choose2(event.key === "ArrowDown" ? (selected + 1) % categories.length : (selected - 1 + categories.length) % categories.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      go2(categories[selected < 0 ? 0 : selected][0]);
    }
  });
  searchBox.querySelector("svg")?.addEventListener("click", (event) => {
    event.preventDefault();
    go2(categories[selected < 0 ? 0 : selected][0]);
  });
  document.addEventListener("pointerdown", (event) => {
    if (!searchBox.contains(event.target) && !menu.contains(event.target)) close2();
  });
  window.addEventListener("resize", () => {
    if (!menu.hidden) position2();
  });
  window.addEventListener("scroll", () => {
    if (!menu.hidden) position2();
  }, true);
  if (location.pathname.endsWith("/search.html")) searchInput.value = new URLSearchParams(location.search).get("q") || "";
}
var host;
var position;
var close;
var choose;
var go;
var update;
