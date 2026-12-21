// larpblox_v8/music.js
var builtInTracks = [
  { id: "press-start", name: "Press Start", src: "./Press Start.mp3" },
  { id: "fade", name: "Alan Walker - Fade", src: "./fade.mp3" },
  { id: "alone", name: "Marshmello - Alone", src: "./Alone.mp3" },
  { id: "unity", name: "TheFatRat - Unity", src: "./Unity.mp3" }
];
if (!document.documentElement.classList.contains("framed")) {
  let playableTracks2 = function() {
    return allTracks.filter((track) => !excluded.has(track.id));
  }, notify2 = function() {
    window.dispatchEvent(new CustomEvent("larpblox-music-change", { detail: { track: current?.id || "", muted } }));
  }, play2 = function() {
    if (!sitePage || !current) return;
    audio.play().catch(() => {
    });
  }, setCurrent2 = function(track, persist = true) {
    current = track || null;
    if (!current) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      notify2();
      return;
    }
    audio.src = current.src;
    audio.load();
    if (persist) {
      preferredTrackId = current.id;
      try {
        sessionStorage.setItem(trackKey, current.id);
      } catch {
      }
    }
    notify2();
    play2();
  }, changeTrack2 = function(id) {
    const next = playableTracks2().find((track) => track.id === id);
    if (next) setCurrent2(next);
  }, addTrack2 = function(track) {
    if (!track || typeof track.id !== "string" || typeof track.name !== "string" || typeof track.src !== "string") return;
    allTracks = [...allTracks.filter((entry) => entry.id !== track.id), track];
    excluded.delete(track.id);
    notify2();
  };
  playableTracks = playableTracks2, notify = notify2, play = play2, setCurrent = setCurrent2, changeTrack = changeTrack2, addTrack = addTrack2;
  const trackKey = "larpblox-music-track";
  const muteKey = "larpblox-music-muted";
  let preferredTrackId = null;
  let savedMuted = false;
  try {
    preferredTrackId = sessionStorage.getItem(trackKey);
    savedMuted = localStorage.getItem(muteKey) === "true";
  } catch {
  }
  let allTracks = [...builtInTracks];
  let excluded = /* @__PURE__ */ new Set();
  let current = builtInTracks[Math.floor(Math.random() * builtInTracks.length)];
  let sitePage = true;
  let muted = savedMuted;
  const audio = new Audio(current.src);
  audio.volume = 0.35;
  audio.muted = muted;
  audio.preload = "metadata";
  async function refreshTracks() {
    const response = await fetch("/api/music-tracks", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    const customTracks = Array.isArray(data.tracks) ? data.tracks.filter(
      (track) => typeof track?.id === "string" && typeof track?.name === "string" && typeof track?.src === "string"
    ) : [];
    allTracks = [...builtInTracks, ...customTracks.filter((track) => !builtInTracks.some((base) => base.id === track.id))];
    excluded = new Set(Array.isArray(data.excluded) ? data.excluded : []);
    const available = playableTracks2();
    const preferred = available.find((track) => track.id === preferredTrackId);
    if (preferred) setCurrent2(preferred);
    else if (!available.some((track) => track.id === current?.id)) setCurrent2(available[0] || null);
    else notify2();
  }
  async function setExcluded(id, value) {
    const response = await fetch(`/api/music-tracks/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ excluded: Boolean(value) })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Could not update this music.");
    if (data.excluded) excluded.add(id);
    else excluded.delete(id);
    if (current?.id === id && data.excluded) setCurrent2(playableTracks2()[0] || null);
    else notify2();
    return data;
  }
  audio.addEventListener("ended", () => {
    const others = playableTracks2().filter((track) => track.id !== current?.id);
    const next = others[Math.floor(Math.random() * others.length)] || playableTracks2()[0];
    if (next) changeTrack2(next.id);
  });
  window.larpbloxMusic = {
    get tracks() {
      return playableTracks2();
    },
    get allTracks() {
      return allTracks.map((track) => ({ ...track, excluded: excluded.has(track.id) }));
    },
    get state() {
      return { track: current?.id || "", muted };
    },
    changeTrack: changeTrack2,
    refreshTracks,
    setExcluded,
    addTrack: addTrack2,
    resume: play2,
    setMuted(value) {
      muted = Boolean(value);
      audio.muted = muted;
      try {
        localStorage.setItem(muteKey, String(muted));
      } catch {
      }
      notify2();
      if (!muted) play2();
    },
    setSitePage(value) {
      sitePage = Boolean(value);
      if (sitePage) play2();
      else audio.pause();
    }
  };
  refreshTracks().catch((error) => console.warn("Could not load music list", error));
  document.addEventListener("pointerdown", play2, { passive: true });
  document.addEventListener("keydown", play2);
  play2();
  Promise.resolve(window.websim?.getUser()).then(async (user) => {
    if (!user?.id || user.username === "anonymous") return;
    const key = `larpblox-start-recorded:${user.id}`;
    try {
      if (sessionStorage.getItem(key) === "true") return;
      const response = await fetch("/api/settings/start", { method: "POST" });
      if (response.ok) sessionStorage.setItem(key, "true");
    } catch {
    }
  }).catch(() => {
  });
} else {
  const resumeHost = () => window.parent.larpbloxMusic?.resume();
  document.addEventListener("pointerdown", resumeHost, { passive: true });
  document.addEventListener("keydown", resumeHost);
}
var playableTracks;
var notify;
var play;
var setCurrent;
var changeTrack;
var addTrack;
