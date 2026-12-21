// larpblox_v8/route-utils.js
var LARPBLOX_ROUTE_ROOT = "/@stearly/larpblox";
function routeSlug(name, id) {
  const label = String(name || "Item").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "") || "Item";
  return `${label}-${id}`;
}
async function resourceRoute(type, resourceId) {
  const response = await fetch(`/api/larpblox/route?kind=${encodeURIComponent(type)}&resource=${encodeURIComponent(resourceId)}`);
  if (!response.ok) return null;
  const route = await response.json();
  return `${LARPBLOX_ROUTE_ROOT}/${type}/${route.ownerId}/${routeSlug(route.title, route.routeId)}`;
}

export {
  resourceRoute
};
