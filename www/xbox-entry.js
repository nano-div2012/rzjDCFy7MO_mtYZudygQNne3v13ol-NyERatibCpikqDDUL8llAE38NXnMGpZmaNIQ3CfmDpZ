// larpblox_v8/xbox-entry.js
var launcherButton = document.getElementById("xbox-launcher-button");
var launcherConfirm = document.getElementById("xbox-launcher-confirm");
var launcherNo = document.getElementById("xbox-launcher-no");
var launcherYes = document.getElementById("xbox-launcher-yes");
var launcherPress = new Audio("./01. Button Press.mp3");
function playLauncherPress() {
  launcherPress.currentTime = 0;
  launcherPress.play().catch(() => {
  });
}
launcherButton.addEventListener("click", () => {
  playLauncherPress();
  launcherConfirm.showModal();
});
launcherNo.addEventListener("click", () => {
  playLauncherPress();
  launcherConfirm.close();
});
launcherYes.addEventListener("click", () => {
  playLauncherPress();
  launcherConfirm.close();
  launcherButton.blur();
  setTimeout(() => {
    window.__larpbloxHost.navigate("xbox");
  }, 120);
});
launcherConfirm.addEventListener("click", (event) => {
  if (event.target === launcherConfirm) launcherConfirm.close();
});
