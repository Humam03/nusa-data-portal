import { headlineStats, releaseCalendar, regions, meta } from '../data.js';
import { decimal, percent } from '../format.js';
import { escape, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';

renderShell();
makeLinksRelevant();
document.title = `${meta.siteName} | National statistics portal`;

document.getElementById('main-content').innerHTML = `
<section class="hero">
  <div class="shell hero-grid">
    <div>
      <p class="eyebrow">Official statistics · Indonesia · ${escape(meta.referencePeriod)}</p>
      <h1>The country, measured.</h1>
      <p class="hero-summary">Nusa Data publishes the latest population, economic, labour, price, health and education indicators for Indonesia. Statistics are released on a fixed calendar and documented at source.</p>
      <ul class="hero-links">
        <li><a class="button" href="population.html">Explore population data</a></li>
        <li><a class="button secondary" href="regions.html">Compare provinces</a></li>
      </ul>
    </div>
    <aside class="hero-side" aria-labelledby="release-summary">
      <p class="eyebrow" id="release-summary">This release</p>
      <p>Headline estimates for ${escape(meta.referencePeriod)}, compiled to ${escape(meta.dataCutoff)}. The series below are annual unless otherwise stated.</p>
      <dl>
        <div><dt>Reference period</dt><dd>${escape(meta.referencePeriod)}</dd></div>
        <div><dt>Data cut-off</dt><dd>${escape(meta.dataCutoff)}</dd></div>
        <div><dt>Coverage</dt><dd>34 provinces</dd></div>
        <div><dt>Classification</dt><dd>National accounts</dd></div>
      </dl>
    </aside>
  </div>
  <div class="headline-strip" aria-label="Headline indicators">
    <div class="shell headline-grid">
      ${headlineStats.map((stat) => `<a class="headline" href="${stat.href}">
        <span class="metric-label">${escape(stat.label)}</span>
        <span class="metric-value">${decimal(stat.value, stat.decimals)} <small>${escape(stat.unit)}</small></span>
        <span class="change ${stat.trend}">${escape(stat.change)}</span>
        <span class="metric-note">${escape(stat.note)}</span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="content-section" aria-labelledby="portals">
  <div class="shell">
    <div class="section-heading">
      <div><span class="section-number">01 / Data by subject</span><h2 id="portals">Browse the release</h2></div>
      <p>Eight theme pages, all sourced and downloadable from the page.</p>
    </div>
    <div class="quick-links">
      <a href="population.html"><span>DEM</span><strong>Population</strong><small>34-province table, age structure, urbanisation</small></a>
      <a href="economy.html"><span>ECO</span><strong>Economy</strong><small>GDP, sector accounts, trade and exchange rates</small></a>
      <a href="labour.html"><span>LAB</span><strong>Labour</strong><small>Unemployment, participation, wages</small></a>
      <a href="prices.html"><span>CPI</span><strong>Prices</strong><small>Inflation groups, price movers, calculator</small></a>
      <a href="health.html"><span>HLT</span><strong>Health</strong><small>Life expectancy, immunisation, capacity</small></a>
      <a href="education.html"><span>EDU</span><strong>Education</strong><small>Literacy, schooling, enrolment</small></a>
      <a href="regions.html"><span>REG</span><strong>Regions</strong><small>Compare two provinces indicator by indicator</small></a>
      <a href="about.html"><span>ABT</span><strong>About</strong><small>Methods, sources and release calendar</small></a>
    </div>
  </div>
</section>

<section class="content-section" aria-labelledby="latest">
  <div class="shell grid-2">
    <div>
      <div class="section-heading"><div><span class="section-number">02 / Latest</span><h2 id="latest">New this release</h2></div></div>
      <article class="card">
        <p class="card-kicker">Population · 28 Nov 2026</p>
        <h3>Population growth steadies while the median age rises</h3>
        <p>The mid-2024 population is estimated at 281.6 million, up 1.03% on the previous year. The 25–34 age band now holds the largest single share of residents.</p>
        <p><a href="population.html">Read the population release</a></p>
      </article>
      <article class="card" style="margin-top: 14px;">
        <p class="card-kicker">Labour · 28 Nov 2026</p>
        <h3>Informal employment falls for a third consecutive year</h3>
        <p>The informal share is estimated at 57.9% of all employed people, down from 58.6% in 2023. Female participation remains 29.8 percentage points below male participation.</p>
        <p><a href="labour.html">See labour indicators</a></p>
      </article>
    </div>
    <div>
      <div class="section-heading"><div><span class="section-number">03 / Calendar</span><h2>Next releases</h2></div><a href="about.html#calendar">Full calendar</a></div>
      ${releaseCalendar.slice(0, 4).map((item) => `<article class="release-card"><time datetime="2026">${escape(item.date)}</time><div><h3>${escape(item.release)}</h3><p>${escape(item.series)}</p></div></article>`).join('')}
      <div class="callout" style="margin-top: 24px;">
        <strong>How to read a statistical release</strong>
        <p>Figures carry a reference period and a publication date. Revisions are named and dated; provisional values are marked. <a href="about.html#methodology">Read the methodology</a>.</p>
      </div>
    </div>
  </div>
</section>

<section class="content-section" aria-labelledby="islands">
  <div class="shell">
    <div class="section-heading">
      <div><span class="section-number">04 / Regional profile</span><h2 id="islands">A nation of islands and regions</h2></div>
      <p>Population and GDP shares are for 2024.</p>
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <caption>Population, output and poverty by island group</caption>
        <thead><tr><th scope="col">Region</th><th scope="col">Provinces</th><th scope="col">Population</th><th scope="col">GDP share</th><th scope="col">Poverty rate</th><th scope="col">Life expectancy</th></tr></thead>
        <tbody>${regions.map((region) => `<tr>
          <th scope="row">${escape(region.label)}</th>
          <td data-label="Provinces">${region.provinces}</td>
          <td data-label="Population">${decimal(region.population, 2)} million</td>
          <td data-label="GDP share">${percent(region.gdpShare, 1)}</td>
          <td data-label="Poverty rate">${percent(region.poverty, 1)}</td>
          <td data-label="Life expectancy">${decimal(region.lifeExpectancy, 1)} years</td>
        </tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row" data-label="Indonesia">Indonesia</th><td data-label="Provinces">34</td><td data-label="Population">281.60 million</td><td data-label="GDP share">100.0%</td><td data-label="Poverty rate">8.9%</td><td data-label="Life expectancy">68.4 years</td></tr></tfoot>
      </table>
    </div>
    <p class="note" style="margin-top: 12px;">Jawa holds 56.5% of the population and 56.8% of GDP. <a href="regions.html">Compare provinces directly</a>.</p>
  </div>
</section>`;

status(true);
