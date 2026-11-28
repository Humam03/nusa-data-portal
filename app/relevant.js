// The upgrade from hash-routed starter links to page links.

export function makeLinksRelevant() {
  const page = document.body.dataset.page || 'overview';
  document.querySelectorAll('a').forEach((anchor) => {
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;
    if (page === 'overview' && href === 'index.html') anchor.setAttribute('aria-current', 'page');
  });
}
