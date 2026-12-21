// larpblox_v8/preview-badges.js
var host = document.getElementById("game-badges");
var gameId = new URLSearchParams(location.search).get("place");
if (host && gameId) {
  fetch("/api/badges?gameId=" + encodeURIComponent(gameId), { cache: "no-store" }).then(async (response) => {
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load badges.");
    return data;
  }).then(({ badges }) => {
    host.replaceChildren();
    if (!badges.length) {
      host.className = "empty-state";
      host.textContent = "This game does not have any obtainable badges.";
      return;
    }
    host.className = "game-badges-list";
    for (const badge of badges) {
      const card = document.createElement("article");
      card.className = "game-badge-card";
      const image = document.createElement("img");
      image.src = badge.imageUrl;
      image.alt = badge.name;
      if (badge.imageUrl === "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAzCAMAAADFEyrOAAAAwFBMVEX////+/v71tgLT5enr/f/////////D3OHIrSnY7PP//1b///+yqD2lpkuzrkrUrx/fshb5zlH74JD97cD+9t/k9vwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgcAsrAAAAQHRSTlMA////l1By//+5Nir/67v///////+iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+A2XMwAAAPtJREFUeNrtlUsWgyAMRTGAIop/97/VFokSQFoGjnr6Bho4F0ggAcaKJKusakSqD3ocsX94i/7/yC8iPEU4QYS1RYwcvfuZvMjDvKzWWpcZ/Nx0KbH5ZNsEXeZaKpWgdcLvCB6UEk7TyKOuGtfaAyQexavIFRZU3qE6YkRCICPCmNE2Jtwsp440NIAmAzu0WxsL2gpAoWnjasmU0s1h7PkYfd0p/CYZTmXypfdEn0E807McwkZHjHE/cVc5RCXu+qCps0HQfusAJq0nROjW+QNQg/0OKjmAkmMsSIaSlDrv+DAx5dd3QCaPRebevquCmxIi6trDTd527HG9AGiQBxqzcK3jAAAAAElFTkSuQmCC") image.className = "badge-default";
      const copy = document.createElement("div");
      copy.className = "game-badge-copy";
      const name = document.createElement("strong");
      name.textContent = badge.name;
      const description = document.createElement("p");
      description.textContent = badge.description;
      const won = document.createElement("div");
      won.className = "badge-won";
      const label = document.createElement("span");
      label.textContent = "Won Ever";
      const count = document.createElement("b");
      count.textContent = Number(badge.wonEver || 0).toLocaleString();
      won.append(label, count);
      copy.append(name, description, won);
      card.append(image, copy);
      host.append(card);
    }
  }).catch((error) => {
    host.className = "empty-state";
    host.textContent = error.message;
  });
}
