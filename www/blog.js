// larpblox_v8/blog.js
var sidebarUsername = document.getElementById("sidebar-username");
try {
  const user = await window.websim?.getUser();
  if (user?.username && user.username !== "anonymous") {
    sidebarUsername.textContent = user.username;
  }
} catch (error) {
  console.warn("Could not load sidebar username", error);
}
