// larpblox_v8/loading.js
var loadingScreen = document.getElementById("game-loading-screen");
var titleElement = document.getElementById("loading-game-title");
var publisherElement = document.getElementById("loading-publisher");
var indicatorElement = document.getElementById("loading-indicator-text");
var gameTitle = document.querySelector('meta[name="game-title"]')?.content?.trim() || document.title;
var publisherOverride = document.querySelector('meta[name="game-publisher"]')?.content?.trim();
var dynamicPublisher = "";
var finished = false;
var spinner = loadingScreen.querySelector(".game-loading-indicator img");
var retryButton = document.getElementById("loading-retry");
titleElement.textContent = `Welcome to ${gameTitle}`;
document.addEventListener("game:metadata", (event) => {
  titleElement.textContent = `Welcome to ${event.detail.name}`;
  dynamicPublisher = event.detail.publisher;
  publisherElement.textContent = `By ${dynamicPublisher}`;
});
function finishLoading() {
  if (finished) return;
  finished = true;
  clearLoadingTimers();
  const remove = () => {
    clearTimeout(fadeTimer);
    loadingScreen.remove();
  };
  const fadeTimer = setTimeout(remove, 750);
  loadingScreen.addEventListener("transitionend", (event) => {
    if (event.target === loadingScreen && event.propertyName === "opacity") remove();
  });
  loadingScreen.classList.add("is-fading");
}
function showLoadFailure(message) {
  if (finished) return;
  clearLoadingTimers();
  indicatorElement.textContent = message;
  spinner.hidden = true;
  retryButton.hidden = false;
}
var slowLoadTimer = setTimeout(() => {
  indicatorElement.textContent = "Still loading";
  retryButton.hidden = false;
}, 2e4);
var loadTimer = setTimeout(() => showLoadFailure("Loading timed out"), 45e3);
function clearLoadingTimers() {
  clearTimeout(slowLoadTimer);
  clearTimeout(loadTimer);
}
document.addEventListener("game:ready", finishLoading, { once: true });
document.addEventListener("game:update-required", finishLoading, { once: true });
document.addEventListener("game:load-error", (event) => {
  if (finished) return;
  if (event.detail?.message === "This game is currently inaccessible.") {
    titleElement.textContent = event.detail.message;
  }
  showLoadFailure("Load failed");
}, { once: true });
retryButton.addEventListener("click", () => window.location.reload());
if (window.gameReady || window.gameUpdateRequired) finishLoading();
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
async function loadPublisher() {
  let publisher = publisherOverride || host?.publisher;
  if (!publisher) {
    try {
      const platform = host?.websim || window.websim;
      const creator = await platform?.getCreator();
      publisher = creator?.username || "";
    } catch (error) {
      console.warn("Could not load game publisher", error);
    }
  }
  publisherElement.textContent = `By ${dynamicPublisher || publisher || "Unknown Publisher"}`;
}
loadPublisher();
