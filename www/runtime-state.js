try {
  if (window.parent !== window && window.parent.location.origin === window.location.origin) {
    document.documentElement.classList.add('framed');
  }
} catch {}

// Routed pages render inside the home page's iframe and must use its shared
// header and sidebar instead of drawing a second copy of the site chrome.
try {
  if (window.parent !== window && window.parent.document.getElementById('route-frame')?.contentWindow === window) {
    document.documentElement.classList.add('framed');
  }
} catch {}

function applyLarpbloxTheme() {
  document.documentElement.dataset.theme = 'default';
  const logoPath = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACAWGBwYFCAcGhwkIiAmMFA0MCwsMGJGSjpQdGZ6eHJmcG6AkLicgIiuim5woNqirr7EztDOfJri8uDI8LjKzsb/2wBDASIkJDAqMF40NF7GhHCExsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsb/wAARCAAPAEADASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAgMEAQD/xAApEAACAQMDAgQHAAAAAAAAAAABAgMABBEFEiETcRUyQZEUIiMxQ1GB/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQAD/8QAGBEBAAMBAAAAAAAAAAAAAAAAAAIRISL/2gAMAwEAAhEDEQA/AI00+1jtoJLyd42mBIAXIAorfSFltXk6hLsT0cDhgPWlQ6oEihSa2jmMPCsxORXHWrkSRtGRGifjXynmjWlxU+H6YLX4g3Exj3bM49fatl0qzS1aQPNwmRIMMpP8qObUjLaNAYVXdJ1Mj7Z7U5daCQukVpGjOu1iDx7UabiobRbdY2LNKuI9/UONvap7zTIo722t4XbMwBJb0zReOYZnS2UOybMlieO1A+s7gGNpEZQoUSHkirVyY2lWr9QQXTZhYCTeuAopV5paWNuzTzfUZsRKozuH7Na2sklitrCrOwZzz83OeaGbWJriGaOaNHDnK5Hk7U6OX//Z';
  document.querySelectorAll('.site-header .brand img').forEach(logo => {
    if (!logo.src.endsWith(logoPath)) logo.src = logoPath;
    logo.alt = 'CatsBlox';
    logo.closest('.brand')?.setAttribute('aria-label', 'CatsBlox Home');
  });
  window.dispatchEvent(new Event('larpblox-theme-change'));
}

window.larpbloxTheme = {
  get current() {
    return document.documentElement.dataset.theme || 'default';
  },
  set() {
    applyLarpbloxTheme();
  }
};

applyLarpbloxTheme();

document.addEventListener('DOMContentLoaded', () => {
  applyLarpbloxTheme();
});

window.__runtimeReady = Promise.resolve(true);
