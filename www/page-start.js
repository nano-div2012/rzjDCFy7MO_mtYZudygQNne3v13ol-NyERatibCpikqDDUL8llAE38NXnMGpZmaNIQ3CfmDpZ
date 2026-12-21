import {
  sharedJson,
  watchSharedStatus
} from "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/page-start.js
await window.__runtimeReady;
async function getModerationStatus() {
  try {
    return await sharedJson("/api/moderation/status");
  } catch {
    return null;
  }
}
var moderationLocked = false;
async function showModerationLock(status) {
  if (moderationLocked) return;
  moderationLocked = true;
  const { showAccountModerationPage } = await import("./moderation-page-FAPD4KRD.js");
  showAccountModerationPage(document, status);
  document.documentElement.style.visibility = "visible";
  try {
    window.parent.__larpbloxHost?.showAccountModerationPage?.(status);
  } catch {
  }
}
async function startPage() {
  const initialModerationStatus = await getModerationStatus();
  if (initialModerationStatus?.active) {
    await showModerationLock(initialModerationStatus);
    watchSharedStatus("/api/moderation/status", (latest) => {
      if (!latest.active || latest.ban?.expiresAt && Date.now() >= latest.ban.expiresAt) location.reload();
    });
    return;
  }
  document.documentElement.style.visibility = "visible";
  watchSharedStatus("/api/moderation/status", (status) => {
    if (status.active) showModerationLock(status);
    else if (moderationLocked) location.reload();
  });
  if (document.querySelector(".site-header .search-box")) await import("./site-search-Z6FICS5J.js");
  const framedHost = document.documentElement.classList.contains("framed") ? window.parent.__larpbloxHost : null;
  if (framedHost) {
    for (const link of document.querySelectorAll('a[href="./credits-event.html"]')) {
      link.addEventListener("click", (event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        framedHost.navigate("credits-event");
      });
    }
  }
  const gatedScripts = [...document.querySelectorAll('script[type="application/x-project-module"][data-src]')];
  for (const script of gatedScripts) {
    const src = new URL(script.dataset.src, document.baseURI).href;
    if (script.dataset.kind === "classic") {
      await new Promise((resolve, reject) => {
        const classicScript = document.createElement("script");
        classicScript.src = src;
        classicScript.onload = resolve;
        classicScript.onerror = reject;
        document.body.append(classicScript);
      });
    } else {
      await import(src);
    }
  }
}
try {
  await startPage();
} catch (error) {
  if (!document.getElementById("game-loading-screen")) throw error;
  console.error("Could not start game", error);
  document.dispatchEvent(new Event("game:load-error"));
}
