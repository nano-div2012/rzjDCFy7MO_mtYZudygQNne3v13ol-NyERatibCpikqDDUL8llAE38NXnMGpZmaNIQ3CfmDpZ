// larpblox_v8/page-loading.js
function finishLoading() {
  document.body.classList.remove("page-loading");
  document.querySelector(".page-loading-indicator")?.remove();
}
if (document.readyState === "complete") finishLoading();
else window.addEventListener("load", finishLoading, { once: true });
