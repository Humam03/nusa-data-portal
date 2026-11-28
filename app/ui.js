// Shared document chrome. Every page runs renderShell() before its own content
// module. All links are relative so the dossier works from a local folder.

import { meta, navLinks } from './data.js';

const getPage = () => document.body.dataset.page || 'overview';

export function escape(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

export function slug(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function isCurrent(item) {
  const page = getPage();
  return item.key === page || (page === 'overview' && item.key === 'overview');
}

export function renderShell() {
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = `${location.pathname.split('/').pop() || 'index.html'}#main-content`;
  skip.textContent = 'Skip to content';

  const top = document.createElement('div');
  top.className = 'gov-strip';
  top.innerHTML = `<div class="shell gov-strip-inner">
    <span class="gov-mark" aria-hidden="true">ND</span>
    <span>${escape(meta.agency)}</span>
    <span class="gov-edition">Statistical release · ${escape(meta.dataCutoff)}</span>
  </div>`;

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `<div class="shell header-inner">
    <a class="brand" href="index.html" aria-label="${escape(meta.siteName)} home">
      <span class="brand-mark" aria-hidden="true">N</span>
      <span class="brand-copy"><strong>${escape(meta.siteName)}</strong><small>National statistics portal</small></span>
    </a>
    <nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">
      <ul class="nav-list">${navLinks.map((item) => `<li><a href="${item.href}"${isCurrent(item) ? ' aria-current="page"' : ''}>${escape(item.label)}</a></li>`).join('')}</ul>
    </nav>
  </div>`;

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `<div class="shell footer-grid">
    <div>
      <a class="footer-brand" href="index.html">${escape(meta.siteName)}</a>
      <p>${escape(meta.agency)} · Statistical release ${escape(meta.referencePeriod)}</p>
      <p class="fine-print">A demonstration national statistics portal. Figures are drawn from public reporting and adjusted for the reference period.</p>
    </div>
    <nav aria-label="Footer">
      <h2>Explore</h2>
      <ul class="footer-links">${navLinks.slice(1, 7).map((item) => `<li><a href="${item.href}">${escape(item.label)}</a></li>`).join('')}</ul>
    </nav>
    <div>
      <h2>Data notes</h2>
      <ul class="footer-links">
        <li><a href="about.html">Methodology</a></li>
        <li><a href="about.html#sources">Sources</a></li>
        <li><a href="about.html#calendar">Release calendar</a></li>
        <li><a href="about.html#accessibility">Accessibility</a></li>
      </ul>
    </div>
    <div class="footer-meta">
      <p>Reference period<br><strong>${escape(meta.referencePeriod)}</strong></p>
      <p>Last published<br><strong>${escape(meta.published)}</strong></p>
      <p><a href="about.html">How to cite this portal</a></p>
    </div>
  </div>`;

  document.body.prepend(skip, top, header);
  document.body.append(footer);
}

export function pageMasthead({ eyebrow, title, summary, metaLine = '' }) {
  return `<header class="page-head">
    <div class="shell">
      <p class="eyebrow">${escape(eyebrow)}</p>
      <h1>${escape(title)}</h1>
      <p class="lede">${escape(summary)}</p>
      <div class="page-meta">
        <span>Reference period: ${escape(meta.referencePeriod)}</span>
        <span>Last published: ${escape(meta.published)}</span>
        ${metaLine ? `<span>${metaLine}</span>` : ''}
      </div>
    </div>
  </header>`;
}

export function breadcrumbs(items) {
  return `<nav class="breadcrumbs shell" aria-label="Breadcrumb"><ol>${items
    .map((item, index) => `<li>${item.href ? `<a href="${item.href}">${escape(item.label)}</a>` : `<span aria-current="page">${escape(item.label)}</span>`}</li>`)
    .join('')}</ol></nav>`;
}

export function status(ready = false) {
  window.__shotReady = ready;
}
