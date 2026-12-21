import {
  isPageVisible,
  sharedJson
} from "./chunk-F6VRFQJT.js";

// larpblox_v8/web-presence.js
function startWebPresence(initialActivity = "online") {
  let activity = initialActivity;
  let stopped = false;
  let pending = false;
  const update = async () => {
    if (stopped || pending || !isPageVisible()) return;
    pending = true;
    try {
      await sharedJson("/api/friends/presence", 45e3, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ activity }),
        keepalive: true
      });
    } catch {
    } finally {
      pending = false;
    }
  };
  const timer = setInterval(() => {
    if (document.visibilityState === "visible") update();
  }, 6e4);
  update();
  window.addEventListener("pagehide", () => {
    stopped = true;
    clearInterval(timer);
  }, { once: true });
  return {
    set(nextActivity) {
      if (!["online", "studio", "offline"].includes(nextActivity)) return;
      activity = nextActivity;
      update();
    },
    stop() {
      stopped = true;
      clearInterval(timer);
    }
  };
}

export {
  startWebPresence
};
