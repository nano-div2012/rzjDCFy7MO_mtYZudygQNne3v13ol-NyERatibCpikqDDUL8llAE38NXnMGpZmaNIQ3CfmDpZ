import {
  isPageVisible,
  sharedJson
} from "./chunk-F6VRFQJT.js";

// larpblox_v8/playing-counts.js
function watchPlayingCounts(root = document) {
  async function refresh() {
    const labels = [...root.querySelectorAll("[data-playing-game]")];
    const ids = [...new Set(labels.map((label) => label.dataset.playingGame))];
    if (!ids.length || !isPageVisible()) return;
    ids.sort();
    try {
      const { counts } = await sharedJson(`/api/game-presence?ids=${encodeURIComponent(ids.join(","))}`);
      for (const label of labels) label.textContent = `${counts[label.dataset.playingGame] || 0} Playing`;
    } catch (error) {
      console.warn("Could not update player counts", error);
    }
  }
  refresh();
  const timer = setInterval(() => {
    if (document.visibilityState === "visible") refresh();
  }, 6e4);
  window.addEventListener("pagehide", () => clearInterval(timer), { once: true });
  return refresh;
}

export {
  watchPlayingCounts
};
