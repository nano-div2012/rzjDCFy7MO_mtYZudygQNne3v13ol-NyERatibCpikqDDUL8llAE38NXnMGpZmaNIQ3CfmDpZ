// larpblox_v8/shared-status.js
var root = window;
try {
  while (root.parent !== root && root.parent.location.origin === location.origin) root = root.parent;
} catch {
}
var shared = root.__larpbloxStatus ||= { requests: /* @__PURE__ */ new Map(), watches: /* @__PURE__ */ new Map() };
function isPageVisible(doc = document) {
  if (doc.hidden) return false;
  try {
    let view = doc.defaultView;
    while (view?.frameElement) {
      if (!view.frameElement.getClientRects().length) return false;
      view = view.parent;
    }
  } catch {
  }
  return true;
}
async function sharedJson(path, ttl = 6e4, options = {}) {
  const key = (options.method || "GET") + ":" + path + ":" + (options.body || "");
  const old = shared.requests.get(key);
  if (old && (old.pending || old.expires > Date.now())) return old.promise;
  const entry = { pending: true, expires: 0 };
  entry.promise = fetch(path, { ...options, signal: options.signal || AbortSignal.timeout(15e3) }).then(async (response) => {
    if (!response.ok) throw new Error("Request failed: " + response.status);
    const data = await response.json();
    entry.expires = Date.now() + ttl;
    return data;
  }).catch((error) => {
    if (shared.requests.get(key) === entry) shared.requests.delete(key);
    throw error;
  }).finally(() => {
    entry.pending = false;
  });
  shared.requests.set(key, entry);
  for (const [id, item] of shared.requests) if (id !== key && !item.pending && item.expires < Date.now()) shared.requests.delete(id);
  return entry.promise;
}
function invalidateSharedStatus(path) {
  for (const key of shared.requests.keys()) if (key.startsWith("GET:" + path + ":")) shared.requests.delete(key);
}
function watchSharedStatus(path, callback, interval = 6e4) {
  let watch = shared.watches.get(path);
  if (!watch) {
    watch = { subscribers: /* @__PURE__ */ new Set(), pending: false };
    watch.tick = async () => {
      if (watch.pending || ![...watch.subscribers].some((s) => isPageVisible(s.document))) return;
      watch.pending = true;
      try {
        const value = await sharedJson(path, interval);
        for (const s of watch.subscribers) if (isPageVisible(s.document)) s.callback(value);
      } catch {
      } finally {
        watch.pending = false;
      }
    };
    watch.timer = root.setInterval(watch.tick, interval);
    shared.watches.set(path, watch);
  }
  const subscriber = { callback, document };
  watch.subscribers.add(subscriber);
  const visible = () => {
    if (isPageVisible()) watch.tick();
  };
  document.addEventListener("visibilitychange", visible);
  const stop = () => {
    document.removeEventListener("visibilitychange", visible);
    watch.subscribers.delete(subscriber);
    if (!watch.subscribers.size) {
      root.clearInterval(watch.timer);
      shared.watches.delete(path);
    }
  };
  window.addEventListener("pagehide", stop, { once: true });
  return stop;
}

export {
  isPageVisible,
  sharedJson,
  invalidateSharedStatus,
  watchSharedStatus
};
