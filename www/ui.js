import "./chunk-5Q66VIUZ.js";
import {
  maskChatTerms
} from "./chunk-PEZRJA5C.js";
import {
  fallbackFriendAvatar,
  renderFriendAvatar
} from "./chunk-ELAC3O5B.js";
import "./chunk-HPZGZVXU.js";
import "./chunk-BBEVJAKD.js";
import "./chunk-F6VRFQJT.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/game-settings.js
var STORAGE_KEY = "larpblox-game-settings-v1";
var DEFAULTS = { graphicsMode: "automatic", graphicsQuality: 5, sensitivity: 4, volume: 8, shiftLockEnabled: false };
var level = (value, fallback, min = 1) => Number.isInteger(value) && value >= min && value <= 10 ? value : fallback;
function gameVolumeGain(volume) {
  const normalized = Math.max(0, Math.min(10, Number(volume) || 0)) / 10;
  return Math.sqrt(normalized);
}
function loadGameSettings() {
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch {
  }
  return {
    graphicsMode: stored.graphicsMode === "manual" ? "manual" : "automatic",
    graphicsQuality: level(stored.graphicsQuality, DEFAULTS.graphicsQuality),
    sensitivity: level(stored.sensitivity, DEFAULTS.sensitivity),
    volume: level(stored.volume, DEFAULTS.volume, 0),
    shiftLockEnabled: stored.shiftLockEnabled === true
  };
}
function saveGameSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
  }
}

// larpblox_v8/twemoji-assets.js
var TWEMOJI_ASSET_NAMES = /* @__PURE__ */ new Set([
  "1f600",
  "1f603",
  "1f604",
  "1f601",
  "1f606",
  "1f605",
  "1f602",
  "1f923",
  "1f972",
  "1f60a",
  "1f642",
  "1f643",
  "1f609",
  "1f60c",
  "1f60d",
  "1f970",
  "1f618",
  "1f60b",
  "1f61b",
  "1f61c",
  "1f92a",
  "1f61d",
  "1f911",
  "1f917",
  "1f92d",
  "1f92b",
  "1f914",
  "1f928",
  "1f610",
  "1f611",
  "1f636",
  "1f60f",
  "1f612",
  "1f644",
  "1f62c",
  "1fae0",
  "1f634",
  "1f635",
  "1f92f",
  "1f973",
  "1f929",
  "1f60e",
  "1f913",
  "1f9d0",
  "1f615",
  "1f61f",
  "1f641",
  "1f62e",
  "1f62f",
  "1f632",
  "1f633",
  "1f97a",
  "1f628",
  "1f630",
  "1f622",
  "1f62d",
  "1f631",
  "1f629",
  "1f62b",
  "1f624",
  "1f621",
  "1f620",
  "1f92c",
  "1f608",
  "1f480",
  "1f4a9",
  "1f921",
  "1f47b",
  "1f916",
  "1f383",
  "1f44d",
  "1f44e",
  "1f44f",
  "1f64c",
  "1f64f",
  "1f4aa",
  "1f44b",
  "1f91d",
  "270c",
  "1f91e",
  "1f44c",
  "2764",
  "1f494",
  "1f495",
  "1f496",
  "1f4af",
  "1f525",
  "2728",
  "2b50",
  "1f31f",
  "1f389",
  "1f680",
  "1f436",
  "1f431",
  "1f438",
  "1f435",
  "1f984",
  "1f937",
  "1f926",
  "1faf6"
]);

// larpblox_v8/game-chat-emoji.js
function unicodeProperty(name) {
  try {
    return new RegExp(`\\p{${name}}`, "u");
  } catch {
    return null;
  }
}
var emojiPresentation = unicodeProperty("Emoji_Presentation");
var extendedPictographic = unicodeProperty("Extended_Pictographic");
var regionalIndicator = unicodeProperty("Regional_Indicator");
var variationSelector = "\uFE0F";
var textVariationSelector = "\uFE0E";
var keycap = "\u20E3";
var emojiFallback = /[\u{1f000}-\u{1faff}]/u;
var regionalIndicatorFallback = /[\u{1f1e6}-\u{1f1ff}]/u;
var emojiPresentationFallback = /[\u231a-\u231b\u23e9-\u23ec\u23f0\u23f3\u25fd-\u25fe\u2614-\u2615\u2648-\u2653\u267f\u2693\u26a1\u26aa-\u26ab\u26bd-\u26be\u26c4-\u26c5\u26ce\u26d4\u26ea\u26f2-\u26f3\u26f5\u26fa\u26fd\u2705\u270a-\u270b\u2728\u274c\u274e\u2753-\u2755\u2757\u2795-\u2797\u27b0\u27bf\u2b1b-\u2b1c\u2b50\u2b55]/u;
function codepointName(value) {
  return [...value].map((character) => character.codePointAt(0).toString(16)).join("-");
}
function matches(pattern, value) {
  return Boolean(pattern?.test(value));
}
function isEmojiCluster(value) {
  if (value.includes(textVariationSelector)) return false;
  const regionalCount = [...value].filter(
    (character) => matches(regionalIndicator, character) || regionalIndicatorFallback.test(character)
  ).length;
  return matches(emojiPresentation, value) || !emojiPresentation && (emojiFallback.test(value) || emojiPresentationFallback.test(value)) || matches(extendedPictographic, value) && value.includes(variationSelector) || !extendedPictographic && value.includes(variationSelector) || value.includes(keycap) || regionalCount === 2;
}
function assetNameFor(value) {
  const exactName = codepointName(value);
  if (TWEMOJI_ASSET_NAMES.has(exactName)) return exactName;
  const withoutEmojiSelectors = codepointName(value.replaceAll(variationSelector, ""));
  return TWEMOJI_ASSET_NAMES.has(withoutEmojiSelectors) ? withoutEmojiSelectors : null;
}
function graphemes(value) {
  if (typeof Intl.Segmenter === "function") {
    try {
      return [...new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(value)].map((part) => part.segment);
    } catch {
    }
  }
  const result = [];
  for (const character of value) {
    const codepoint = character.codePointAt(0);
    const previous = result[result.length - 1];
    const joinsPrevious = previous && (previous.endsWith("\u200D") || character === "\u200D" || codepoint >= 127995 && codepoint <= 127999 || codepoint >= 65024 && codepoint <= 65039 || codepoint >= 917536 && codepoint <= 917631 || codepoint >= 768 && codepoint <= 879 || codepoint === 8419 || codepoint >= 127462 && codepoint <= 127487 && [...previous].filter((part) => {
      const partCodepoint = part.codePointAt(0);
      return partCodepoint >= 127462 && partCodepoint <= 127487;
    }).length === 1);
    if (joinsPrevious) result[result.length - 1] += character;
    else result.push(character);
  }
  return result;
}
function renderGameChatText(container, value) {
  container.replaceChildren();
  const fragment = document.createDocumentFragment();
  for (const part of graphemes(String(value ?? ""))) {
    if (!isEmojiCluster(part)) {
      fragment.append(document.createTextNode(part));
      continue;
    }
    const assetName = assetNameFor(part);
    if (!assetName) {
      fragment.append(document.createTextNode("##"));
      continue;
    }
    const image = document.createElement("img");
    image.className = "game-twemoji";
    image.src = `./assets/twemoji/svg/${assetName}.svg`;
    image.alt = part;
    image.draggable = false;
    image.addEventListener("error", () => image.replaceWith(document.createTextNode("##")), { once: true });
    fragment.append(image);
  }
  container.append(fragment);
}

// larpblox_v8/r6-dances.js
import * as THREE2 from "three";

// larpblox_v8/r6-emote-retarget.js
import * as THREE from "three";
var joints = {
  // Original root/neck C0 = [-1,0,0; 0,0,1; 0,1,0]. After the
  // facing conversion this is Rx(-90), NOT the bone's Rx(+90) bind frame.
  Torso_00: { source: "Torso", position: [0, 0, 0], axis: "x", angle: -Math.PI / 2 },
  Head_01: { source: "Head", position: [0, 1, 0], axis: "x", angle: -Math.PI / 2 },
  "Left Arm_02": { source: "Left Arm", position: [1, 0.5, 0], axis: "y", angle: Math.PI / 2 },
  "Right Arm_03": { source: "Right Arm", position: [-1, 0.5, 0], axis: "y", angle: -Math.PI / 2 },
  "Left Leg_04": { source: "Left Leg", position: [1, -1, 0], axis: "y", angle: Math.PI / 2 },
  "Right Leg_05": { source: "Right Leg", position: [-1, -1, 0], axis: "y", angle: -Math.PI / 2 }
};

// larpblox_v8/r6-dances.js
var DANCE_GROUPS = Object.freeze({
  dance: ["182435998", "182491037", "182491065"],
  dance2: ["182436842", "182491248", "182491277"],
  dance3: ["182436935", "182491368", "182491423"]
});
var EMOTE_IDS = /* @__PURE__ */ new Set([
  ...Object.values(DANCE_GROUPS).flat(),
  "128777973",
  "128853357"
]);
function chooseR6DanceId(command) {
  const options = DANCE_GROUPS[command];
  return options ? options[Math.floor(Math.random() * options.length)] : null;
}
function chooseR6EmoteId(command) {
  if (command === "wave") return "128777973";
  if (command === "point") return "128853357";
  return chooseR6DanceId(command);
}

// larpblox_v8/ui.js
var menuButton = document.getElementById("menu-button");
var chatButton = document.getElementById("chat-button");
var chatIcon = document.getElementById("chat-icon");
var menuIcon = menuButton.querySelector("img");
var is2020Era = () => document.getElementById("game").classList.contains("era-2020");
function syncEraIcons() {
  if (!is2020Era()) return;
  menuIcon.src = menuButton.getAttribute("aria-expanded") === "true" ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEX+/v4AAAD+/v7+/v7+/v7+/v7+/v7+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADud/c6AAAAQHRSTlP+AA/JUY+/LQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN+LLfAAAAQJJREFUeNrVl8ESwjAIRIFA/f8/tlpN2upo4F10j5nZN0kbNiDaZR5Lk69qS7gNl3R7SEJhJ0DOvkdsAGuSVrMBuEhJlyfApCjbAJX9j1OsgJCy4gYwAbIVEAQQKmgD6xbEGcAlGCBkYYBFGgNA++/KzXxm7VORnUpsK/7JS+f6EjKP8FCf38CB0PpSCtAJbaxkjtAJwz95hLGFO2Hnt0RSdUIzVdVkdu9NFf+BUPK/I2Sz+0zIZ/+RAN6+sh8D6BHoR6S/kV4kepVxMdFyxoGCIw2HKo51/LDwp+3fhFsc3GThNg83mrjVxc02b/fxwMFHHjx08bGPD5589OXDd338vwIUJwUNzRaTtQAAAABJRU5ErkJggg==" : "assets/2020-ui/RobloxButton.png";
  chatIcon.src = chatButton.getAttribute("aria-expanded") === "true" ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAwFBMVEX+/v4AAAD////+/v7+/v7+/v7////+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABl8AnUAAAAQHRSTlP+ACBzu4wQ3wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYzNmwwAAAI9JREFUeNrt1skOgCAMBNBxWvD//9iDCS6gThONS5xzX1hTQBcMng2yeY86bmwCOjaTWAPDbmwNDuonAbG+iBEQQjgDrgCfgDQAkAswDaQCXANegFaPPgpQAbbvG88D4Sl9AfzbevW28hpw+6LDTcCigEGQuiBgEMzbvT4hHSyfrOMTWD2K+y3YU37P10HKAAtvBChcK99KAAAAAElFTkSuQmCC" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAwFBMVEUAAAD+/v7////+/v7+/v7+/v7+/v7////+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC9FN5EAAAAQHRSTlMA/iKzc9+OEE8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGN3e2AAAALVJREFUeNrtlkkOgCAMRekI9z+xsjApg7QmuiF2ZeQ/+qmkNaW9IjMJjEGMUzkS3IZOEK7vy2QBS92JJ3rKd15rch70vDqedut42lkX5NzR2iVPXyXUJEC35gDZ5FP/K6kRERQfKMZTwFH1LQaI3Byjuh5lfjHkPeCxpR2Av6xfl1W+Ad49Az4F2iYQAMg0ywjQNLsI0HTTANA2Yx/oxoEHZOrGwRLAosPIAi8IUxwQ0rzZ/8UBWCcC5fT3r6IAAAAASUVORK5CYII=";
  backpackIcon.src = backpackButton.getAttribute("aria-expanded") === "true" ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEX+/v4AAAD+/v7+/v7+/v7+/v7+/v7+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADud/c6AAAAQHRSTlP+AA/JUY+/LQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN+LLfAAAAQJJREFUeNrVl8ESwjAIRIFA/f8/tlpN2upo4F10j5nZN0kbNiDaZR5Lk69qS7gNl3R7SEJhJ0DOvkdsAGuSVrMBuEhJlyfApCjbAJX9j1OsgJCy4gYwAbIVEAQQKmgD6xbEGcAlGCBkYYBFGgNA++/KzXxm7VORnUpsK/7JS+f6EjKP8FCf38CB0PpSCtAJbaxkjtAJwz95hLGFO2Hnt0RSdUIzVdVkdu9NFf+BUPK/I2Sz+0zIZ/+RAN6+sh8D6BHoR6S/kV4kepVxMdFyxoGCIw2HKo51/LDwp+3fhFsc3GThNg83mrjVxc02b/fxwMFHHjx08bGPD5589OXDd338vwIUJwUNzRaTtQAAAABJRU5ErkJggg==" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAD+/v79/f3+/v7+/v7+/v7+/v7+/v79/f0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADO9m50AAAAQHRSTlMA/SwRT82RbrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZugeQAAAQ9JREFUeNrtltEOwyAIRZWLwP9/8ZbOOczmivZlSzxPbaK3ReBiSpvN5gSoVBQr+6nkRqGF71t22Pw/4L6LcEB3rSUBeT7LqgBV5gXALLlDmDGx3fIHLCzBeQCvJHAhmZSH0LUIgjFAxwKhpoB8+N0almDiDJUdOnGKKOMQCibb+E2ArmUxlsf/F0ArxOJopXiaBm5rfdGguUPhaB9YIm1QsmA/uHW+qw1e+RuvIqLuMN1bCQqgF8AWCAvYuYAFC4n68U5RY22lrHDDTZrTllNjBml1L1AD1eeUEO9ney0+bgjxwTI2xeBNBzISkOB4pmujsXOVLgBOYYhVzNeBifLkVe/I4mOuHXncF+/Nb3MDKGMIDXXX5CkAAAAASUVORK5CYII=";
}
var backpackButton = document.getElementById("backpack-button");
var backpackIcon = backpackButton.querySelector("img");
document.addEventListener("game:era-loaded", syncEraIcons);
syncEraIcons();
var menuPanel = document.getElementById("menu-panel");
var chatPanel = document.getElementById("chat-panel");
var backpackPanel = document.getElementById("backpack-panel");
var backpackSearch = document.getElementById("backpack-search");
var chatInput = document.getElementById("chat-input");
var chatForm = document.getElementById("chat-form");
var quickChatPanel = document.getElementById("quick-chat");
var quickChatPhrases = {
  hello: "Hello!",
  thanks: "Thanks!",
  goodGame: "Good game!",
  help: "Please help!",
  follow: "Follow me!",
  yes: "Yes!",
  no: "No!"
};
var chatMessages = document.getElementById("chat-messages");
var playerRows = document.getElementById("player-rows");
var playerList = document.getElementById("player-list");
var menuPlayerRows = document.getElementById("menu-player-rows");
var playerActionMenu = document.getElementById("player-action-menu");
var friendNotifications = document.getElementById("game-friend-notifications");
var hudUsername = document.getElementById("hud-username");
var sessionReplacedBanner = document.getElementById("session-replaced");
var sessionFailedBanner = document.getElementById("session-failed");
var connectionStatus = document.getElementById("connection-status");
var connectionStatusText = document.getElementById("connection-status-text");
var connectionServersLink = document.getElementById("connection-servers-link");
var menuWindow = menuPanel.querySelector(".menu-window");
var menuConfirm = document.getElementById("menu-confirm");
var menuConfirmTitle = document.getElementById("menu-confirm-title");
var menuConfirmYes = document.getElementById("menu-confirm-yes");
var menuConfirmNo = document.getElementById("menu-confirm-no");
var cameraModeValue = document.getElementById("camera-mode-value");
var shiftLockValue = document.getElementById("shift-lock-value");
var fullscreenValue = document.getElementById("fullscreen-value");
var graphicsModeValue = document.getElementById("graphics-mode-value");
var settingsPage = document.querySelector('[data-menu-page="settings"]');
var gameSettings = loadGameSettings();
var recordVideoButton = document.getElementById("record-video-button");
var recordVideoError = document.getElementById("record-video-error");
var recordIndicatorButton = document.getElementById("record-indicator-button");
var recordedNotification = document.getElementById("video-recorded-notification");
var gameRecorder = null;
var recordingStarting = false;
var recordingStream = null;
var recordingOutputStream = null;
var recordingChunks = [];
var gameElement = document.getElementById("game");
gameElement.querySelectorAll(".legacy-leaderboard").forEach((element) => element.remove());
var recordingNoticeTimer = 0;
var recordingNoticeOutTimer = 0;
var firstPersonSetting = false;
var volumePreview;
var MENU_ANIMATION_MS = 360;
var placeOwnerUsername = "stearly";
document.addEventListener("game:metadata", (event) => {
  if (event.detail?.publisher && event.detail.publisher !== "Studio Playtest") {
    placeOwnerUsername = event.detail.publisher.toLowerCase();
    renderPlayers();
  }
});
var host = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin ? window.parent.__larpbloxHost : null;
  } catch {
    return null;
  }
})();
var getSocketApi = () => host?.WebsimSocket || window.WebsimSocket;
var isStudioPlaytest = new URLSearchParams(window.location.search).has("studio");
var username = "Guest";
var isGuest = true;
var guestIdentity = (() => {
  try {
    const saved = localStorage.getItem("larpblox-guest-identity");
    if (saved && /^[0-9a-f-]{36}$/i.test(saved)) return saved;
    const id = crypto.randomUUID();
    localStorage.setItem("larpblox-guest-identity", id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
})();
var myUserId = null;
var selectedPlayerId = null;
var friendshipLoaded = false;
var friendPollTimer = 0;
var friendFetchQueue = Promise.resolve();
var friendData = { friends: [], requests: [], sent: [] };
var friendStatuses = /* @__PURE__ */ new Map();
var activeFriendNotice = null;
var friendNoticeQueue = [];
var locallyRequestedFriends = /* @__PURE__ */ new Set();
var menuOpen = false;
var menuCloseTimer = 0;
var confirmationKind = null;
var confirmationTrigger = null;
var chatRevealTimer = 0;
var chatHoverTimer = 0;
var chatBackgroundTimer = 0;
var chatTextTimer = 0;
var chatDraft = "";
var CHAT_BACKGROUND_IDLE_MS = 8e3;
var CHAT_TEXT_IDLE_MS = 13e3;
var CHAT_HOVER_DELAY_MS = 2e3;
var chatHasHover = window.matchMedia("(hover: hover)").matches;
var myConnectionId = null;
var socket = null;
var currentServerId = null;
var joiningRoom = false;
var connectionGeneration = 0;
var sessionTerminated = false;
var connectionReady = false;
var rosterRequestPending = false;
var initialStatePending = false;
var latestLocalState = null;
var lastSentState = null;
var leaveSent = false;
var rejoinRequested = false;
var reconnectTimer = 0;
var pendingChatTimer = 0;
var pendingChats = [];
var pendingStudioSettings = /* @__PURE__ */ new Map();
var pendingChatMessages = /* @__PURE__ */ new Map();
var CHAT_BURST_LIMIT = 5;
var CHAT_BURST_WINDOW_MS = 5e3;
var CHAT_COOLDOWN_MS = 5e3;
var chatBurstTimes = [];
var chatCooldownUntil = 0;
var chatCooldownTimer = 0;
var chatCooldownLine = null;
var players = /* @__PURE__ */ new Map();
document.addEventListener("game:update-required", () => {
  leaveGameRoom();
  sessionTerminated = true;
  window.gameSessionTerminated = true;
  connectionReady = false;
  window.gameMultiplayerReady = false;
  window.gameServerSession = null;
  connectionGeneration++;
  clearTimeout(reconnectTimer);
  clearTimeout(pendingChatTimer);
  pendingChats.length = 0;
  failPendingChats("Game updated before this message was delivered.");
  chatInput.disabled = true;
  socket?.close?.();
  socket = null;
});
function setConnectionStatus(message = "", showServers = false) {
  connectionStatus.hidden = !message;
  connectionStatusText.textContent = message;
  connectionServersLink.hidden = !showServers;
}
connectionServersLink.href = `./preview.html${new URLSearchParams(location.search).has("place") ? `?place=${encodeURIComponent(new URLSearchParams(location.search).get("place"))}` : ""}`;
connectionServersLink.addEventListener("click", (event) => {
  if (!host) return;
  event.preventDefault();
  host.navigate("preview", { query: connectionServersLink.search });
});
function flushPendingChats() {
  clearTimeout(pendingChatTimer);
  if (!connectionReady || !socket || !pendingChats.length) return;
  const chat = pendingChats.shift();
  try {
    socket.send({ type: chat.type || "chat", ...chat });
    const pending = pendingChatMessages.get(chat.clientMessageId);
    if (pending) {
      pending.sent = true;
      pending.line.classList.remove("pending", "delayed");
      document.dispatchEvent(new CustomEvent("game:chat-bubble", {
        detail: { text: chat.text, playerId: myConnectionId }
      }));
    }
  } catch (error) {
    pendingChats.unshift(chat);
    console.warn("Could not send chat message", error);
    setConnectionStatus("Connection lost. Rejoining\u2026");
    pendingChatTimer = setTimeout(flushPendingChats, 1e3);
    return;
  }
  if (pendingChats.length) pendingChatTimer = setTimeout(flushPendingChats, 700);
}
function failPendingChats(reason) {
  for (const { line, timer } of pendingChatMessages.values()) {
    clearTimeout(timer);
    line.classList.remove("pending", "delayed");
    line.classList.add("failed");
    line.title = reason;
  }
  pendingChatMessages.clear();
}
function sendLocalState(force = false) {
  if (!connectionReady || !socket || !latestLocalState || sessionTerminated) return false;
  const state = latestLocalState;
  const previous = lastSentState;
  if (!force && previous && Math.abs(state.x - previous.x) < 0.02 && Math.abs(state.y - previous.y) < 0.02 && Math.abs(state.z - previous.z) < 0.02 && Math.abs(state.yaw - previous.yaw) < 5e-3 && state.action === previous.action && state.equippedToolId === previous.equippedToolId && state.characterModelId === previous.characterModelId && state.health === previous.health) return true;
  try {
    socket.send({ type: "state", ...state });
  } catch (error) {
    console.warn("Could not send movement state", error);
    return false;
  }
  lastSentState = { ...state };
  return true;
}
function leaveGameRoom() {
  if (leaveSent || !connectionReady || !socket) return;
  leaveSent = true;
  try {
    socket.send({ type: "leave-place" });
  } catch (error) {
    console.warn("Could not send leave message", error);
  }
}
document.addEventListener("game:player-state", (event) => {
  latestLocalState = event.detail;
  if (sendLocalState(initialStatePending)) initialStatePending = false;
});
document.addEventListener("game:r15-avatar-changed", (event) => {
  if (connectionReady && socket && !window.gameIsGuest) {
    socket.send({ type: "r15-avatar", appearance: event.detail?.avatar, active: event.detail?.active === true });
  }
});
document.addEventListener("game:sword-swing-local", (event) => {
  if (connectionReady && socket && !sessionTerminated) socket.send({ type: "sword-swing", toolId: event.detail?.toolId, targetId: event.detail?.targetId });
});
document.addEventListener("game:classic-tool-local", (event) => {
  if (connectionReady && socket && !sessionTerminated) socket.send({ ...event.detail, type: "classic-tool" });
});
document.addEventListener("game:gear-sound-local", (event) => {
  if (connectionReady && socket && !sessionTerminated) socket.send({ type: "gear-sound", sound: event.detail?.kind });
});
document.addEventListener("game:gear-action-local", () => {
  if (connectionReady && socket && !sessionTerminated) socket.send({ type: "gear-use" });
});
document.addEventListener("game:land-impact-local", () => {
  if (connectionReady && socket && !sessionTerminated) socket.send({ type: "land-impact" });
});
document.addEventListener("game:avatar-changed", (event) => {
  if (connectionReady && socket) socket.send({ type: "avatar", avatar: event.detail });
});
document.addEventListener("game:horrific-send", (event) => {
  if (connectionReady && socket && !sessionTerminated) socket.send(event.detail);
});
document.addEventListener("game:player-setting-everyone", (event) => {
  const { setting, value } = event.detail || {};
  if (isStudioPlaytest || sessionTerminated || !["gravity", "walkSpeed", "jumpPower"].includes(setting) || !Number.isFinite(value)) return;
  if (connectionReady && socket) socket.send({ type: "studio-player-setting", setting, value });
  else pendingStudioSettings.set(setting, value);
});
function finishMenuClose() {
  if (menuOpen) return;
  clearTimeout(menuCloseTimer);
  menuPanel.hidden = true;
  menuButton.classList.remove("menu-active");
}
menuWindow.addEventListener("transitionend", (event) => {
  if (event.target === menuWindow && event.propertyName === "transform") finishMenuClose();
});
function emitPlayerRoster() {
  const detail = { players: [...players.values()], localPlayerId: myConnectionId };
  window.gameMultiplayerRoster = detail;
  document.dispatchEvent(new CustomEvent("game:player-roster", { detail }));
}
var nameColors = [
  "#fd2943",
  "#01a2ff",
  "#02b857",
  "#6b327c",
  "#da8541",
  "#f5cd30",
  "#e8bac8",
  "#d7c59a"
];
function getNameColor(name) {
  let value = 0;
  for (let index = 0; index < name.length; index++) {
    let reverseIndex = name.length - index;
    if (name.length % 2 === 1) reverseIndex--;
    const characterValue = name.charCodeAt(index);
    value += reverseIndex % 4 >= 2 ? -characterValue : characterValue;
  }
  return nameColors[(value % nameColors.length + nameColors.length) % nameColors.length];
}
function hasOwnerOrAdminBadge(name) {
  const normalized = String(name || "").toLowerCase();
  return normalized === placeOwnerUsername || ["stearly", "dewthegreat", "griefercrzay", "kap"].includes(normalized);
}
function clearMenuConfirmation(restoreFocus = false) {
  if (!confirmationKind) return;
  menuConfirm.hidden = true;
  menuWindow.hidden = false;
  confirmationKind = null;
  if (restoreFocus) confirmationTrigger?.focus();
  confirmationTrigger = null;
}
function showMenuConfirmation(kind, trigger) {
  confirmationKind = kind;
  confirmationTrigger = trigger;
  const leaving = kind === "leave";
  menuConfirmTitle.textContent = leaving ? "Are you sure you want to leave the game?" : "Are you sure you want to reset your character?";
  menuConfirmYes.textContent = leaving ? "Leave" : "Reset";
  menuConfirmNo.textContent = leaving ? "Don't Leave" : "Don't Reset";
  menuWindow.hidden = true;
  menuConfirm.hidden = false;
  menuConfirmYes.focus();
}
function setMenuOpen(open) {
  if (open === menuOpen) return;
  if (open) closePlayerActionMenu();
  menuOpen = open;
  clearTimeout(menuCloseTimer);
  if (!open) clearMenuConfirmation();
  menuButton.setAttribute("aria-expanded", String(open));
  if (is2020Era()) menuIcon.src = open ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEX+/v4AAAD+/v7+/v7+/v7+/v7+/v7+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADud/c6AAAAQHRSTlP+AA/JUY+/LQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN+LLfAAAAQJJREFUeNrVl8ESwjAIRIFA/f8/tlpN2upo4F10j5nZN0kbNiDaZR5Lk69qS7gNl3R7SEJhJ0DOvkdsAGuSVrMBuEhJlyfApCjbAJX9j1OsgJCy4gYwAbIVEAQQKmgD6xbEGcAlGCBkYYBFGgNA++/KzXxm7VORnUpsK/7JS+f6EjKP8FCf38CB0PpSCtAJbaxkjtAJwz95hLGFO2Hnt0RSdUIzVdVkdu9NFf+BUPK/I2Sz+0zIZ/+RAN6+sh8D6BHoR6S/kV4kepVxMdFyxoGCIw2HKo51/LDwp+3fhFsc3GThNg83mrjVxc02b/fxwMFHHjx08bGPD5589OXDd338vwIUJwUNzRaTtQAAAABJRU5ErkJggg==" : "assets/2020-ui/RobloxButton.png";
  document.dispatchEvent(new CustomEvent("game:menu-state-changed", { detail: { open } }));
  if (open) {
    setChatOpen(false);
    menuPanel.hidden = false;
    menuWindow.getBoundingClientRect();
    menuPanel.classList.add("is-open");
    menuButton.classList.add("menu-active");
    backpackPanel.hidden = true;
    backpackButton.setAttribute("aria-expanded", "false");
    backpackSearch.blur();
    chatInput.blur();
  } else {
    menuPanel.classList.remove("is-open");
    menuCloseTimer = setTimeout(finishMenuClose, MENU_ANIMATION_MS + 50);
  }
}
function setChatOpen(open) {
  clearTimeout(chatRevealTimer);
  clearTimeout(chatHoverTimer);
  clearChatFadeTimers();
  chatPanel.hidden = !open;
  chatButton.setAttribute("aria-expanded", String(open));
  chatIcon.src = is2020Era() ? open ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAwFBMVEX+/v4AAAD////+/v7+/v7+/v7////+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABl8AnUAAAAQHRSTlP+ACBzu4wQ3wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYzNmwwAAAI9JREFUeNrt1skOgCAMBNBxWvD//9iDCS6gThONS5xzX1hTQBcMng2yeY86bmwCOjaTWAPDbmwNDuonAbG+iBEQQjgDrgCfgDQAkAswDaQCXANegFaPPgpQAbbvG88D4Sl9AfzbevW28hpw+6LDTcCigEGQuiBgEMzbvT4hHSyfrOMTWD2K+y3YU37P10HKAAtvBChcK99KAAAAAElFTkSuQmCC" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAwFBMVEUAAAD+/v7////+/v7+/v7+/v7+/v7////+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC9FN5EAAAAQHRSTlMA/iKzc9+OEE8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGN3e2AAAALVJREFUeNrtlkkOgCAMRekI9z+xsjApg7QmuiF2ZeQ/+qmkNaW9IjMJjEGMUzkS3IZOEK7vy2QBS92JJ3rKd15rch70vDqedut42lkX5NzR2iVPXyXUJEC35gDZ5FP/K6kRERQfKMZTwFH1LQaI3Byjuh5lfjHkPeCxpR2Av6xfl1W+Ad49Az4F2iYQAMg0ywjQNLsI0HTTANA2Yx/oxoEHZOrGwRLAosPIAi8IUxwQ0rzZ/8UBWCcC5fT3r6IAAAAASUVORK5CYII=" : open ? "assets/2016-ui/ChatDown@2x.png" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA1CAMAAAAjxtjyAAAAwFBMVEUAAAD+/v4AAAAAAAD19fX29vYXFxerq6vl5eXn5+cDAwNHR0d6enpUVFRfX19paWl5eXmgoKDJycnX19fj4+Pv7+/w8PA3NzecnJzh4eE8PDxJSUlTU1Nvb2+Dg4OcnJyfn5/GxsbNzc3n5+cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgktFvAAAAQHRSTlMH/i9PrtEUi2vTYWl1MHRVEyO1tlLmeWR3sl5CUHUhTZUxbJcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhyslbgAAATNJREFUeNrd1ll3gjAQBeBwQ7BRu4lt7WqX//8f2yQgtNyRTPrQZR7wHuXj6MkkozE/UttKVdsDrJT1bQgtxBgubVYtJ9BmFoHIKAaB+XX7kBOY44Kcwrxe+TXw4rquT7p3eebw0oVUN0bOHNapo+KzhUxh07WiM3IGW8fT0Q00g0P0u6TFsGNuP2dwuEg3nIebeabQJHm1Dt0nZAlae7bqul3IfDnivum6XchSy4VfOuwEkv/+7iiCpUcHnw8vbvZApsf8k6uKYONmRsBO+PCNux2GY5bOh9fw6qdDZdxQZD5gHx9/c8SlVvw6H+6jW5OZcnw+WB+uCwsg9x9BWuRNvNh8Nl4er3MDvNO5A3y0OtfDZ+UX7eFG7RL0emfgY8eoncFD264KXDxGgQJoUMb+Xb0DcTsMyNm8o28AAAAASUVORK5CYII=";
  chatPanel.classList.remove("is-idle-ui", "is-idle-text", "is-hover-revealed", "is-opening-hover");
  if (open) {
    updateChatTyping();
    scheduleChatFade();
  } else chatInput.blur();
}
function clearChatFadeTimers() {
  clearTimeout(chatBackgroundTimer);
  clearTimeout(chatTextTimer);
}
function updateChatTyping() {
  chatPanel.classList.toggle("is-typing", chatInput.value.length > 0);
}
function chatIsHovered() {
  return chatHasHover && (chatButton.matches(":hover") || chatPanel.matches(":hover"));
}
function scheduleChatFade() {
  clearChatFadeTimers();
  if (chatPanel.hidden || !chatHasHover || chatPanel.matches(":hover") || document.activeElement === chatInput) return;
  if (!chatPanel.classList.contains("is-idle-ui")) {
    chatBackgroundTimer = setTimeout(() => chatPanel.classList.add("is-idle-ui"), CHAT_BACKGROUND_IDLE_MS);
  }
  if (!chatPanel.classList.contains("is-idle-text")) {
    const delay = chatPanel.classList.contains("is-idle-ui") ? CHAT_TEXT_IDLE_MS - CHAT_BACKGROUND_IDLE_MS : CHAT_TEXT_IDLE_MS;
    chatTextTimer = setTimeout(() => chatPanel.classList.add("is-idle-text"), delay);
  }
}
function wakeChat() {
  if (chatPanel.hidden) return;
  clearTimeout(chatHoverTimer);
  chatPanel.classList.remove("is-idle-ui", "is-idle-text");
  scheduleChatFade();
}
function fadeChatUi() {
  if (chatPanel.hidden || !chatHasHover || chatPanel.matches(":hover") || document.activeElement === chatInput) return;
  clearChatFadeTimers();
  chatPanel.classList.add("is-idle-ui");
  scheduleChatFade();
}
function beginChatHover() {
  if (!chatHasHover) return;
  clearChatFadeTimers();
  if (!chatPanel.classList.contains("is-idle-ui") && !chatPanel.classList.contains("is-idle-text")) return;
  clearTimeout(chatHoverTimer);
  chatHoverTimer = setTimeout(() => {
    if (!chatPanel.hidden && chatIsHovered()) {
      chatPanel.classList.add("is-hover-revealed");
      wakeChat();
    }
  }, CHAT_HOVER_DELAY_MS);
}
function endChatHover() {
  clearTimeout(chatRevealTimer);
  clearTimeout(chatHoverTimer);
  requestAnimationFrame(() => {
    if (chatPanel.matches(":hover")) return;
    chatPanel.classList.remove("is-opening-hover");
    if (document.activeElement === chatInput) {
      clearChatFadeTimers();
      return;
    }
    fadeChatUi();
  });
}
function setBackpackOpen(open) {
  if (open) closePlayerActionMenu();
  backpackPanel.hidden = !open;
  document.getElementById("game").classList.toggle("inventory-open", open);
  backpackButton.setAttribute("aria-expanded", String(open));
  if (is2020Era()) backpackIcon.src = open ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEX+/v4AAAD+/v7+/v7+/v7+/v7+/v7+/v4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADud/c6AAAAQHRSTlP+AA/JUY+/LQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN+LLfAAAAQJJREFUeNrVl8ESwjAIRIFA/f8/tlpN2upo4F10j5nZN0kbNiDaZR5Lk69qS7gNl3R7SEJhJ0DOvkdsAGuSVrMBuEhJlyfApCjbAJX9j1OsgJCy4gYwAbIVEAQQKmgD6xbEGcAlGCBkYYBFGgNA++/KzXxm7VORnUpsK/7JS+f6EjKP8FCf38CB0PpSCtAJbaxkjtAJwz95hLGFO2Hnt0RSdUIzVdVkdu9NFf+BUPK/I2Sz+0zIZ/+RAN6+sh8D6BHoR6S/kV4kepVxMdFyxoGCIw2HKo51/LDwp+3fhFsc3GThNg83mrjVxc02b/fxwMFHHjx08bGPD5589OXDd338vwIUJwUNzRaTtQAAAABJRU5ErkJggg==" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAAD+/v79/f3+/v7+/v7+/v7+/v7+/v79/f0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADO9m50AAAAQHRSTlMA/SwRT82RbrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZugeQAAAQ9JREFUeNrtltEOwyAIRZWLwP9/8ZbOOczmivZlSzxPbaK3ReBiSpvN5gSoVBQr+6nkRqGF71t22Pw/4L6LcEB3rSUBeT7LqgBV5gXALLlDmDGx3fIHLCzBeQCvJHAhmZSH0LUIgjFAxwKhpoB8+N0almDiDJUdOnGKKOMQCibb+E2ArmUxlsf/F0ArxOJopXiaBm5rfdGguUPhaB9YIm1QsmA/uHW+qw1e+RuvIqLuMN1bCQqgF8AWCAvYuYAFC4n68U5RY22lrHDDTZrTllNjBml1L1AD1eeUEO9ney0+bgjxwTI2xeBNBzISkOB4pmujsXOVLgBOYYhVzNeBifLkVe/I4mOuHXncF+/Nb3MDKGMIDXXX5CkAAAAASUVORK5CYII=";
  if (open) {
    setMenuOpen(false);
    setChatOpen(false);
  } else {
    backpackSearch.blur();
  }
}
function friendKey(name) {
  return String(name || "").toLowerCase();
}
function isMyPlayer(player) {
  return player.id === "local" || player.id === myConnectionId || !isGuest && friendKey(player.username) === friendKey(username);
}
var relationshipIcons = {
  friends: { src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAwFBMVEX///8AAAD///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADs9ti4AAAAQHRSTlP7ACvNtQtQlnMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUsaqAQAAAG5JREFUeNpNjQkOxDAMAvHd/794oam7JZIjRjbAzDyBdDsCPW553JQgES4XogL6tFaiX3DG5+QFG2p7srXY0BV9FEH1sDCyq0Vgg0dRTLvAMe1cA9ouJAZzImiewuRCebOqAnr4hwRDTwnddOnyB9DWAdA/vK5oAAAAAElFTkSuQmCC", title: "Friend" },
  sent: { src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAwFBMVEX///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwn0Y4AAAAQHRSTlMB/9hBlQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7RcUvQAAADxJREFUeNpjYGBgYGKEAiYGCGCEA7gAKk2EABMjC4higRvKzMjIDCMhACwHVYdVAEMLhqFkOAzDcyjeBwBT8ACdfsx1aQAAAABJRU5ErkJggg==", title: "Friend request sent" },
  received: { src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAwFBMVEUAAAD///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD6OfqRAAAAQHRSTlMA+3IMp9M1UwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAXALlMQAAAFhJREFUeNp1jUESwCAMAoGY5P8/rrFqp3XKzY0sAGAiKcNOY6Xtd9S5f4oFNI6N+gVH5ZCeszPuy1GVBMg1whewrkszH5i9lfTSPUB0hRWbleTHgdBcuWcvlfIBQygW5m0AAAAASUVORK5CYII=", title: "Friend request received" }
};
function friendshipIcon(status) {
  const entry = relationshipIcons[status];
  if (!entry) return null;
  const icon = document.createElement("img");
  icon.className = "player-relationship-icon";
  icon.src = entry.src;
  icon.alt = "";
  icon.title = entry.title;
  return icon;
}
function closePlayerActionMenu() {
  if (selectedPlayerId === null) return;
  selectedPlayerId = null;
  playerActionMenu.hidden = true;
  playerActionMenu.replaceChildren();
  playerRows.querySelector(".player-row.is-selected")?.classList.remove("is-selected");
}
function showPlayerActionMenu(player, row) {
  if (selectedPlayerId === player.id) {
    closePlayerActionMenu();
    return;
  }
  selectedPlayerId = player.id;
  playerRows.querySelector(".player-row.is-selected")?.classList.remove("is-selected");
  row.classList.add("is-selected");
  const status = friendStatuses.get(friendKey(player.username)) || "none";
  const friendLabel = status === "friends" ? "Unfriend" : status === "sent" ? "Cancel Friend Request" : status === "received" ? "Accept Friend Request" : "Send Friend Request";
  playerActionMenu.replaceChildren();
  const addOption = (label, action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.role = "menuitem";
    button.textContent = label;
    button.addEventListener("click", action);
    playerActionMenu.append(button);
    return button;
  };
  const friendButton = addOption(friendLabel, async () => {
    if (isGuest || !myUserId) {
      friendButton.textContent = "Sign in to use Friends";
      return;
    }
    const action = status === "friends" ? "unfriend" : status === "sent" ? "cancel" : status === "received" ? "accept" : "request";
    friendButton.disabled = true;
    try {
      await changeGameFriend(player.username, action);
      closePlayerActionMenu();
    } catch (error) {
      friendButton.disabled = false;
      friendButton.textContent = error.message || "Please try again";
      await refreshGameFriends().catch(() => {
      });
    }
  });
  for (const label of ["Follow Player", "Block Player", "Report Abuse"]) {
    addOption(label, (event) => {
      event.currentTarget.textContent = "Didn't add that system yet!";
    });
  }
  playerActionMenu.hidden = false;
  const rowBox = row.getBoundingClientRect();
  const gameBox = document.getElementById("game").getBoundingClientRect();
  const menuWidth = playerActionMenu.offsetWidth;
  const menuHeight = playerActionMenu.offsetHeight;
  const left = rowBox.left - gameBox.left - menuWidth;
  playerActionMenu.style.left = `${left >= 0 ? left : Math.max(4, rowBox.left - gameBox.left)}px`;
  playerActionMenu.style.top = `${Math.max(4, Math.min(rowBox.top - gameBox.top, gameBox.height - menuHeight - 4))}px`;
}
document.addEventListener("pointerdown", (event) => {
  if (selectedPlayerId === null) return;
  if (playerActionMenu.contains(event.target) || playerRows.contains(event.target)) return;
  closePlayerActionMenu();
});
function queueFriendNotice(kind, player) {
  if (!player?.id || !player.username || player.id === myUserId) return;
  const key = `${kind}:${player.id}`;
  if (activeFriendNotice?.key === key || friendNoticeQueue.some((item) => item.key === key)) return;
  friendNoticeQueue.push({ kind, player, key });
  showNextFriendNotice();
}
function dismissFriendNotice() {
  if (!activeFriendNotice) return;
  const notice = activeFriendNotice;
  activeFriendNotice = null;
  clearTimeout(notice.timer);
  notice.element.classList.remove("is-visible");
  notice.element.classList.add("is-exiting");
  setTimeout(() => {
    notice.element.remove();
    showNextFriendNotice();
  }, 350);
}
function showNextFriendNotice() {
  if (activeFriendNotice || friendNotifications.firstElementChild) return;
  const item = friendNoticeQueue.shift();
  if (!item) return;
  const currentStatus = friendStatuses.get(friendKey(item.player.username));
  if (item.kind === "request" && currentStatus !== "received" || item.kind === "new" && currentStatus !== "friends") {
    showNextFriendNotice();
    return;
  }
  const notice = document.createElement("section");
  notice.className = `game-friend-notice ${item.kind === "new" ? "game-new-friend" : "game-friend-request"}`;
  const livePlayer = [...players.values()].find((player) => friendKey(player.username) === friendKey(item.player.username));
  const avatar = document.createElement("img");
  avatar.src = fallbackFriendAvatar(livePlayer?.avatar);
  avatar.alt = "";
  renderFriendAvatar(item.player.username, livePlayer?.avatar, item.kind === "request").then((image) => {
    if (notice.isConnected) avatar.src = image;
  }).catch((error) => console.warn("Could not render friend avatar", error));
  if (item.kind === "request") {
    const body = document.createElement("div");
    body.className = "game-friend-request-body";
    const copy = document.createElement("div");
    copy.className = "game-friend-request-copy";
    const name = document.createElement("strong");
    name.textContent = item.player.username;
    const description = document.createElement("span");
    description.textContent = "Sent you a friend request!";
    copy.append(name, description);
    body.append(avatar, copy);
    const actions = document.createElement("div");
    actions.className = "game-friend-request-actions";
    for (const [label, action] of [["Accept", "accept"], ["Decline", "ignore"]]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", async () => {
        for (const control of actions.children) control.disabled = true;
        try {
          await changeGameFriend(item.player.username, action);
          if (activeFriendNotice?.key === item.key) dismissFriendNotice();
        } catch (error) {
          description.textContent = error.message || "Please try again";
          for (const control of actions.children) control.disabled = false;
          await refreshGameFriends().catch(() => {
          });
        }
      });
      actions.append(button);
    }
    notice.append(body, actions);
  } else {
    const copy = document.createElement("div");
    copy.className = "game-new-friend-copy";
    const title = document.createElement("strong");
    title.textContent = "New Friend";
    const name = document.createElement("span");
    name.textContent = item.player.username;
    copy.append(title, name);
    notice.append(avatar, copy);
  }
  friendNotifications.append(notice);
  activeFriendNotice = { ...item, element: notice, timer: 0 };
  notice.getBoundingClientRect();
  requestAnimationFrame(() => notice.classList.add("is-visible"));
  if (item.kind === "new") activeFriendNotice.timer = setTimeout(dismissFriendNotice, 5340);
}
function refreshGameFriends() {
  const next = friendFetchQueue.then(async () => {
    if (isGuest || sessionTerminated) return;
    const response = await fetch("/api/friends", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load Friends");
    const data = await response.json();
    const previousRequests = new Set(friendData.requests.map((player) => player.id));
    const previousSent = new Set(friendData.sent.map((player) => player.id));
    const previousStatuses = friendStatuses;
    friendData = {
      friends: Array.isArray(data.friends) ? data.friends : [],
      requests: Array.isArray(data.requests) ? data.requests : [],
      sent: Array.isArray(data.sent) ? data.sent : []
    };
    friendStatuses = /* @__PURE__ */ new Map();
    for (const player of friendData.friends) friendStatuses.set(friendKey(player.username), "friends");
    for (const player of friendData.sent) friendStatuses.set(friendKey(player.username), "sent");
    for (const player of friendData.requests) friendStatuses.set(friendKey(player.username), "received");
    if (activeFriendNotice?.kind === "request" && !friendData.requests.some((player) => player.id === activeFriendNotice.player.id)) dismissFriendNotice();
    for (const player of friendData.requests) {
      if (!friendshipLoaded || !previousRequests.has(player.id)) queueFriendNotice("request", player);
    }
    if (friendshipLoaded) for (const player of friendData.friends) {
      if (previousRequests.has(player.id) || previousSent.has(player.id) || locallyRequestedFriends.has(friendKey(player.username))) queueFriendNotice("new", player);
      locallyRequestedFriends.delete(friendKey(player.username));
    }
    friendshipLoaded = true;
    const statusesChanged = previousStatuses.size !== friendStatuses.size || [...friendStatuses].some(([name, status]) => previousStatuses.get(name) !== status);
    if (statusesChanged) renderPlayers();
    if (statusesChanged && selectedPlayerId !== null) {
      const player = players.get(selectedPlayerId);
      const row = [...playerRows.children].find((element) => element.dataset.playerId === selectedPlayerId);
      if (player && row) {
        selectedPlayerId = null;
        showPlayerActionMenu(player, row);
      } else closePlayerActionMenu();
    }
  });
  friendFetchQueue = next.catch(() => {
  });
  return next;
}
async function changeGameFriend(targetUsername, action) {
  const response = await fetch("/api/friends/action", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: targetUsername, action })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Could not update Friends");
  if (action === "request" && (result.status === "sent" || result.status === "friends")) locallyRequestedFriends.add(friendKey(targetUsername));
  if (action === "cancel" || action === "unfriend") locallyRequestedFriends.delete(friendKey(targetUsername));
  try {
    await refreshGameFriends();
  } catch (error) {
    console.warn("Could not refresh in-game Friends yet", error);
  }
}
async function pollGameFriends() {
  if (isGuest || sessionTerminated) return;
  if (document.visibilityState !== "visible") {
    friendPollTimer = setTimeout(pollGameFriends, 15e3);
    return;
  }
  try {
    await refreshGameFriends();
  } catch (error) {
    console.warn("In-game Friends unavailable", error);
  }
  if (!sessionTerminated) friendPollTimer = setTimeout(pollGameFriends, 15e3);
}
async function startGameFriends() {
  if (isGuest || !myUserId || sessionTerminated) return;
  try {
    const response = await fetch("/api/friends/me", { method: "POST" });
    if (!response.ok) throw new Error("Could not register Friends profile");
    pollGameFriends();
  } catch (error) {
    console.warn("In-game Friends unavailable", error);
    friendPollTimer = setTimeout(startGameFriends, 4e3);
  }
}
function translucentTeamColor(color, alpha = 0.55) {
  if (!/^#[0-9a-f]{6}$/i.test(color || "")) return "";
  const value = Number.parseInt(color.slice(1), 16);
  return `rgba(${value >> 16}, ${value >> 8 & 255}, ${value & 255}, ${alpha})`;
}
function renderPlayers() {
  const entries = [...players.values()];
  if (!entries.length) entries.push({
    id: "local",
    username,
    ...localTeamState ? { teamName: localTeamState.teamName, usernameColor: localTeamState.teamColor } : {}
  });
  entries.sort((a, b) => Number(b.id === myConnectionId) - Number(a.id === myConnectionId));
  playerRows.replaceChildren();
  menuPlayerRows.replaceChildren();
  const teamGroups = /* @__PURE__ */ new Map();
  const teamColors = /* @__PURE__ */ new Map();
  for (const team of availableTeams) {
    const teamName = team.name.trim();
    if (!teamGroups.has(teamName)) teamGroups.set(teamName, []);
    if (/^#[0-9a-f]{6}$/i.test(team.color || "")) teamColors.set(teamName, team.color);
  }
  for (const player of entries) {
    const teamName = typeof player.teamName === "string" ? player.teamName.trim() : "";
    const key = teamName || "";
    if (!teamGroups.has(key)) teamGroups.set(key, []);
    teamGroups.get(key).push(player);
    if (teamName && !teamColors.has(teamName) && /^#[0-9a-f]{6}$/i.test(player.usernameColor || "")) teamColors.set(teamName, player.usernameColor);
  }
  for (const [teamName, teamPlayers] of teamGroups) {
    if (teamName) {
      const heading = document.createElement("div");
      heading.className = "player-team-heading";
      const headingName = document.createElement("span");
      headingName.className = "player-team-name";
      headingName.textContent = teamName;
      heading.append(headingName);
      const teamColor = teamColors.get(teamName) || teamPlayers.find((player) => /^#[0-9a-f]{6}$/i.test(player.usernameColor || ""))?.usernameColor;
      if (teamColor) heading.style.backgroundColor = translucentTeamColor(teamColor);
      playerRows.append(heading);
      const menuHeading = document.createElement("div");
      menuHeading.className = "menu-team-heading";
      menuHeading.textContent = teamName;
      if (teamColor) menuHeading.style.backgroundColor = translucentTeamColor(teamColor);
      menuPlayerRows.append(menuHeading);
    }
    for (const player of teamPlayers) {
      const playerUsername = String(player.username || "").toLowerCase();
      const hasAdminBadge = hasOwnerOrAdminBadge(playerUsername);
      const makeOwnerBadge = (menu = false) => {
        if (!hasAdminBadge) return null;
        const badge2 = document.createElement("img");
        badge2.className = menu ? "place-owner-badge place-owner-badge-menu" : "place-owner-badge";
        badge2.src = playerUsername === placeOwnerUsername ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAwFBMVEX////2hwL2hwL2hwL2hwL2hwL2hwL2hwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACMYw93AAAAQHRSTlMA+XIYVcyPsQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAe2RD/gAAAFpJREFUeNp1jgkKADEIAzse7f9/vNaeUDaIYoyaUjrMwa1sVBJ19QaiKrA0jgRngk8CtG9E+iOeleeoMqFH4RlLIbReGrKN1quMUVyUKcy3E8dpzrmNxUMdxj6s7AFF1QWD0gAAAABJRU5ErkJggg==" : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAwFBMVEX+/f0AAADhIhrhIhrhIhrhIhrhIhrhIhrhIhrxmJT1urf75uXiKyPvjIjzq6jhIhr3xsTmSUP52NfoV1HraWTsd3LkOzTlQDnugn3yoZ7pYFr3wb4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBYvhoAAAAQHRSTlP/AO/QD7GOcU7////3//8u//7/////+v3/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuUqL/wAAAKVJREFUeNpFj0dyBTEIRFsgUJYm/WTf/56GKZfN8gEdEEKIKycVJqIYApJQ36/xqVtDUQP9u+Fvegwg4JjT9zaPdIMiKXFxUOUGU0PU8vsDaqjP/by2G3xl8PGvifZcNzDBo84y3q8cwBuGKbZdUs7LckhF1W43p1pOBx+A0+UhxAncb19cjbzZu+gDGCm/3KTQsnLn3CZHHk4GZUQVax4zdavPoj8/KwYixNgTqgAAAABJRU5ErkJggg==";
        badge2.alt = "";
        badge2.title = playerUsername === placeOwnerUsername ? "Place Owner" : "Admin";
        return badge2;
      };
      const row = document.createElement("button");
      row.type = "button";
      row.className = "player-row";
      row.dataset.playerId = player.id;
      row.disabled = isMyPlayer(player) || player.isGuest;
      row.setAttribute("aria-label", isMyPlayer(player) ? `${player.username}, you` : player.isGuest ? player.username : `Options for ${player.username}`);
      if (!row.disabled) row.addEventListener("click", () => showPlayerActionMenu(player, row));
      const identity = document.createElement("span");
      identity.className = "player-row-identity";
      const badge = makeOwnerBadge();
      if (badge) identity.append(badge);
      if (!isMyPlayer(player)) {
        const icon = friendshipIcon(friendStatuses.get(friendKey(player.username)));
        if (icon) identity.append(icon);
      }
      const playerName = document.createElement("span");
      playerName.className = "player-row-name";
      playerName.textContent = player.username;
      identity.append(playerName);
      row.append(identity);
      playerRows.append(row);
      const menuRow = document.createElement("div");
      menuRow.className = "menu-player-row";
      const avatar = player.isGuest ? document.createElement("span") : document.createElement("img");
      avatar.className = "menu-avatar";
      if (avatar instanceof HTMLImageElement) {
        avatar.src = `https://images.websim.com/avatar/${encodeURIComponent(player.username)}`;
        avatar.alt = "";
      }
      const name = document.createElement("span");
      name.className = "menu-player-name";
      name.textContent = player.username;
      const view = document.createElement("button");
      view.type = "button";
      view.textContent = "View";
      view.disabled = player.isGuest;
      if (!view.disabled) view.addEventListener("click", () => {
        const query = `?user=${encodeURIComponent(player.username)}`;
        if (host) host.navigate("profile", { query });
        else window.location.href = `./profile.html${query}`;
      });
      const menuBadge = makeOwnerBadge(true);
      menuRow.append(avatar);
      if (menuBadge) menuRow.append(menuBadge);
      menuRow.append(name, view);
      menuPlayerRows.append(menuRow);
    }
  }
  if (selectedPlayerId !== null) {
    const selected = [...playerRows.children].find((element) => element.dataset.playerId === selectedPlayerId);
    if (selected) selected.classList.add("is-selected");
    else closePlayerActionMenu();
  }
}
function appendChat(from, message, system = false, automatic = false, variant = "", usernameColor = null) {
  message = maskChatTerms(message);
  const line = document.createElement("div");
  line.className = system ? "chat-line system" : automatic ? "chat-line automatic" : "chat-line";
  if (!system && !automatic) {
    line.classList.add("chat-player");
    if (hasOwnerOrAdminBadge(from)) line.classList.add("chat-privileged");
  }
  if (variant) line.classList.add(variant);
  if (system || automatic) {
    renderGameChatText(line, message);
  } else {
    const name = document.createElement("strong");
    name.textContent = `[${from}]: `;
    name.style.color = /^#[0-9a-f]{6}$/i.test(usernameColor || "") ? usernameColor : getNameColor(from);
    const content = document.createElement("span");
    content.className = "chat-message-content";
    renderGameChatText(content, message);
    line.append(name, content);
  }
  chatMessages.append(line);
  while (chatMessages.children.length > 40) chatMessages.firstElementChild.remove();
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return line;
}
function showChatCooldown(until = Date.now() + CHAT_COOLDOWN_MS) {
  chatCooldownUntil = Math.max(chatCooldownUntil, until);
  clearInterval(chatCooldownTimer);
  if (!chatCooldownLine?.isConnected) chatCooldownLine = appendChat("", "", true, false, "chat-cooldown");
  const update = () => {
    const seconds = Math.max(0, Math.ceil((chatCooldownUntil - Date.now()) / 1e3));
    if (!seconds) {
      chatCooldownLine?.remove();
      chatCooldownLine = null;
      clearInterval(chatCooldownTimer);
      chatCooldownTimer = 0;
      chatCooldownUntil = 0;
      return;
    }
    chatCooldownLine.textContent = `Try typing again in ${seconds} second${seconds === 1 ? "" : "s"}`;
  };
  update();
  chatCooldownTimer = setInterval(update, 150);
}
function canSendChatNow() {
  const now = Date.now();
  if (now < chatCooldownUntil) return false;
  chatBurstTimes = chatBurstTimes.filter((time) => now - time < CHAT_BURST_WINDOW_MS);
  if (chatBurstTimes.length >= CHAT_BURST_LIMIT) {
    showChatCooldown(now + CHAT_COOLDOWN_MS);
    return false;
  }
  chatBurstTimes.push(now);
  return true;
}
var localTeamState = null;
var availableTeams = [];
var localLeaderboardStats = [];
document.addEventListener("game:teams-updated", (event) => {
  availableTeams = Array.isArray(event.detail?.teams) ? event.detail.teams.filter((team) => team && typeof team.name === "string" && team.name.trim()) : [];
  renderPlayers();
});
document.addEventListener("game:team-changed", (event) => {
  const team = event.detail || {};
  if (typeof team.name !== "string" || !/^#[0-9a-f]{6}$/i.test(team.color || "")) return;
  const line = appendChat("", `You are now on the ${team.name} team`, true);
  line.style.color = team.color;
  localTeamState = { teamName: team.name, teamColor: team.color };
  const localPlayer = players.get(myConnectionId);
  if (localPlayer) {
    localPlayer.usernameColor = team.color;
    localPlayer.teamName = team.name;
  }
  for (const sender of chatMessages.querySelectorAll(".chat-line.chat-player strong")) {
    if (sender.textContent === `[${username}]: `) sender.style.color = team.color;
  }
  renderPlayers();
  if (connectionReady && socket && !sessionTerminated) socket.send({ type: "team", teamName: team.name, teamColor: team.color });
  emitPlayerRoster();
});
document.addEventListener("game:leaderstats-updated", (event) => {
  const values = Array.isArray(event.detail?.values) ? event.detail.values : [];
  localLeaderboardStats = values.slice(0, 3);
  if (connectionReady && socket && !sessionTerminated) socket.send({ type: "leaderstats", values: localLeaderboardStats });
  renderPlayers();
});
function queueChatMessage(message, type = "chat", phraseId = null) {
  if (isStudioPlaytest && type === "chat") {
    const adminEvent = new CustomEvent("game:local-admin-chat", { cancelable: true, detail: { text: maskChatTerms(message), username } });
    if (!document.dispatchEvent(adminEvent)) return;
  }
  if (!canSendChatNow()) return;
  message = maskChatTerms(message);
  const clientMessageId = crypto.randomUUID();
  const ownPlayer = players.get(myConnectionId);
  const ownNameColor = localTeamState?.teamColor || ownPlayer?.usernameColor || null;
  const line = appendChat(username, message, false, false, "", ownNameColor);
  line.classList.add("pending");
  const timer = setTimeout(() => {
    const pending = pendingChatMessages.get(clientMessageId);
    if (!pending) return;
    if (pending.sent) {
      line.classList.remove("pending", "delayed");
      line.classList.add("failed");
      line.title = "The server did not confirm this message.";
      pendingChatMessages.delete(clientMessageId);
    } else {
      line.classList.add("delayed");
    }
  }, 8e3);
  pendingChatMessages.set(clientMessageId, { line, timer, text: message, type, phraseId, sent: false });
  if (!isStudioPlaytest && getSocketApi()) {
    pendingChats.push({ type, ...phraseId ? { phraseId } : { text: message }, clientMessageId });
    if (connectionReady && socket) flushPendingChats();
    else setConnectionStatus("Connecting to game server\u2026");
  } else {
    clearTimeout(timer);
    pendingChatMessages.delete(clientMessageId);
    line.classList.remove("pending");
    document.dispatchEvent(new CustomEvent("game:chat-bubble", {
      detail: { text: message, playerId: myConnectionId }
    }));
  }
}
function settleOwnChat(message) {
  const entryId = message.clientMessageId && pendingChatMessages.has(message.clientMessageId) ? message.clientMessageId : !message.clientMessageId && message.id === myConnectionId ? pendingChatMessages.keys().next().value : null;
  if (!entryId) return false;
  const pending = pendingChatMessages.get(entryId);
  clearTimeout(pending.timer);
  const content = pending.line.querySelector(".chat-message-content");
  if (content) renderGameChatText(content, message.text);
  pending.line.classList.remove("pending", "delayed");
  pendingChatMessages.delete(entryId);
  return true;
}
document.addEventListener("game:admin-feedback", (event) => appendChat("", event.detail.text, true));
var chatIntro = appendChat("", "Choose a Quick Chat message.", false, true);
chatIntro.classList.add("chat-intro");
menuButton.addEventListener("click", () => setMenuOpen(!menuOpen));
document.querySelectorAll(".menu-tab").forEach((tab) => tab.addEventListener("click", () => {
  document.querySelectorAll(".menu-tab").forEach((item) => item.classList.toggle("active", item === tab));
  document.querySelectorAll(".menu-page").forEach((page) => {
    page.hidden = page.dataset.menuPage !== tab.dataset.menuTab;
  });
}));
function setRecordButtonState(recording) {
  recordVideoButton.textContent = recording ? "Stop Recording" : "Record Video";
  recordVideoButton.setAttribute("aria-pressed", String(recording));
}
function hideRecordedNotification() {
  clearTimeout(recordingNoticeTimer);
  clearTimeout(recordingNoticeOutTimer);
  recordedNotification.classList.remove("is-visible", "is-leaving");
  recordedNotification.setAttribute("aria-hidden", "true");
}
function showRecordedNotification() {
  hideRecordedNotification();
  recordedNotification.getBoundingClientRect();
  recordedNotification.setAttribute("aria-hidden", "false");
  recordedNotification.classList.add("is-visible");
  recordingNoticeTimer = setTimeout(() => {
    recordedNotification.classList.add("is-leaving");
    recordingNoticeOutTimer = setTimeout(hideRecordedNotification, 450);
  }, 6e3);
}
function downloadRecordedVideo(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
  const extension = blob.type.includes("mp4") ? "mp4" : "webm";
  link.href = url;
  link.download = `Larpblox-Video-${stamp}.${extension}`;
  link.style.display = "none";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
function stopGameRecording() {
  if (!gameRecorder || gameRecorder.state === "inactive") return;
  recordVideoButton.disabled = true;
  recordIndicatorButton.hidden = true;
  gameRecorder.stop();
}
async function startGameRecording() {
  if (recordingStarting) return;
  recordingStarting = true;
  recordVideoError.hidden = true;
  recordVideoError.textContent = "";
  if (typeof MediaRecorder === "undefined" || typeof HTMLCanvasElement.prototype.captureStream !== "function") {
    recordVideoError.textContent = "Video recording is not supported in this browser.";
    recordVideoError.hidden = false;
    recordingStarting = false;
    return;
  }
  recordVideoButton.disabled = true;
  recordVideoError.textContent = "Preparing game recording\u2026";
  recordVideoError.hidden = false;
  try {
    const gameCanvas = gameElement.querySelector("canvas");
    if (!gameCanvas) throw new Error("The game is still loading. Please try again.");
    const html2canvasPromise = import("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm").then((module) => module.default);
    gameElement.classList.add("is-recording");
    gameCanvas.dataset.recordingIgnore = "true";
    const sceneStream = gameCanvas.captureStream(30);
    recordingStream = sceneStream;
    const sceneVideo = document.createElement("video");
    sceneVideo.muted = true;
    sceneVideo.playsInline = true;
    sceneVideo.srcObject = sceneStream;
    sceneVideo.play().catch((error) => console.warn("Could not preview recording frames", error));
    const outputCanvas = document.createElement("canvas");
    outputCanvas.width = gameCanvas.width;
    outputCanvas.height = gameCanvas.height;
    const context = outputCanvas.getContext("2d");
    if (!context) throw new Error("Could not prepare the game recording.");
    const cursorImage = new Image();
    cursorImage.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAwFBMVEUAAADw8PCKiooAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANRwavAAAAQHRSTlMA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOG9a2wAAAGZJREFUeNrt1LsBwCAMA1Gi/Ycm4RegQypcoBvgVbZScs4555w7DFCBByogCi+gCR8gCQVQhAoIQgN4oQO0MABW+AFSmABOmAFKWABGWAFC2IBzYRxSL+iUEfzOCJ40dVTVWXdXlAEWSwEFBv3IYQAAAABJRU5ErkJggg==";
    const bubbleTailImage = new Image();
    bubbleTailImage.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAQCAMAAABTCc2fAAAAwFBMVEX///8AAAD///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQvArcAAAAQHRSTlP+AA85ZpnGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVpDOGQAAAGlJREFUeNqNzkkWACEIQ0Ei4P2P7NDPVnDMNrX4JPQ0IfCLYxAQ4o3FgAIR9Ow0uwqBY6hU8sFTKGOE29CSZ+AmVJvrcBkq/R3gHMpYQxf6583QhKpxDg6h4g4PWyjjBmuozdvAHKqzQwLFnwHRw3P+1wAAAABJRU5ErkJggg==";
    const distantBubbleImage = new Image();
    distantBubbleImage.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAwFBMVEX///8AAAD///////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQvArcAAAAQHRSTlP+AJEGK9W9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3LoOwQAAAE1JREFUeNrt1bERADEIA0EhwP2XbLuAH1/+bHyxpDjKrU/tuo0i0npw3jCXnlae0AIcKiEls9BqFsJsjPFzeFLwSOHZw0PKpxmPPbyPDVPmALkvFf9QAAAAAElFTkSuQmCC";
    let pointer = null;
    const updatePointer = (event) => {
      const rect = gameElement.getBoundingClientRect();
      pointer = { x: (event.clientX - rect.left) * outputCanvas.width / rect.width, y: (event.clientY - rect.top) * outputCanvas.height / rect.height };
    };
    gameElement.addEventListener("pointermove", updatePointer);
    let overlayFrame = null;
    let overlayBusy = false;
    let lastOverlayAt = 0;
    const refreshOverlay = async () => {
      if (overlayBusy || gameRecorder?.state !== "recording") return;
      overlayBusy = true;
      try {
        const html2canvas = await html2canvasPromise;
        if (gameRecorder?.state !== "recording") return;
        overlayFrame = await html2canvas(gameElement, {
          backgroundColor: null,
          scale: Math.min(1, outputCanvas.width / gameElement.getBoundingClientRect().width),
          useCORS: true,
          ignoreElements: (element) => element.dataset?.recordingIgnore === "true" || element.matches?.(".player-nametag, .bubble-stack")
        });
      } catch (error) {
        console.warn("Could not refresh recording overlays", error);
      } finally {
        overlayBusy = false;
      }
    };
    const paintFrame = (now) => {
      if (sceneVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        context.clearRect(0, 0, outputCanvas.width, outputCanvas.height);
        context.drawImage(sceneVideo, 0, 0, outputCanvas.width, outputCanvas.height);
        drawLivePlayerOverlays(context, outputCanvas, gameElement, bubbleTailImage, distantBubbleImage);
        if (overlayFrame) context.drawImage(overlayFrame, 0, 0, outputCanvas.width, outputCanvas.height);
        if (pointer && !document.body.classList.contains("camera-locked") && cursorImage.complete) {
          context.drawImage(
            cursorImage,
            pointer.x - 32 * outputCanvas.width / gameElement.clientWidth,
            pointer.y - 32 * outputCanvas.height / gameElement.clientHeight,
            64 * outputCanvas.width / gameElement.clientWidth,
            64 * outputCanvas.height / gameElement.clientHeight
          );
        }
      }
      if (now - lastOverlayAt > 120) {
        lastOverlayAt = now;
        refreshOverlay();
      }
      if (gameRecorder?.state === "recording") requestAnimationFrame(paintFrame);
    };
    const outputStream = outputCanvas.captureStream(30);
    recordingOutputStream = outputStream;
    const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].find((type) => MediaRecorder.isTypeSupported?.(type));
    gameRecorder = new MediaRecorder(outputStream, mimeType ? { mimeType, videoBitsPerSecond: 25e5 } : void 0);
    recordingChunks = [];
    const recorder = gameRecorder;
    gameRecorder.addEventListener("dataavailable", (event) => {
      if (event.data?.size) recordingChunks.push(event.data);
    });
    gameRecorder.addEventListener("stop", () => {
      const blob = new Blob(recordingChunks, { type: recorder.mimeType || "video/webm" });
      recordingChunks = [];
      recordingStream?.getTracks().forEach((track) => track.stop());
      recordingStream = null;
      outputStream.getTracks().forEach((track) => track.stop());
      if (recordingOutputStream === outputStream) recordingOutputStream = null;
      sceneVideo.pause();
      sceneVideo.srcObject = null;
      gameElement.removeEventListener("pointermove", updatePointer);
      gameCanvas.removeAttribute("data-recording-ignore");
      if (gameRecorder === recorder) gameRecorder = null;
      gameElement.classList.remove("is-recording");
      setRecordButtonState(false);
      recordVideoButton.disabled = false;
      if (blob.size) {
        downloadRecordedVideo(blob);
        showRecordedNotification();
      } else {
        recordVideoError.textContent = "No video frames were recorded.";
        recordVideoError.hidden = false;
      }
    }, { once: true });
    gameRecorder.addEventListener("error", (event) => {
      console.warn("Video recording failed", event.error);
      recordVideoError.textContent = "Video recording failed. Please try again.";
      recordVideoError.hidden = false;
    });
    sceneStream.getVideoTracks()[0]?.addEventListener("ended", () => {
      if (recorder.state === "recording") stopGameRecording();
    }, { once: true });
    gameRecorder.start(1e3);
    recordingStarting = false;
    recordVideoError.hidden = true;
    requestAnimationFrame(paintFrame);
    setRecordButtonState(true);
    recordIndicatorButton.hidden = false;
    setMenuOpen(false);
    refreshOverlay();
  } catch (error) {
    recordingStream?.getTracks().forEach((track) => track.stop());
    recordingStream = null;
    recordingOutputStream?.getTracks().forEach((track) => track.stop());
    recordingOutputStream = null;
    gameRecorder = null;
    gameElement.querySelector("[data-recording-ignore]")?.removeAttribute("data-recording-ignore");
    gameElement.classList.remove("is-recording");
    recordIndicatorButton.hidden = true;
    recordVideoButton.disabled = false;
    recordingStarting = false;
    if (error.name !== "AbortError") {
      recordVideoError.textContent = error.message || "Could not start game recording.";
      recordVideoError.hidden = false;
    } else {
      recordVideoError.hidden = true;
    }
  }
}
function drawLivePlayerOverlays(context, canvas, game, tailImage, distantImage) {
  const gameBounds = game.getBoundingClientRect();
  if (!gameBounds.width || !gameBounds.height) return;
  const scaleX = canvas.width / gameBounds.width;
  const scaleY = canvas.height / gameBounds.height;
  const relativeRect = (element) => {
    const rect = element.getBoundingClientRect();
    return {
      x: (rect.left - gameBounds.left) * scaleX,
      y: (rect.top - gameBounds.top) * scaleY,
      width: rect.width * scaleX,
      height: rect.height * scaleY
    };
  };
  const fontFor = (style, scale) => `${style.fontStyle} ${style.fontWeight} ${Math.max(1, parseFloat(style.fontSize) * scale)}px ${style.fontFamily}`;
  const wrappedLines = (text, font, maxWidth) => {
    context.font = font;
    const lines = [];
    for (const paragraph of String(text).split("\n")) {
      let line = "";
      for (const word of paragraph.split(/\s+/).filter(Boolean)) {
        const candidate = line ? `${line} ${word}` : word;
        if (line && context.measureText(candidate).width > maxWidth) {
          lines.push(line);
          line = word;
        } else line = candidate;
      }
      lines.push(line);
    }
    return lines;
  };
  context.save();
  context.beginPath();
  context.rect(0, 0, canvas.width, canvas.height);
  context.clip();
  context.textAlign = "center";
  context.textBaseline = "middle";
  for (const tag of game.querySelectorAll(".player-nametag")) {
    const rect = relativeRect(tag);
    if (!rect.width || !rect.height) continue;
    const style = getComputedStyle(tag);
    context.globalAlpha = Number(style.opacity) || 0;
    context.font = fontFor(style, scaleY);
    context.fillStyle = style.color;
    context.shadowColor = "rgba(0,0,0,.7)";
    context.shadowBlur = 3 * scaleY;
    context.fillText(tag.textContent.trim(), rect.x + rect.width / 2, rect.y + rect.height / 2, rect.width);
  }
  context.globalAlpha = 1;
  context.shadowColor = "transparent";
  for (const stack of game.querySelectorAll(".bubble-stack")) {
    if (stack.hidden || getComputedStyle(stack).display === "none") continue;
    if (stack.classList.contains("distant")) {
      const bubble = stack.querySelector(".bubble-distant");
      if (!bubble || getComputedStyle(bubble).display === "none") continue;
      const rect = relativeRect(bubble);
      const style = getComputedStyle(bubble);
      if (distantImage.complete && distantImage.naturalWidth) context.drawImage(distantImage, rect.x, rect.y, rect.width, rect.height);
      context.font = fontFor(style, scaleY);
      context.fillStyle = style.color;
      context.fillText(bubble.textContent.trim(), rect.x + rect.width / 2, rect.y + rect.height / 2);
      continue;
    }
    for (const bubble of stack.querySelectorAll(".bubble")) {
      const rect = relativeRect(bubble);
      if (!rect.width || !rect.height) continue;
      const style = getComputedStyle(bubble);
      context.fillStyle = style.backgroundColor;
      context.shadowColor = "rgba(0,0,0,.12)";
      context.shadowBlur = 2 * scaleX;
      context.shadowOffsetY = scaleY;
      context.beginPath();
      context.roundRect(rect.x, rect.y, rect.width, rect.height, (parseFloat(style.borderTopLeftRadius) || 5) * scaleX);
      context.fill();
      context.shadowColor = "transparent";
      context.shadowOffsetY = 0;
      const padding = parseFloat(style.paddingLeft) * scaleX;
      const font = fontFor(style, scaleY);
      const lineHeight = (parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2) * scaleY;
      const lines = wrappedLines(bubble.textContent.trim(), font, Math.max(1, rect.width - padding * 2));
      context.font = font;
      context.fillStyle = style.color;
      context.textBaseline = "middle";
      const topPadding = parseFloat(style.paddingTop) * scaleY;
      for (let index = 0; index < lines.length; index++) {
        context.fillText(lines[index], rect.x + rect.width / 2, rect.y + topPadding + lineHeight * (index + 0.5), rect.width - padding * 2);
      }
      if (bubble === stack.querySelector(".bubble:last-child") && tailImage.complete && tailImage.naturalWidth) {
        const tailWidth = 40 * scaleX;
        const tailHeight = 16 * scaleY;
        context.drawImage(tailImage, rect.x + (rect.width - tailWidth) / 2, rect.y + rect.height - 2 * scaleY, tailWidth, tailHeight);
      }
    }
  }
  context.restore();
}
function toggleGameRecording() {
  if (gameRecorder?.state === "recording") stopGameRecording();
  else startGameRecording();
}
recordVideoButton.addEventListener("click", toggleGameRecording);
recordIndicatorButton.addEventListener("click", stopGameRecording);
document.getElementById("video-recorded-hooray").addEventListener("click", hideRecordedNotification);
document.addEventListener("keydown", (event) => {
  if (event.code !== "F12") return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (!event.repeat) toggleGameRecording();
}, true);
chatButton.addEventListener("mouseenter", () => {
  if (!chatHasHover) return;
  if (menuOpen || !backpackPanel.hidden) return;
  if (!chatPanel.hidden) {
    beginChatHover();
    return;
  }
  clearTimeout(chatRevealTimer);
  chatRevealTimer = setTimeout(() => {
    if (chatButton.matches(":hover") && !menuOpen && backpackPanel.hidden) {
      setChatOpen(true);
      chatPanel.classList.add("is-hover-revealed", "is-idle-ui", "is-opening-hover");
      requestAnimationFrame(() => requestAnimationFrame(() => {
        chatPanel.classList.remove("is-opening-hover");
        if (!chatPanel.hidden && chatIsHovered()) chatPanel.classList.remove("is-idle-ui");
      }));
    }
  }, CHAT_HOVER_DELAY_MS);
});
chatButton.addEventListener("mouseleave", endChatHover);
chatPanel.addEventListener("mouseenter", beginChatHover);
chatPanel.addEventListener("mouseleave", endChatHover);
chatPanel.addEventListener("focusin", () => {
  chatPanel.classList.remove("is-hover-revealed");
  wakeChat();
});
chatPanel.addEventListener("focusout", () => requestAnimationFrame(scheduleChatFade));
chatInput.addEventListener("focus", () => {
  if (!chatDraft) return;
  chatInput.value = chatDraft;
  chatDraft = "";
  updateChatTyping();
});
chatInput.addEventListener("blur", () => {
  if (!chatInput.value) return;
  chatDraft = chatInput.value;
  chatInput.value = "";
  updateChatTyping();
  fadeChatUi();
});
chatInput.addEventListener("input", () => {
  updateChatTyping();
  wakeChat();
});
chatInput.addEventListener("keydown", wakeChat);
chatButton.addEventListener("click", () => {
  setMenuOpen(false);
  if (!backpackPanel.hidden) setBackpackOpen(false);
  if (chatPanel.hidden || chatPanel.classList.contains("is-hover-revealed") || chatPanel.classList.contains("is-opening-hover")) {
    setChatOpen(true);
    if (!isGuest) chatInput.focus();
  } else {
    setChatOpen(false);
  }
});
backpackButton.addEventListener("click", () => setBackpackOpen(backpackPanel.hidden));
document.getElementById("resume-button").addEventListener("click", () => setMenuOpen(false));
function updateSettingsDisplay() {
  shiftLockValue.textContent = gameSettings.shiftLockEnabled ? "On" : "Off";
  cameraModeValue.textContent = firstPersonSetting ? "First Person" : "Default (Classic)";
  graphicsModeValue.textContent = gameSettings.graphicsMode === "manual" ? "Manual" : "Automatic";
  const qualityRow = document.getElementById("graphics-quality-row");
  qualityRow.classList.toggle("is-automatic", gameSettings.graphicsMode !== "manual");
  qualityRow.querySelectorAll("button").forEach((button) => {
    button.disabled = gameSettings.graphicsMode !== "manual";
  });
  settingsPage.querySelectorAll("[data-scale]").forEach((scale) => {
    const setting = scale.dataset.scale;
    scale.querySelectorAll("button").forEach((button) => {
      const active = Number(button.dataset.level) <= gameSettings[setting];
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(Number(button.dataset.level) === gameSettings[setting]));
    });
  });
}
function previewVolume() {
  if (volumePreview) {
    volumePreview.pause();
    volumePreview.currentTime = 0;
  }
  volumePreview = new Audio("./oof.ogg");
  volumePreview.volume = gameVolumeGain(gameSettings.volume);
  volumePreview.play().catch(() => {
  });
}
function changeGameSetting(setting, value) {
  if (setting === "camera") {
    firstPersonSetting = !firstPersonSetting;
    updateSettingsDisplay();
    setMenuOpen(false);
    document.dispatchEvent(new CustomEvent("game:camera-mode", { detail: { firstPerson: firstPersonSetting } }));
    return;
  }
  if (setting === "fullscreen") {
    if (Boolean(value) !== isFullscreen()) toggleFullscreen();
    return;
  }
  if (setting === "graphicsMode") gameSettings.graphicsMode = gameSettings.graphicsMode === "automatic" ? "manual" : "automatic";
  else if (setting === "shiftLockEnabled") gameSettings.shiftLockEnabled = Boolean(value);
  else {
    if (setting === "graphicsQuality" && gameSettings.graphicsMode !== "manual") return;
    gameSettings[setting] = Math.max(setting === "volume" ? 0 : 1, Math.min(10, value));
  }
  saveGameSettings(gameSettings);
  updateSettingsDisplay();
  document.dispatchEvent(new CustomEvent("game:settings-changed", { detail: { ...gameSettings } }));
  if (setting === "volume") previewVolume();
}
settingsPage.querySelectorAll("[data-scale]").forEach((scale) => {
  const setting = scale.dataset.scale;
  const firstLevel = setting === "volume" ? 0 : 1;
  for (let level2 = firstLevel; level2 <= 10; level2++) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.level = String(level2);
    button.setAttribute("aria-label", setting === "volume" && level2 === 0 ? "Volume 0, muted" : `${setting === "graphicsQuality" ? "Graphics quality" : setting === "sensitivity" ? "Mouse sensitivity" : "Volume"} ${level2}`);
    button.addEventListener("click", () => changeGameSetting(setting, level2));
    scale.append(button);
  }
});
settingsPage.querySelectorAll(".settings-arrow[data-setting]").forEach((button) => {
  button.addEventListener("click", () => {
    const { setting } = button.dataset;
    const delta = Number(button.dataset.delta);
    changeGameSetting(setting, setting === "fullscreen" || setting === "shiftLockEnabled" ? delta > 0 : gameSettings[setting] + delta);
  });
});
updateSettingsDisplay();
function isFullscreen() {
  return Boolean(
    document.fullscreenElement || document.webkitFullscreenElement || document.webkitCurrentFullScreenElement || document.webkitIsFullScreen
  );
}
function updateFullscreenButton() {
  const enabled = isFullscreen();
  fullscreenValue.textContent = enabled ? "On" : "Off";
}
var lockedKeyboard = null;
var keyboardLockPending = null;
async function lockEscapeInFullscreen() {
  const contexts = host ? [window.parent, window] : [window];
  for (const context of contexts) {
    const keyboard = context.navigator?.keyboard;
    if (!keyboard?.lock) continue;
    try {
      await keyboard.lock(["Escape"]);
      if (!isFullscreen()) {
        keyboard.unlock();
        return;
      }
      lockedKeyboard = keyboard;
      return;
    } catch (error) {
      console.warn("Could not reserve Escape for the game", error);
    }
  }
}
function handleFullscreenChange() {
  updateFullscreenButton();
  if (isFullscreen()) {
    if (!lockedKeyboard && !keyboardLockPending) {
      keyboardLockPending = lockEscapeInFullscreen().finally(() => {
        keyboardLockPending = null;
      });
    }
  } else {
    lockedKeyboard?.unlock();
    lockedKeyboard = null;
  }
}
async function toggleFullscreen() {
  try {
    if (isFullscreen()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen || document.webkitCancelFullScreen;
      await exit?.call(document);
    } else {
      const root = document.documentElement;
      const request = root.requestFullscreen || root.webkitRequestFullscreen || root.webkitRequestFullScreen;
      if (request === root.requestFullscreen) {
        try {
          await request.call(root, { keyboardLock: "browser" });
        } catch (error) {
          if (error?.name !== "NotSupportedError") throw error;
          await request.call(root);
        }
      } else {
        await request?.call(root);
      }
    }
  } catch (error) {
    console.warn("Fullscreen could not be changed", error);
  }
  updateFullscreenButton();
}
document.addEventListener("fullscreenchange", handleFullscreenChange);
document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
updateFullscreenButton();
document.addEventListener("game:camera-mode-changed", (event) => {
  firstPersonSetting = Boolean(event.detail?.firstPerson);
  updateSettingsDisplay();
});
var leaveButton = document.getElementById("leave-button");
var resetButton = document.getElementById("reset-button");
leaveButton.addEventListener("click", () => showMenuConfirmation("leave", leaveButton));
resetButton.addEventListener("click", () => showMenuConfirmation("reset", resetButton));
menuConfirmNo.addEventListener("click", () => clearMenuConfirmation(true));
menuConfirmYes.addEventListener("click", () => {
  const kind = confirmationKind;
  setMenuOpen(false);
  if (kind === "leave") {
    leaveGameRoom();
    if (new URLSearchParams(window.location.search).has("studio")) window.parent.postMessage({ type: "studio:stop" }, window.location.origin);
    else if (host) host.navigate("home");
    else window.location.href = "./index.html";
  } else if (kind === "reset") {
    document.dispatchEvent(new Event("game:reset"));
  }
});
function handleEscapeKey() {
  if (confirmationKind) {
    clearMenuConfirmation(true);
    return;
  }
  const typing = document.activeElement instanceof HTMLElement && document.activeElement.matches('input, textarea, [contenteditable="true"]');
  if (menuOpen) setMenuOpen(false);
  else if (selectedPlayerId !== null) closePlayerActionMenu();
  else if (!backpackPanel.hidden) setBackpackOpen(false);
  else if (typing) {
    chatInput.blur();
    document.dispatchEvent(new Event("game:chat-resume-camera"));
  } else setMenuOpen(true);
}
function handleParentFullscreenKeydown(event) {
  if (event.key !== "Escape" || !isFullscreen()) return;
  event.preventDefault();
  handleEscapeKey();
}
if (host) window.parent.document.addEventListener("keydown", handleParentFullscreenKeydown);
document.addEventListener("keydown", (event) => {
  if (event.key === "F11" && isFullscreen()) {
    event.preventDefault();
    if (!event.repeat) toggleFullscreen();
    return;
  }
  if (event.key === "Escape" && isFullscreen()) event.preventDefault();
  if (confirmationKind) {
    if (event.key === "Escape") handleEscapeKey();
    return;
  }
  const typing = event.target instanceof HTMLElement && event.target.matches('input, textarea, [contenteditable="true"]');
  const onControl = event.target instanceof HTMLElement && event.target.closest('button, a, select, [role="button"]');
  if (event.code === "Backquote" && !typing && !event.repeat) {
    event.preventDefault();
    setBackpackOpen(backpackPanel.hidden);
  } else if ((event.key === "/" || event.key === "Enter" && !onControl) && !typing && menuPanel.hidden) {
    event.preventDefault();
    setChatOpen(true);
    if (!isGuest) chatInput.focus();
  } else if (event.key === "Escape") {
    handleEscapeKey();
  }
});
quickChatPanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-quick-chat]");
  const phraseId = button?.dataset.quickChat;
  if (!isGuest || !phraseId || !quickChatPhrases[phraseId] || sessionTerminated) return;
  fadeChatUi();
  queueChatMessage(quickChatPhrases[phraseId], "quick-chat", phraseId);
});
document.getElementById("chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  chatInput.value = "";
  updateChatTyping();
  chatInput.blur();
  document.dispatchEvent(new Event("game:chat-resume-camera"));
  if (!message || sessionTerminated) return;
  fadeChatUi();
  const emoteCommand = message.match(/^\/(?:e|emote)\s+(dance|dance2|dance3|wave|point|stop)$/i);
  if (emoteCommand) {
    const command = emoteCommand[1].toLowerCase();
    if (command === "stop") {
      document.dispatchEvent(new CustomEvent("game:play-r6-dance", { detail: { stop: true } }));
    } else {
      const assetId = chooseR6EmoteId(command);
      if (assetId) document.dispatchEvent(new CustomEvent("game:play-r6-dance", { detail: { assetId } }));
    }
  } else if (message === "/help" || message === "/?") {
    appendChat("", "Chat commands: /help, /clear, /e dance, /e dance2, /e dance3, /e wave, /e point, and /e stop.", true);
  } else if (message === "/clear") {
    chatMessages.replaceChildren();
  } else queueChatMessage(message);
});
async function loadUsername() {
  try {
    const user = host?.user || await (host?.userPromise || (host?.websim || window.websim)?.getUser());
    isGuest = !user?.id || !user.username || user.username === "anonymous";
    if (!isGuest) {
      username = user.username;
      myUserId = user.id;
    }
  } catch (error) {
    console.warn("Could not load Websim username", error);
  }
  chatForm.hidden = isGuest;
  quickChatPanel.hidden = !isGuest;
  chatIntro.textContent = isGuest ? "Choose a Quick Chat message." : "Please chat '/?' for a list of commands";
  hudUsername.textContent = username;
  renderPlayers();
  startGameFriends();
}
async function connectChat() {
  const gameParams = new URLSearchParams(window.location.search);
  const gameId = gameParams.get("place") || "baseplate";
  if (isStudioPlaytest) {
    window.gameMultiplayerReady = true;
    document.dispatchEvent(new Event("game:multiplayer-ready"));
    return;
  }
  const socketApi = getSocketApi();
  if (!socketApi) {
    setConnectionStatus("Waiting for multiplayer service\u2026");
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connectChat, 1500);
    return;
  }
  if (sessionTerminated || joiningRoom || socket) return;
  joiningRoom = true;
  setConnectionStatus("Connecting to game server\u2026");
  const generation = ++connectionGeneration;
  try {
    const preferredServerId = Number(gameParams.get("server"));
    const requestedServerId = () => currentServerId || (Number.isInteger(preferredServerId) && preferredServerId >= 1 && preferredServerId <= 9999 ? preferredServerId : void 0);
    const joined = await socketApi.joinRoom();
    if (sessionTerminated || generation !== connectionGeneration) {
      joined.close?.();
      return;
    }
    socket = joined;
    let joinSessionId = null;
    const sendJoin = () => {
      joinSessionId = crypto.randomUUID();
      joined.send({ type: "join-place", protocolVersion: 3, placeId: gameId, serverId: requestedServerId(), sessionId: joinSessionId, ...isGuest ? { guestId: guestIdentity } : {} });
    };
    joined.onmessage = (event) => {
      if (sessionTerminated || socket !== joined) return;
      let message;
      try {
        message = JSON.parse(event.data);
      } catch {
        return;
      }
      if (!message || typeof message !== "object") return;
      if (message.type === "session-failed") {
        sessionTerminated = true;
        window.gameSessionTerminated = true;
        connectionReady = false;
        window.gameMultiplayerReady = false;
        window.gameServerSession = null;
        pendingChats.length = 0;
        clearTimeout(pendingChatTimer);
        failPendingChats("Session failed: Only available with one session.");
        chatInput.disabled = true;
        setConnectionStatus();
        sessionFailedBanner.hidden = false;
        document.dispatchEvent(new Event("game:session-failed"));
        joined.close?.();
        return;
      }
      if (typeof message.type === "string" && message.type.startsWith("horrific-")) {
        document.dispatchEvent(new CustomEvent("game:horrific-message", { detail: message }));
        return;
      }
      if (Object.hasOwn(message, "placeId") && (!connectionReady || message.placeId !== gameId || message.serverId !== currentServerId)) return;
      if (message.type === "admin-result") {
        const pending = pendingChatMessages.get(message.clientMessageId);
        if (pending) {
          clearTimeout(pending.timer);
          pending.line.remove();
          pendingChatMessages.delete(message.clientMessageId);
        }
        document.dispatchEvent(new CustomEvent("game:admin-message", { detail: message }));
        return;
      }
      if (message.type === "admin-effect") {
        document.dispatchEvent(new CustomEvent("game:admin-message", { detail: message }));
        return;
      }
      if (message.type === "welcome") {
        setConnectionStatus();
        const reconnecting = myConnectionId !== null;
        myConnectionId = message.id;
        connectionReady = true;
        leaveSent = false;
        rejoinRequested = false;
        rosterRequestPending = false;
        initialStatePending = true;
        lastSentState = null;
        players.clear();
        for (const player of message.players) players.set(player.id, player);
        if (isGuest && players.get(message.id)?.username) {
          username = players.get(message.id).username;
          hudUsername.textContent = username;
        }
        window.gameNetworkAvatar = players.get(message.id)?.avatar || null;
        if (window.gameNetworkAvatar) {
          document.dispatchEvent(new CustomEvent("game:network-avatar", {
            detail: window.gameNetworkAvatar
          }));
        }
        window.gameMultiplayerReady = true;
        currentServerId = message.serverId;
        window.gameServerSession = {
          gameId,
          serverId: currentServerId,
          sessionId: joinSessionId,
          ...isGuest ? { username } : {}
        };
        document.dispatchEvent(new CustomEvent("game:server-joined", { detail: window.gameServerSession }));
        renderPlayers();
        document.dispatchEvent(new CustomEvent("game:connection-id", {
          detail: { id: myConnectionId, reconnecting }
        }));
        emitPlayerRoster();
        document.dispatchEvent(new Event("game:multiplayer-ready"));
        if (sendLocalState(true)) initialStatePending = false;
        if (window.gameAvatarLoaded && window.gameCurrentAvatar) {
          joined.send({ type: "avatar", avatar: window.gameCurrentAvatar });
        }
        if (localTeamState) joined.send({ type: "team", ...localTeamState });
        if (localLeaderboardStats.length) joined.send({ type: "leaderstats", values: localLeaderboardStats });
        for (const [setting, value] of pendingStudioSettings) joined.send({ type: "studio-player-setting", setting, value });
        pendingStudioSettings.clear();
        flushPendingChats();
      } else if (message.type === "join") {
        if (!message.player || typeof message.player.id !== "string") return;
        players.set(message.player.id, message.player);
        const joinedUsername = message.player.username;
        if (!isGuest && joinedUsername && friendKey(joinedUsername) !== friendKey(username)) {
          void (async () => {
            if (!friendshipLoaded) {
              try {
                await refreshGameFriends();
              } catch {
                return;
              }
            }
            if (friendStatuses.get(friendKey(joinedUsername)) === "friends") {
              appendChat("", `[System]: Your friend ${joinedUsername} has joined the game!`, true, false, "friend-join-notice");
            }
          })();
        }
        renderPlayers();
        emitPlayerRoster();
        document.dispatchEvent(new CustomEvent("game:player-snapshot", {
          detail: { players: [message.player], localPlayerId: myConnectionId }
        }));
      } else if (message.type === "player-update") {
        if (!message.player || typeof message.player.id !== "string") return;
        players.set(message.player.id, message.player);
        renderPlayers();
        emitPlayerRoster();
        document.dispatchEvent(new CustomEvent("game:player-snapshot", {
          detail: { players: [message.player], localPlayerId: myConnectionId }
        }));
      } else if (message.type === "roster") {
        if (!Array.isArray(message.players)) return;
        rosterRequestPending = false;
        players.clear();
        for (const player of message.players) {
          if (player && typeof player.id === "string") players.set(player.id, player);
        }
        renderPlayers();
        emitPlayerRoster();
        document.dispatchEvent(new CustomEvent("game:player-snapshot", {
          detail: { players: [...players.values()], localPlayerId: myConnectionId }
        }));
      } else if (message.type === "left") {
        players.delete(message.id);
        renderPlayers();
        document.dispatchEvent(new CustomEvent("game:player-left", { detail: { id: message.id } }));
        emitPlayerRoster();
      } else if (message.type === "chat") {
        const ownMessage = settleOwnChat(message);
        if (!ownMessage) {
          appendChat(message.from, message.text, false, false, "", message.usernameColor);
          document.dispatchEvent(new CustomEvent("game:chat-bubble", {
            detail: { text: message.text, playerId: message.id }
          }));
        }
      } else if (message.type === "chat-error") {
        const pending = pendingChatMessages.get(message.clientMessageId);
        if (pending) {
          clearTimeout(pending.timer);
          pending.line.classList.remove("pending", "delayed");
          pending.line.classList.add("failed");
          pending.line.title = message.reason || "Message was not delivered.";
          pendingChatMessages.delete(message.clientMessageId);
        }
        if (message.cooldownSeconds) showChatCooldown(Date.now() + Math.max(1, Number(message.cooldownSeconds)) * 1e3);
      } else if (message.type === "player-correction") {
        document.dispatchEvent(new CustomEvent("game:player-correction", {
          detail: { x: message.x, y: message.y, z: message.z }
        }));
      } else if (message.type === "classic-tool") {
        document.dispatchEvent(new CustomEvent("game:classic-tool-remote", { detail: message }));
      } else if (message.type === "classic-explosion") {
        document.dispatchEvent(new CustomEvent("game:classic-explosion", { detail: message }));
      } else if (message.type === "classic-projectile") {
        document.dispatchEvent(new CustomEvent("game:classic-projectile", { detail: message }));
      } else if (message.type === "banana-slip") {
        document.dispatchEvent(new CustomEvent("game:banana-slip-remote", { detail: message }));
      } else if (message.type === "classic-hit") {
        document.dispatchEvent(new CustomEvent("game:damage", { detail: { amount: message.amount } }));
      } else if (message.type === "sword-swing") {
        document.dispatchEvent(new CustomEvent("game:sword-swing-remote", { detail: { id: message.id } }));
      } else if (message.type === "gear-sound") {
        document.dispatchEvent(new CustomEvent("game:gear-sound-remote", { detail: { id: message.id, kind: message.sound } }));
      } else if (message.type === "gear-use") {
        document.dispatchEvent(new CustomEvent("game:gear-action-remote", { detail: { id: message.id } }));
      } else if (message.type === "land-impact") {
        document.dispatchEvent(new CustomEvent("game:land-impact-remote", { detail: { id: message.id } }));
      } else if (message.type === "studio-player-setting") {
        document.dispatchEvent(new CustomEvent("game:player-setting", { detail: { setting: message.setting, value: message.value } }));
      } else if (message.type === "sword-hit") {
        document.dispatchEvent(new CustomEvent("game:sword-hit", { detail: { amount: message.amount } }));
      } else if (message.type === "snapshot") {
        const incomingPlayers = message.players;
        if (!Array.isArray(incomingPlayers)) return;
        let rosterChanged = false;
        const mergedPlayers = [];
        for (const player of incomingPlayers) {
          if (!player || typeof player.id !== "string") continue;
          if (players.has(player.id)) Object.assign(players.get(player.id), player);
          else if (typeof player.username === "string") {
            players.set(player.id, player);
            rosterChanged = true;
          } else {
            if (!rosterRequestPending && connectionReady) {
              rosterRequestPending = true;
              joined.send({ type: "request-roster" });
            }
            continue;
          }
          mergedPlayers.push(players.get(player.id));
        }
        if (rosterChanged) {
          renderPlayers();
          emitPlayerRoster();
        }
        document.dispatchEvent(new CustomEvent("game:player-snapshot", {
          detail: { players: mergedPlayers, localPlayerId: myConnectionId }
        }));
      } else if (message.type === "rejoin-required") {
        if (leaveSent || rejoinRequested || sessionTerminated) return;
        rejoinRequested = true;
        connectionReady = false;
        lastSentState = null;
        players.clear();
        renderPlayers();
        emitPlayerRoster();
        setConnectionStatus("Rejoining game server\u2026");
        sendJoin();
      } else if (message.type === "session-replaced") {
        leaveGameRoom();
        sessionTerminated = true;
        window.gameSessionTerminated = true;
        connectionReady = false;
        pendingChats.length = 0;
        clearTimeout(pendingChatTimer);
        failPendingChats("Session replaced before this message was delivered.");
        chatInput.disabled = true;
        sessionReplacedBanner.hidden = false;
        document.dispatchEvent(new Event("game:session-replaced"));
        joined.close?.();
      }
    };
    joined.onreconnect = () => {
      if (socket !== joined || sessionTerminated) return;
      rejoinRequested = true;
      const queuedIds = new Set(pendingChats.map((chat) => chat.clientMessageId));
      for (const [clientMessageId, pending] of pendingChatMessages) {
        if (!queuedIds.has(clientMessageId)) pendingChats.push({ type: pending.type || "chat", ...pending.phraseId ? { phraseId: pending.phraseId } : { text: pending.text }, clientMessageId });
      }
      connectionReady = false;
      rosterRequestPending = false;
      lastSentState = null;
      window.gameServerSession = null;
      document.dispatchEvent(new Event("game:multiplayer-disconnected"));
      players.clear();
      renderPlayers();
      emitPlayerRoster();
      setConnectionStatus("Connection lost. Rejoining\u2026");
      sendJoin();
    };
    joined.onclose = (event) => {
      if (socket !== joined) return;
      const queuedIds = new Set(pendingChats.map((chat) => chat.clientMessageId));
      for (const [clientMessageId, pending] of pendingChatMessages) {
        if (!queuedIds.has(clientMessageId)) pendingChats.push({ type: pending.type || "chat", ...pending.phraseId ? { phraseId: pending.phraseId } : { text: pending.text }, clientMessageId });
      }
      socket = null;
      connectionReady = false;
      rosterRequestPending = false;
      window.gameMultiplayerReady = false;
      window.gameServerSession = null;
      players.clear();
      renderPlayers();
      emitPlayerRoster();
      document.dispatchEvent(new Event("game:multiplayer-disconnected"));
      clearTimeout(pendingChatTimer);
      if (!sessionTerminated && event?.code >= 4e3 && event.code < 5e3) {
        const message = event.reason === "Selected server is full" && gameParams.has("friendJoin") ? "Server is currently full. Try again later!" : event.reason || "Could not join this server.";
        failPendingChats(message);
        pendingChats.length = 0;
        setConnectionStatus(message, true);
      } else if (!sessionTerminated) {
        setConnectionStatus("Connection lost. Rejoining\u2026");
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(connectChat, 1e3);
      }
    };
    sendJoin();
  } catch (error) {
    if (sessionTerminated || generation !== connectionGeneration) return;
    console.warn("Live chat unavailable", error);
    const failedSocket = socket;
    socket = null;
    connectionReady = false;
    window.gameMultiplayerReady = false;
    window.gameServerSession = null;
    try {
      failedSocket?.close?.();
    } catch {
    }
    setConnectionStatus("Could not connect. Retrying\u2026");
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connectChat, 2e3);
  } finally {
    joiningRoom = false;
  }
}
window.addEventListener("pagehide", () => {
  leaveGameRoom();
  clearTimeout(friendPollTimer);
  if (host) window.parent.document.removeEventListener("keydown", handleParentFullscreenKeydown);
  lockedKeyboard?.unlock();
  sessionTerminated = true;
  connectionGeneration++;
  clearTimeout(reconnectTimer);
  clearTimeout(pendingChatTimer);
  socket?.close?.();
});
loadUsername();
if (window.gameClientReady) connectChat();
else document.addEventListener("game:client-ready", connectChat, { once: true });
