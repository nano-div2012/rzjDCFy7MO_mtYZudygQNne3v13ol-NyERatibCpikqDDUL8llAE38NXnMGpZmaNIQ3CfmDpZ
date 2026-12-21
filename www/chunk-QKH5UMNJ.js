// larpblox_v8/moderation-page.js
function showAccountModerationPage(targetDocument, data) {
  const existingPage = targetDocument.body.querySelector(".account-moderation-page");
  if (existingPage) return existingPage;
  const ban = data?.ban || {};
  const permanent = !ban.expiresAt;
  const reviewDate = ban.createdAt ? new Date(ban.createdAt).toLocaleString() : (/* @__PURE__ */ new Date()).toLocaleString();
  const reason = String(ban.reason || "Your account was banned for violating the LARPBLOX Terms of Service.");
  if (!targetDocument.head.querySelector("[data-moderation-page-style]")) {
    const stylesheet = targetDocument.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "./moderation-page.css";
    stylesheet.dataset.moderationPageStyle = "";
    targetDocument.head.append(stylesheet);
  }
  const page = targetDocument.createElement("main");
  page.className = "account-moderation-page";
  page.setAttribute("aria-labelledby", "account-moderation-title");
  const title = targetDocument.createElement("h1");
  title.id = "account-moderation-title";
  title.textContent = permanent ? "Account Deleted" : "Banned For 3 Days";
  const explanation = targetDocument.createElement("p");
  explanation.textContent = permanent ? "Our content moderators have determined that your behavior on LARPBLOX has been in violation of our Terms of Service." : "Our content moderators have temporarily suspended your LARPBLOX account for violating our Terms of Service.";
  const reviewed = targetDocument.createElement("p");
  reviewed.className = "account-moderation-reviewed";
  reviewed.textContent = `Reviewed: ${reviewDate}`;
  const note = targetDocument.createElement("p");
  note.className = "account-moderation-note";
  const reasonLine = targetDocument.createElement("p");
  reasonLine.className = "account-moderation-reason";
  reasonLine.append(targetDocument.createTextNode("Reason: "), targetDocument.createTextNode(reason));
  const noteLabel = targetDocument.createElement("strong");
  noteLabel.textContent = "Moderator Note: ";
  note.append(noteLabel, targetDocument.createTextNode(ban.moderatorNote || reason));
  const end = targetDocument.createElement("p");
  if (permanent) end.textContent = "Your account has been terminated.";
  else {
    end.className = "account-moderation-countdown";
    const updateCountdown = () => {
      const remaining = Math.max(0, ban.expiresAt - Date.now());
      const days = Math.floor(remaining / 864e5);
      const hours = Math.floor(remaining % 864e5 / 36e5);
      const minutes = Math.floor(remaining % 36e5 / 6e4);
      const seconds = Math.floor(remaining % 6e4 / 1e3);
      end.textContent = `Time remaining: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
      if (!remaining) targetDocument.defaultView.clearInterval(timer);
    };
    const timer = targetDocument.defaultView.setInterval(updateCountdown, 1e3);
    updateCountdown();
  }
  page.append(title, explanation, reviewed, reasonLine, note, end);
  targetDocument.title = permanent ? "Account Deleted" : "Banned For 3 Days";
  targetDocument.documentElement.classList.add("account-moderation-locked");
  targetDocument.body.className = "";
  targetDocument.body.replaceChildren(page);
  return page;
}

export {
  showAccountModerationPage
};
