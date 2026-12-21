import {
  invalidateSharedStatus,
  isPageVisible,
  sharedJson
} from "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/robux.js
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
if (host) document.querySelectorAll('a[href^="./"]').forEach((link) => {
  const view = link.getAttribute("href").slice(2).replace(".html", "");
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    host.navigate(view === "index" ? "home" : view);
  });
});
var websim = host?.websim || window.websim;
var status = document.getElementById("robux-status");
var packages = [[400, 10], [800, 20], [1700, 40], [4500, 100], [1e4, 200], [22500, 400]];
var pending = /* @__PURE__ */ new Map();
var pageStopped = false;
window.addEventListener("pagehide", () => {
  pageStopped = true;
  pending.clear();
}, { once: true });
var watchers = /* @__PURE__ */ new Map();
var verifying = /* @__PURE__ */ new Set();
var retryDelays = [3e3, 6e3, 12e3, 3e4, 6e4, 12e4, 3e5];
for (const tab of document.querySelectorAll("[data-billing-tab]")) tab.addEventListener("click", async () => {
  const sales = tab.dataset.billingTab === "sales";
  for (const item of document.querySelectorAll("[data-billing-tab]")) {
    const active = item === tab;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-selected", String(active));
  }
  document.getElementById("billing-buy").hidden = sales;
  document.getElementById("billing-sales").hidden = !sales;
  if (sales) await loadSales();
});
async function loadSales() {
  const host2 = document.getElementById("sales-list");
  host2.textContent = "Loading\u2026";
  try {
    const response = await fetch("/api/sales");
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load sales");
    document.getElementById("sales-total").textContent = `${Number(result.total || 0).toLocaleString()} R$`;
    host2.replaceChildren();
    if (!result.sales?.length) {
      host2.textContent = "No sales yet.";
      return;
    }
    for (const sale of result.sales) {
      const row = document.createElement("article");
      row.className = "sales-row";
      const detail = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = sale.item_name;
      const buyer = document.createElement("span");
      buyer.textContent = `Bought by @${sale.buyer_username}`;
      detail.append(name, buyer);
      const amount = document.createElement("strong");
      amount.textContent = `+${Number(sale.robux).toLocaleString()} R$`;
      const date = document.createElement("time");
      date.dateTime = sale.sold_at;
      date.textContent = new Date(sale.sold_at).toLocaleDateString();
      row.append(detail, amount, date);
      host2.append(row);
    }
  } catch (error) {
    host2.textContent = error.message;
  }
}
function message(value, success = false) {
  status.textContent = value;
  status.classList.toggle("success", success);
}
var grantPanel = document.getElementById("robux-grant");
var grantForm = document.getElementById("robux-grant-form");
var grantStatus = document.getElementById("robux-grant-status");
var pendingGrant = null;
grantForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = grantForm.elements.username.value.trim().replace(/^@/, "");
  const amount = Number(grantForm.elements.amount.value);
  grantStatus.textContent = "";
  grantStatus.classList.remove("success");
  if (!/^[a-zA-Z0-9_]{1,60}$/.test(username) || !Number.isSafeInteger(amount) || amount <= 0) {
    grantStatus.textContent = "Enter a player username and a positive whole ROBUX amount.";
    return;
  }
  const button = grantForm.querySelector("button");
  button.disabled = true;
  const grantKey = `${username.toLowerCase()}:${amount}`;
  if (pendingGrant?.key !== grantKey) pendingGrant = { key: grantKey, requestId: crypto.randomUUID() };
  try {
    const response = await fetch("/api/robux/grants", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ username, amount, requestId: pendingGrant.requestId }) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not give ROBUX.");
    grantStatus.classList.add("success");
    const profile = document.createElement("a");
    profile.href = `https://websim.com/@${encodeURIComponent(result.username)}`;
    profile.target = "_blank";
    profile.rel = "noopener";
    const avatar = document.createElement("img");
    avatar.src = `https://images.websim.com/avatar/${encodeURIComponent(result.username)}`;
    avatar.alt = "";
    profile.append(avatar, `@${result.username}`);
    grantStatus.append(`${Number(result.amount).toLocaleString()} ROBUX given to `, profile, `. New balance: ${Number(result.balance).toLocaleString()}.`);
    grantForm.reset();
    pendingGrant = null;
  } catch (error) {
    grantStatus.textContent = error.message || "Could not give ROBUX.";
  } finally {
    button.disabled = false;
  }
});
async function changed(balance) {
  if (Number.isFinite(Number(balance))) {
    const formatted = Number(balance).toLocaleString();
    document.querySelectorAll(".robux-balance").forEach((label) => {
      label.textContent = formatted;
    });
  }
  await window.refreshRobux?.();
  try {
    const channel = new BroadcastChannel("larpblox-wallet");
    channel.postMessage("refresh");
    channel.close();
  } catch {
  }
}
async function verify(order) {
  if (pageStopped || !isPageVisible() || verifying.has(order.id)) return false;
  verifying.add(order.id);
  try {
    const response = await fetch(`/api/robux/orders/${order.id}`, { method: "POST", cache: "no-store" });
    const result = await response.json().catch(() => ({}));
    if (result.status === "paid") {
      pending.delete(order.id);
      message(`${order.robux.toLocaleString()} ROBUX added to your account.`, true);
      await changed(result.balance);
      return true;
    }
    if (!response.ok && ![408, 425, 429].includes(response.status) && response.status < 500) {
      pending.delete(order.id);
      message(result.error || "Purchase cancelled.");
      return true;
    }
    return false;
  } catch {
    return false;
  } finally {
    verifying.delete(order.id);
  }
}
function watchOrder(order) {
  pending.set(order.id, order);
  if (watchers.has(order.id)) return watchers.get(order.id);
  const watcher = (async () => {
    let attempt = 0;
    const startedAt = Date.now();
    while (!pageStopped && pending.has(order.id)) {
      if (Date.now() - startedAt > 30 * 60 * 1e3) {
        pending.delete(order.id);
        break;
      }
      if (await verify(order)) break;
      const delay = retryDelays[Math.min(attempt, retryDelays.length - 1)];
      attempt++;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  })().finally(() => watchers.delete(order.id));
  watchers.set(order.id, watcher);
  return watcher;
}
for (const [robux, credits] of packages) {
  const card = document.createElement("div");
  card.className = "robux-card";
  const amount = document.createElement("div");
  amount.innerHTML = `<span class="number">${robux}</span><span class="unit">ROBUX</span>`;
  const button = document.createElement("button");
  button.textContent = `Buy for ${credits} credits`;
  button.addEventListener("click", async () => {
    button.disabled = true;
    message("Opening Websim tip confirmation\u2026");
    let order;
    let composerAttempted = false;
    try {
      const created = await fetch("/api/robux/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ robux }) });
      order = await created.json();
      if (!created.ok) throw new Error(order.error || "Could not start purchase.");
      composerAttempted = true;
      invalidateSharedStatus("/api/robux/orders");
      try {
        const wallet = new BroadcastChannel("larpblox-wallet");
        wallet.postMessage("pending");
        wallet.close();
      } catch {
      }
      watchOrder(order);
      const opened = await websim.postComment({ content: order.content, credits: order.credits });
      if (opened?.error) throw new Error(opened.error);
      message("Tip submitted. ROBUX will be added automatically when it is verified.");
    } catch (error) {
      if (order?.id && !composerAttempted) {
        await fetch(`/api/robux/orders/${order.id}`, { method: "DELETE" }).catch(() => {
        });
        message(error.message || "Purchase cancelled.");
      } else if (order?.id) {
        message("Your order is still pending verification. If the tip completed, ROBUX will be added automatically.");
      } else message(error.message || "Purchase cancelled.");
    } finally {
      button.disabled = false;
    }
  });
  card.append(amount, button);
  document.getElementById("robux-grid").append(card);
}
websim?.addEventListener?.("comment:created", (event) => {
  for (const order of pending.values()) if (event?.comment?.raw_content === order.content) verify(order).catch(() => {
  });
});
for (const button of document.querySelectorAll("[data-reward]")) button.addEventListener("click", async () => {
  button.disabled = true;
  const kind = button.dataset.reward;
  try {
    const response = await fetch(`/api/robux/rewards/${kind}`, { method: "POST" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not claim reward.");
    button.textContent = "Claimed";
    message("5 ROBUX added to your account.", true);
    changed();
  } catch (error) {
    message(error.message);
    button.disabled = false;
  }
});
try {
  const [user, wallet, project] = await Promise.all([websim?.getUser(), fetch("/api/robux").then((r) => r.json()), websim?.getCurrentProject()]);
  if (user?.username) document.getElementById("sidebar-username").textContent = user.username;
  grantPanel.hidden = wallet.canGrant !== true;
  if (wallet.unlimited) {
    document.querySelector(".robux-page h1").textContent = "Unlimited ROBUX";
    document.querySelector(".robux-intro p").textContent = "Your LARPBLOX ROBUX balance is unlimited for now.";
    if (user?.username?.toLowerCase() !== "stearly") document.getElementById("robux-grid").hidden = true;
    document.querySelector(".robux-rewards").hidden = true;
  }
  for (const button of document.querySelectorAll("[data-reward]")) if (wallet.rewards?.includes(button.dataset.reward)) {
    button.disabled = true;
    button.textContent = "Claimed";
  }
  if (project?.id) document.getElementById("project-like-link").href = `https://websim.com/p/${encodeURIComponent(project.id)}`;
} catch (error) {
  console.warn("Could not load ROBUX page account", error);
}
var resumingOrders = false;
async function resumePendingOrders() {
  if (resumingOrders) return;
  resumingOrders = true;
  try {
    const data = await sharedJson("/api/robux/orders", 45e3, { cache: "no-store" });
    for (const order of data.orders || []) watchOrder(order);
  } catch (error) {
    console.warn("Could not resume ROBUX orders", error);
  } finally {
    resumingOrders = false;
  }
}
var resumeChecks = () => {
  resumePendingOrders();
  for (const order of pending.values()) verify(order);
};
await resumePendingOrders();
window.addEventListener("focus", resumeChecks);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") resumeChecks();
});
