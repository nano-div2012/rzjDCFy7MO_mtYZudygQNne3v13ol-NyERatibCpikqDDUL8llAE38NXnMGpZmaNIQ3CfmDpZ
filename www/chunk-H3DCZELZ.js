// larpblox_v8/item-comments.js
async function mountItemComments(kind, id, host) {
  if (!id || !host) return;
  const section = document.createElement("section");
  section.className = "item-comments";
  section.innerHTML = '<h2>Comments</h2><form class="item-comment-form"><textarea maxlength="500" rows="3" placeholder="Write a comment\u2026" aria-label="Write a comment"></textarea><button type="submit">Comment</button></form><p class="item-comment-status" role="status"></p><div class="item-comment-list"></div>';
  host.append(section);
  const form = section.querySelector("form");
  const textarea = form.querySelector("textarea");
  const status = section.querySelector(".item-comment-status");
  const list = section.querySelector(".item-comment-list");
  const render = (comment) => {
    const article = document.createElement("article");
    article.className = "item-comment";
    const link = document.createElement("a");
    link.className = "item-comment-user";
    link.href = `https://websim.com/@${encodeURIComponent(comment.username)}`;
    const avatar = document.createElement("img");
    avatar.src = `https://images.websim.com/avatar/${encodeURIComponent(comment.username)}`;
    avatar.alt = "";
    const name = document.createElement("strong");
    name.textContent = `@${comment.username}`;
    link.append(avatar, name);
    const body = document.createElement("p");
    body.textContent = comment.body;
    const time = document.createElement("time");
    time.dateTime = comment.created_at;
    time.textContent = new Date(comment.created_at).toLocaleString();
    article.append(link, body, time);
    return article;
  };
  const load = async () => {
    const response = await fetch(`/api/item-comments?kind=${encodeURIComponent(kind)}&id=${encodeURIComponent(id)}`);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not load comments");
    list.replaceChildren(...result.comments.map(render));
    if (!list.children.length) list.textContent = "No comments yet.";
  };
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const body = textarea.value.trim();
    if (!body) return;
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "";
    try {
      const response = await fetch(`/api/item-comments?kind=${encodeURIComponent(kind)}&id=${encodeURIComponent(id)}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ body }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not post comment");
      textarea.value = "";
      await load();
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
  try {
    await load();
  } catch (error) {
    status.textContent = error.message;
  }
}

export {
  mountItemComments
};
