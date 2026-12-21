const publishedPlace = new URLSearchParams(window.location.search).has('place');
if (publishedPlace) {
  let placeTitle = 'Game';
  try {
    if (window.parent !== window && window.parent.location.origin === window.location.origin) {
      const parentTitle = window.parent.document.title;
      if (parentTitle && !['Baseplate', 'Baseplate Game'].includes(parentTitle)) placeTitle = parentTitle;
    }
  } catch { /* The published name will load from the game API. */ }
  document.title = placeTitle;
  document.querySelector('meta[name="game-title"]').content = placeTitle;
}
try {
  if (window.parent !== window && window.parent.location.origin === window.location.origin) {
    window.parent.__larpbloxHost?.coverGameFrame?.(window, window.location.search, publishedPlace ? null : document.title);
  }
} catch {
  // A standalone game or Studio playtest has no home route frame to cover.
}
