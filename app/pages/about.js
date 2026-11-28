import { meta, releaseCalendar, sources } from '../data.js';
import { escape, pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';

renderShell();
makeLinksRelevant();
document.title = `About and methods | ${meta.siteName}`;

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'About Nusa Data',
  title: 'How the statistics are made',
  summary: 'Nusa Data is a national statistics portal for Indonesia. It publishes a fixed set of demographic, economic and social indicators, with methods and sources attached to every release.',
  metaLine: 'Methods and release information',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">About</span></li></ol></nav>

  <section class="content-section prose" aria-labelledby="purpose">
    <span class="section-number">01 / Purpose</span>
    <h2 id="purpose">The public record, in one place</h2>
    <p>Statistics help a country see itself. Nusa Data brings the headline series together in a consistent structure so that readers can follow population, prices, work, health and schooling over time and across provinces.</p>
    <p>The portal is an independent demonstration, built as a static publication. It uses no tracking, no external fonts and no runtime data feed. Every chart and table is generated from one local dataset, and every page names its reference period.</p>
    <div class="callout"><strong>Status</strong><p>This is a demonstration portal, not a live service of Badan Pusat Statistik. The national structure and indicator definitions follow established practice; values are drawn from public reporting and adjusted for this fictional 2024 release.</p></div>
  </section>

  <section class="content-section prose" aria-labelledby="methodology">
    <span class="section-number">02 / Methodology</span>
    <h2 id="methodology">Methodology note</h2>
    <p>Three rules govern the numbers in this release:</p>
    <ol class="method-list">
      <li><h3>One reference period</h3><p>Unless a series is explicitly historical, figures refer to the 2024 reference period. Population is a mid-year estimate; labour figures come from the August survey round; prices are annual averages.</p></li>
      <li><h3>Definitions before totals</h3><p>Tables name the population, unit and preferred direction. Rates use the relevant population denominator: labour force rates use residents aged 15 and over, while enrolment uses the official school-age group.</p></li>
      <li><h3>Revision on the record</h3><p>Estimates can be provisional. A revision receives the next release date and is flagged in the series note. Where a model is used for a small area, the estimate is rounded and marked.</p></li>
    </ol>
    <h3>Rounding and units</h3>
    <p>Population counts are rounded to the nearest thousand; percentages use two decimals for rates and one decimal for chart ticks. Rupiah values use Indonesian formatting: a dot separates thousands and a comma marks decimals. Totals may differ from the sum of components because of rounding.</p>
    <h3>Price adjustment</h3>
    <p>The inflation calculator compounds the national all-groups consumer price index from a chosen start year to 2024. It is a broad measure and does not represent a specific household basket.</p>
    <h3>Provincial comparisons</h3>
    <p>The regional tool ranks no province overall. A higher value is preferable for life expectancy, HDI, GDP per capita and literacy; a lower value is preferable for poverty and unemployment. Population growth and urban share have no preferred direction.</p>
  </section>

  <section class="content-section" aria-labelledby="sources">
    <span class="section-number">03 / Sources</span>
    <h2 id="sources">Data sources</h2>
    <p class="note" style="margin-bottom: 18px;">Source records are listed for traceability. Values here are the portal's editorial estimates for the demonstration release.</p>
    <ol class="source-list">
      ${sources.map((source) => `<li><strong>${escape(source.name)}</strong><span>${escape(source.producer)} · ${escape(source.period)} · ${escape(source.basis)}</span></li>`).join('')}
    </ol>
  </section>

  <section class="content-section" aria-labelledby="calendar">
    <span class="section-number">04 / Calendar</span>
    <h2 id="calendar">Release calendar</h2>
    <p class="note" style="margin-bottom: 18px;">All dates are publication dates. Releases appear at 10.00 Jakarta time unless otherwise announced.</p>
    <ol class="calendar">
      ${releaseCalendar.map((item) => `<li><time datetime="2026">${escape(item.date)}</time><div><strong>${escape(item.release)}</strong><span>${escape(item.series)}</span></div></li>`).join('')}
    </ol>
  </section>

  <section class="content-section prose" aria-labelledby="accessibility">
    <span class="section-number">05 / Access</span>
    <h2 id="accessibility">Accessibility and reuse</h2>
    <p>The portal uses semantic landmarks, a skip link, visible focus states, labelled controls and table headers with scope. Charts carry text alternatives. Tables become labelled cards below 640 pixels, and the navigation becomes a horizontal strip.</p>
    <p>The colour system follows the reader's light or dark preference. Charts do not rely on colour alone: every value has a label, tooltip or table equivalent.</p>
    <h3 id="cite">How to cite</h3>
    <p><span class="mono">${escape(meta.agency)} (${escape(meta.referencePeriod)}). ${escape(meta.siteName)}: national statistics portal. Release of ${escape(meta.published)}.</span></p>
    <h3>Contact</h3>
    <p>Editorial desk, ${escape(meta.agency)}. Data queries: <span class="mono">data@nusadata.example</span>. The domain is illustrative and requires no network connection.</p>
  </section>
</div>`;

status(true);
