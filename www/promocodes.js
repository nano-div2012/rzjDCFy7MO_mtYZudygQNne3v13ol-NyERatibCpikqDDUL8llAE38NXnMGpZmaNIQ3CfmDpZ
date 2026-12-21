// larpblox_v8/promocodes.js
var form = document.getElementById("promo-form");
var codeInput = document.getElementById("promo-code");
var result = document.getElementById("promo-result");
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
Promise.resolve(host?.userPromise || (host?.websim || window.websim)?.getUser()).then((user) => {
  if (user?.username && user.username !== "anonymous") {
    const label = document.getElementById("sidebar-username");
    if (label) label.textContent = user.username;
  }
}).catch((error) => console.warn("Could not load account name", error));
function showResult(message, success = false) {
  result.classList.toggle("success", success);
  const icon = success ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAUFBQTExMUFBQTExMWFhYTExMUFBQTExP///8oKCg/Pz9VVVV/f38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC0yr8hAAAAQHRSTlMA/s6xMhJNaYsBCAQDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4QoQRAAAAOxJREFUeNrt1ssSgjAMBdAkTZMC+v+/K/IadYqV3IU6w93n0IS2QHTmzF9ETQekfhDmpADQjQAzIkyAZBBgC9dfZqCEgTwD0oUBnoE+vA1mgMNT9GUFYSCBwDJDlmsQsGUECewgvA/WBbBjEwifJl/r2VTNzMeYaT7cwEuk6KFNWEupr6Kb0nj+3mvRJFvud5i/ra+crvTsF24AOzfPtvFSA3AUyCBQCARSE5BGC4YCBR0iDCgG1D63hwAlEHAUKF8H0Bk4YYARCCgKZBBI9AlgcnAE5A8VMnbZ7xCy+5nMa2jpMWst58//md/MDfeOCA2ge5/IAAAAAElFTkSuQmCC" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAUFBQTExMWFhYTExMWFhYUFBQTExMTExMjIyM7OztVVVUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASUytEAAAAQHRSTlMA/rQz0A1Qj2wIBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUpdiYwAAAONJREFUeNrtlsESgyAMRCEJC7b//7/1UK1aBGQPtjPsTZ08yCaT6NzQ0C8qaE7h+C2cxSeflaU5Ats3KR8PfyaDk91zHiCnAC8HwJQ1wLcDsi4oCwAJSJ4DlBJoAiQWEFkA/M0eqHCA8vkNgHg7ACxgEhJQy+H+KlgF8LAKIO6PkC8PK4B5CocoH+lFD1HfKMUyatNSQrT+89e9BqQEYN5e2PjXJZQneF3pcgInZZHeRS/kBZxxDqy9HXsvsPQ2WIA6MoVeC5YqWP//WmQBYAHBqD5cxqw9GYIQjfhGqLqhob/QCx0ZCBGzHqKVAAAAAElFTkSuQmCC";
  const label = success ? "Thumbs up" : "Thumbs down";
  result.innerHTML = `<span class="promo-result-icon"><img src="./${icon}" alt="${label}"></span><span>${message}</span>`;
  result.hidden = false;
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const code = codeInput.value.trim();
  if (!code) return;
  const button = form.querySelector("button");
  button.disabled = true;
  try {
    const response = await fetch("/api/promocodes/redeem", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code })
    });
    const data = await response.json();
    if (response.ok && data.success) {
      const reward = [data.itemName, data.amount ? `${data.amount} ROBUX` : null].filter(Boolean).join(" and ");
      showResult(reward ? `Successfully redeemed ${reward}!` : "Successfully redeemed!", true);
      if (data.code === "1000VISITSYAY") {
        codeInput.disabled = true;
        button.disabled = true;
      }
      window.refreshRobux?.();
      if (data.amount) new BroadcastChannel("larpblox-wallet").postMessage("refresh");
    } else showResult(data.error || "Invalid promo code.");
  } catch {
    showResult("Could not redeem this code. Please try again.");
  } finally {
    button.disabled = codeInput.disabled;
  }
});
