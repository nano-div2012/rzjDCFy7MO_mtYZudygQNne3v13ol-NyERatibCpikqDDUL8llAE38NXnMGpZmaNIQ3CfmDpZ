import {
  invalidateSharedStatus,
  isPageVisible,
  sharedJson
} from "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/wallet.js
var balanceLabels = [...document.querySelectorAll(".robux-balance")];
var channel = new BroadcastChannel("larpblox-wallet");
var checkingOrders = false;
var retryTimer = null;
var retryStarted = 0;
var stopped = false;
async function refreshRobux(fresh = false) {
  try {
    if (fresh) invalidateSharedStatus("/api/robux");
    const { balance, unlimited } = await sharedJson("/api/robux", 15e3);
    balanceLabels.forEach((label) => {
      label.textContent = unlimited ? "\u221E" : Number(balance || 0).toLocaleString();
    });
  } catch (error) {
    console.warn("Could not load ROBUX balance", error);
  }
}
window.refreshRobux = () => refreshRobux(true);
channel.onmessage = (event) => {
  if (event.data === "pending") {
    retryStarted = Date.now();
    invalidateSharedStatus("/api/robux/orders");
    reconcileRobuxOrders();
  } else refreshRobux(true);
};
refreshRobux();
async function reconcileRobuxOrders() {
  if (stopped || checkingOrders || !isPageVisible()) return;
  checkingOrders = true;
  clearTimeout(retryTimer);
  retryTimer = null;
  try {
    const { orders = [] } = await sharedJson("/api/robux/orders", 45e3, { cache: "no-store" });
    let credited = false, pending = false;
    for (const order of orders) {
      try {
        const result = await sharedJson("/api/robux/orders/" + encodeURIComponent(order.id), 45e3, { method: "POST", cache: "no-store" });
        if (result.status === "paid") credited = true;
        else if (!["cancelled", "expired"].includes(result.status)) pending = true;
      } catch {
        pending = true;
      }
    }
    if (credited) await refreshRobux(true);
    if (pending) {
      retryStarted ||= Date.now();
      if (Date.now() - retryStarted < 30 * 60 * 1e3) retryTimer = setTimeout(reconcileRobuxOrders, 6e4);
    } else retryStarted = 0;
  } catch (error) {
    console.warn("Could not reconcile ROBUX purchases", error);
    if (retryStarted && Date.now() - retryStarted < 30 * 60 * 1e3) retryTimer = setTimeout(reconcileRobuxOrders, 6e4);
  } finally {
    checkingOrders = false;
  }
}
reconcileRobuxOrders();
window.addEventListener("focus", reconcileRobuxOrders);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) reconcileRobuxOrders();
  else {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
});
window.addEventListener("pagehide", () => {
  stopped = true;
  clearTimeout(retryTimer);
  channel.close();
}, { once: true });
