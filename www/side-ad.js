import {
  invalidateSharedStatus,
  sharedJson
} from "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/side-ad.js
var adButtons = [...document.querySelectorAll("[data-side-ad] .side-ad-claim")];
var adChannel = new BroadcastChannel("larpblox-side-ad");
async function syncSideAd() {
  try {
    const account = await sharedJson("/api/robux", 15e3);
    document.documentElement.classList.toggle("side-ads-claimed", !!account.sideAdClaimed);
  } catch (error) {
    console.warn("Could not check side ad claim", error);
  } finally {
    document.documentElement.classList.add("side-ads-ready");
  }
}
adChannel.onmessage = () => {
  invalidateSharedStatus("/api/robux");
  syncSideAd();
};
for (const button of adButtons) {
  button.addEventListener("click", async () => {
    adButtons.forEach((ad) => {
      ad.disabled = true;
    });
    try {
      const response = await fetch("/api/robux/side-ad", { method: "POST" });
      const result = await response.json();
      if (result.claimed) {
        document.documentElement.classList.add("side-ads-claimed");
        window.refreshRobux?.();
        new BroadcastChannel("larpblox-wallet").postMessage("refresh");
        adChannel.postMessage("claimed");
        if (response.ok) window.alert("50 ROBUX added to your LARPBLOX account!");
      } else {
        window.alert(result.error || "Could not claim ROBUX. Please try again.");
      }
    } catch (error) {
      console.warn("Could not claim side ad reward", error);
      window.alert("Could not claim ROBUX. Please try again.");
    } finally {
      adButtons.forEach((ad) => {
        ad.disabled = false;
      });
    }
  });
}
await syncSideAd();
