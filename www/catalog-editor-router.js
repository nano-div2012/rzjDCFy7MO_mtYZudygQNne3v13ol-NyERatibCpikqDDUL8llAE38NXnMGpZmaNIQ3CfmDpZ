// larpblox_v8/catalog-editor-router.js
var gearId = new URLSearchParams(location.search).get("item");
if (gearId === "cheezburger") {
  const { startGearEditor } = await import("./gear-editor-QL4VOCZW.js");
  await startGearEditor();
} else {
  await import("./catalog-editor-DQWPDEVZ.js");
}
