import {
  maskChatTerms
} from "./chunk-PEZRJA5C.js";
import {
  startWebPresence
} from "./chunk-KZIC3FPX.js";
import {
  setProfileIcon
} from "./chunk-G2E2KC3K.js";
import "./chunk-ELAC3O5B.js";
import "./chunk-HPZGZVXU.js";
import "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/forums.js
var $ = (id) => document.getElementById(id);
var host = (() => {
  try {
    return window.parent !== window ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var signedIn = false;
var currentId = null;
var page = 0;
var commentPage = 0;
var attachments = [];
var previewUrls = [];
var postData = null;
async function api(path, options = {}) {
  const response = await fetch(path, { cache: "no-store", ...options, headers: { ...options.body ? { "content-type": "application/json" } : {}, ...options.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Could not load Forums. Please try again.");
  return data;
}
var send = (path, body) => api(path, { method: "POST", body: JSON.stringify(body) });
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== void 0) node.textContent = maskChatTerms(text);
  return node;
}
function author(item) {
  const row = element("div", "forum-author");
  const profile = element("a", "", "@" + item.username);
  profile.href = "./profile.html?user=" + encodeURIComponent(item.username);
  const avatarLink = element("a");
  avatarLink.href = profile.href;
  const avatar = element("img");
  avatar.alt = "";
  setProfileIcon(avatar, item.username);
  avatarLink.append(avatar);
  const time = element("time");
  time.dateTime = item.createdAt;
  time.textContent = new Date(item.createdAt).toLocaleString();
  row.append(avatarLink, profile, time);
  return row;
}
function threadLink(post, label) {
  const link = element("a", "", label);
  link.href = "./forums.html?post=" + encodeURIComponent(post.id);
  link.addEventListener("click", (event) => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goThread(post.id);
  });
  return link;
}
function goThread(id) {
  if (host) host.navigate("forums", { query: id ? "?post=" + encodeURIComponent(id) : "" });
  else {
    history.pushState({}, "", id ? "?post=" + encodeURIComponent(id) : "./forums.html");
    if (id) openThread(id);
    else loadIndex(true);
  }
}
function postCard(post, detail = false) {
  const card = element("article", "forum-card");
  card.append(author(post));
  const title = element("h2");
  if (detail) title.textContent = maskChatTerms(post.title);
  else title.append(threadLink(post, post.title));
  const body = element("p", "forum-text" + (detail ? "" : " forum-excerpt"), post.content);
  card.append(title, body);
  if (post.images.length) {
    const images = element("div", "forum-attachments");
    for (const url of post.images) {
      const link = element("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      const img = element("img");
      img.src = url;
      img.alt = "Image attached to forum post";
      img.loading = "lazy";
      link.append(img);
      images.append(link);
    }
    card.append(images);
  }
  const actions = element("div", "forum-actions");
  const buttons = [];
  for (const [value, label, asset, count] of [[1, "Like", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAUFBQTExMUFBQTExMWFhYTExMUFBQTExP///8oKCg/Pz9VVVV/f38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC0yr8hAAAAQHRSTlMA/s6xMhJNaYsBCAQDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4QoQRAAAAOxJREFUeNrt1ssSgjAMBdAkTZMC+v+/K/IadYqV3IU6w93n0IS2QHTmzF9ETQekfhDmpADQjQAzIkyAZBBgC9dfZqCEgTwD0oUBnoE+vA1mgMNT9GUFYSCBwDJDlmsQsGUECewgvA/WBbBjEwifJl/r2VTNzMeYaT7cwEuk6KFNWEupr6Kb0nj+3mvRJFvud5i/ra+crvTsF24AOzfPtvFSA3AUyCBQCARSE5BGC4YCBR0iDCgG1D63hwAlEHAUKF8H0Bk4YYARCCgKZBBI9AlgcnAE5A8VMnbZ7xCy+5nMa2jpMWst58//md/MDfeOCA2ge5/IAAAAAElFTkSuQmCC", "likes"], [-1, "Dislike", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAAUFBQTExMWFhYTExMWFhYUFBQTExMTExMjIyM7OztVVVUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASUytEAAAAQHRSTlMA/rQz0A1Qj2wIBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUpdiYwAAAONJREFUeNrtlsESgyAMRCEJC7b//7/1UK1aBGQPtjPsTZ08yCaT6NzQ0C8qaE7h+C2cxSeflaU5Ats3KR8PfyaDk91zHiCnAC8HwJQ1wLcDsi4oCwAJSJ4DlBJoAiQWEFkA/M0eqHCA8vkNgHg7ACxgEhJQy+H+KlgF8LAKIO6PkC8PK4B5CocoH+lFD1HfKMUyatNSQrT+89e9BqQEYN5e2PjXJZQneF3pcgInZZHeRS/kBZxxDqy9HXsvsPQ2WIA6MoVeC5YqWP//WmQBYAHBqD5cxqw9GYIQjfhGqLqhob/QCx0ZCBGzHqKVAAAAAElFTkSuQmCC", "dislikes"]]) {
    const button = element("button");
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", String(post.myVote === value));
    const icon = element("img");
    icon.src = asset;
    icon.alt = "";
    const total = element("span", "", String(post[count]));
    button.append(icon, total);
    buttons.push({ button, total, value, count });
    button.addEventListener("click", async () => {
      if (!signedIn) {
        $("forum-status").textContent = "Sign in to like or dislike posts.";
        return;
      }
      buttons.forEach((item) => item.button.disabled = true);
      try {
        const result = await send("/api/forums/" + post.id + "/vote", { value: post.myVote === value ? 0 : value });
        Object.assign(post, result);
        buttons.forEach((item) => {
          item.total.textContent = post[item.count];
          item.button.setAttribute("aria-pressed", String(post.myVote === item.value));
        });
        $("forum-status").textContent = "";
      } catch (error) {
        $("forum-status").textContent = error.message;
      } finally {
        buttons.forEach((item) => item.button.disabled = false);
      }
    });
    actions.append(button);
  }
  actions.append(threadLink(post, post.commentCount + (post.commentCount === 1 ? " comment" : " comments")));
  card.append(actions);
  return card;
}
async function loadIndex(reset = false) {
  currentId = null;
  $("forum-index").hidden = false;
  $("forum-detail").hidden = true;
  if (reset) {
    page = 0;
    $("forum-list").replaceChildren(element("p", "forum-empty", "Loading posts\u2026"));
  }
  $("forum-more").disabled = true;
  try {
    const result = await api("/api/forums?page=" + page);
    signedIn = result.signedIn;
    if (reset) $("forum-list").replaceChildren();
    if (reset && !result.posts.length) $("forum-list").append(element("p", "forum-empty", "No forum posts yet. Start a discussion!"));
    for (const post of result.posts) $("forum-list").append(postCard(post));
    $("forum-more").hidden = !result.hasMore;
    $("forum-status").textContent = "";
  } catch (error) {
    $("forum-status").textContent = error.message;
    if (reset) $("forum-list").replaceChildren();
    else page = Math.max(0, page - 1);
  } finally {
    $("forum-more").disabled = false;
  }
}
function commentRow(comment) {
  const row = element("article", "forum-comment");
  row.append(author(comment), element("p", "forum-text", comment.content));
  return row;
}
async function loadComments(reset = false) {
  const id = currentId;
  if (reset) {
    commentPage = 0;
    $("forum-comments-list").replaceChildren();
  }
  $("forum-comments-more").disabled = true;
  try {
    const result = await api("/api/forums/" + id + "/comments?page=" + commentPage);
    if (id !== currentId) return;
    if (reset && !result.comments.length) {
      const empty = element("p", "forum-empty", "No comments yet.");
      empty.id = "forum-no-comments";
      $("forum-comments-list").append(empty);
    }
    for (const comment of result.comments) $("forum-comments-list").append(commentRow(comment));
    $("forum-comments-more").hidden = !result.hasMore;
  } catch (error) {
    $("forum-comment-status").textContent = error.message;
    if (!reset) commentPage = Math.max(0, commentPage - 1);
  } finally {
    $("forum-comments-more").disabled = false;
  }
}
async function openThread(id) {
  currentId = id;
  $("forum-index").hidden = true;
  $("forum-detail").hidden = false;
  $("forum-post").replaceChildren();
  $("forum-comments-list").replaceChildren();
  try {
    const result = await api("/api/forums/" + encodeURIComponent(id));
    if (id !== currentId) return;
    signedIn = result.signedIn;
    postData = result.post;
    $("forum-post").append(postCard(postData, true));
    $("forum-comment-count").textContent = postData.commentCount;
    $("forum-comment").disabled = !signedIn;
    $("forum-comment-form").querySelector("button").disabled = !signedIn;
    $("forum-comment").placeholder = signedIn ? "Write a comment\u2026" : "Sign in to leave a comment.";
    $("forum-status").textContent = "";
    await loadComments(true);
  } catch (error) {
    $("forum-status").textContent = error.message;
  }
}
function renderAttachments() {
  previewUrls.forEach((url) => URL.revokeObjectURL(url));
  previewUrls = [];
  $("forum-image-preview").replaceChildren();
  attachments.forEach((file, index) => {
    const figure = element("figure");
    const img = element("img");
    const url = URL.createObjectURL(file);
    previewUrls.push(url);
    img.src = url;
    img.alt = file.name;
    const remove = element("button", "", "\xD7");
    remove.type = "button";
    remove.setAttribute("aria-label", "Remove image " + (index + 1));
    remove.addEventListener("click", () => {
      attachments.splice(index, 1);
      renderAttachments();
    });
    figure.append(img, remove);
    $("forum-image-preview").append(figure);
  });
}
$("forum-images").addEventListener("change", (event) => {
  const files = [...event.target.files];
  event.target.value = "";
  if (files.some((file) => !["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) || files.length + attachments.length > 4) {
    $("forum-compose-status").textContent = "Choose up to 4 PNG, JPEG, or WebP images, no larger than 5 MB each.";
    return;
  }
  attachments.push(...files);
  $("forum-compose-status").textContent = "";
  renderAttachments();
});
$("forum-new").addEventListener("click", () => {
  if (!signedIn) {
    $("forum-status").textContent = "Sign in to create a forum post.";
    return;
  }
  $("forum-compose").hidden = false;
  $("forum-new").hidden = true;
  $("forum-title").focus();
});
$("forum-cancel").addEventListener("click", () => {
  $("forum-compose").hidden = true;
  $("forum-new").hidden = false;
});
$("forum-compose").addEventListener("submit", async (event) => {
  event.preventDefault();
  const controls = [...event.currentTarget.querySelectorAll("button,input,textarea")];
  controls.forEach((control) => control.disabled = true);
  $("forum-compose-status").textContent = attachments.length ? "Uploading images\u2026" : "Posting\u2026";
  try {
    const images = [];
    for (const file of attachments) {
      const image = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read image."));
        reader.readAsDataURL(file);
      });
      images.push((await send("/api/forums/image", { image })).imageUrl);
    }
    const result = await send("/api/forums", { title: $("forum-title").value, content: $("forum-content").value, images });
    $("forum-compose").reset();
    attachments = [];
    renderAttachments();
    $("forum-compose").hidden = true;
    $("forum-new").hidden = false;
    $("forum-compose-status").textContent = "";
    goThread(result.id);
  } catch (error) {
    $("forum-compose-status").textContent = error.message;
  } finally {
    controls.forEach((control) => control.disabled = false);
  }
});
$("forum-comment-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = currentId;
  const button = event.currentTarget.querySelector("button");
  button.disabled = true;
  try {
    const result = await send("/api/forums/" + id + "/comments", { content: $("forum-comment").value });
    if (id !== currentId) return;
    $("forum-comment").value = "";
    $("forum-comment-status").textContent = "";
    await openThread(id);
    if ($("forum-comments-more").hidden) $("forum-comments-list").lastElementChild?.scrollIntoView({ block: "nearest" });
  } catch (error) {
    $("forum-comment-status").textContent = error.message;
  } finally {
    button.disabled = !signedIn;
  }
});
$("forum-back").addEventListener("click", () => goThread(null));
$("forum-more").addEventListener("click", () => {
  page++;
  loadIndex();
});
$("forum-comments-more").addEventListener("click", () => {
  commentPage++;
  loadComments();
});
window.addEventListener("popstate", () => {
  const id = new URLSearchParams(location.search).get("post");
  if (id) openThread(id);
  else loadIndex(true);
});
if (host) document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank") return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || !url.pathname.endsWith(".html")) return;
  event.preventDefault();
  const view = url.pathname.split("/").pop().replace(".html", "");
  host.navigate(view === "index" ? "home" : view, { query: url.search });
});
var initialId = new URLSearchParams(location.search).get("post");
if (initialId) await openThread(initialId);
else await loadIndex(true);
if (signedIn) {
  startWebPresence("online");
  try {
    const user = await (host?.websim || window.websim)?.getUser();
    if (user?.username && user.username !== "anonymous") $("sidebar-username").textContent = user.username;
  } catch {
  }
}
