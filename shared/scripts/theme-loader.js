// Dynamically load theme CSS based on URL path

function getThemeFromPath() {
  const path = window.location.pathname.split('/');
  // path[1] will be 'eds-whitelabel', 'eds-newco', etc.
  if (path[1] && path[1].startsWith('eds-')) {
    return path[1];
  }
  return null;
}

function loadThemeCSS() {
  const theme = getThemeFromPath();
  if (theme) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/${theme}/styles/theme.css`;
    document.head.appendChild(link);
  }
  // Always load global style.css
  const globalLink = document.createElement('link');
  globalLink.rel = 'stylesheet';
  globalLink.href = `/style.css`;
  document.head.appendChild(globalLink);
}

loadThemeCSS();