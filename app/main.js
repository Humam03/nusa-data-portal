// Static page bootstrap. Each HTML document names its page module through
// data-page; the module renders through the shared shell in ui.js.

window.__shotReady = false;

const page = document.body.dataset.page || 'overview';
const moduleName = page === 'overview' ? 'home' : page;

import(`./pages/${moduleName}.js`).catch((error) => {
  console.error(error);
  const main = document.getElementById('main-content');
  if (main) main.innerHTML = '<div class="shell"><h1>Page unavailable</h1><p>The page module could not be loaded. Check that JavaScript is enabled and reload.</p></div>';
  window.__shotReady = true;
});
