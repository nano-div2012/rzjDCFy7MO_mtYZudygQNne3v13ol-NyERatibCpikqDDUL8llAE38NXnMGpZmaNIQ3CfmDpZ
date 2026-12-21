// larpblox_v8/gamepasses.js
var gameId = new URLSearchParams(location.search).get("place");
var form = document.getElementById("gamepass-form");
var list = document.getElementById("gamepasses-list");
var status = document.getElementById("gamepass-status");
if (gameId) {
  async function loadPasses() {
    const response = await fetch(`/api/gamepasses?gameId=${encodeURIComponent(gameId)}`);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load passes");
    form.hidden = !result.canCreate;
    list.replaceChildren();
    if (!result.passes.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = result.canCreate ? "Create a pass for your game." : "This game does not sell any passes yet.";
      list.append(empty);
      return;
    }
    for (const pass of result.passes) {
      const row = document.createElement("div");
      row.className = "gamepass-row";
      const title = document.createElement("strong");
      title.textContent = pass.name;
      const owner = document.createElement("span");
      owner.textContent = `By @${pass.username}`;
      const buy = document.createElement("button");
      buy.type = "button";
      buy.textContent = pass.owned ? "Owned" : `Buy \xB7 ${pass.price} R$`;
      buy.disabled = pass.owned || result.canCreate;
      buy.addEventListener("click", async () => {
        buy.disabled = true;
        status.textContent = "";
        try {
          const bought = await fetch(`/api/gamepasses/${encodeURIComponent(pass.id)}/buy`, { method: "POST" });
          const data = await bought.json();
          if (!bought.ok) throw new Error(data.error || "Could not buy pass");
          status.textContent = "Pass added to your inventory.";
          await loadPasses();
          window.refreshRobux?.();
        } catch (error) {
          status.textContent = error.message;
          buy.disabled = false;
        }
      });
      row.append(title, owner, buy);
      list.append(row);
    }
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Creating\u2026";
    try {
      const response = await fetch("/api/gamepasses", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gameId, name: form.elements.name.value, price: Number(form.elements.price.value) }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not create pass");
      form.reset();
      status.textContent = "Pass is on sale.";
      await loadPasses();
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
  loadPasses().catch((error) => {
    list.textContent = error.message;
  });
}
