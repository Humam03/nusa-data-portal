import { ageBands, meta, provinces, regions, urbanisationTrend } from '../data.js';
import { decimal, number, percent } from '../format.js';
import { agePyramid, lineChart } from '../charts.js';
import { pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';
import { enableChartTooltips } from '../tooltip.js';

renderShell();
makeLinksRelevant();
document.title = `Population | ${meta.siteName}`;

const ranked = [...provinces].sort((a, b) => b.population - a.population);
const totalPopulation = provinces.reduce((sum, province) => sum + province.population, 0);
const medianAge = 30.1;
const dependencyRatio = 47.8;

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'Demography · Population',
  title: 'Population and settlement',
  summary: 'Population estimates, age structure and urbanisation for Indonesia and its 34 provinces. The national total is modelled from the 2020 census and annual births, deaths and migration.',
  metaLine: 'Population model: mid-year',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Population</span></li></ol></nav>

  <section class="content-section" aria-labelledby="headline">
    <div class="section-heading"><div><span class="section-number">01 / Headline</span><h2 id="headline">Population at a glance</h2></div><p>Mid-2024 estimates</p></div>
    <dl class="stat-ledger">
      <div><dt>Total population</dt><dd>281.6 <small>million</small></dd></div>
      <div><dt>Annual growth</dt><dd>+1.03<small>%</small></dd></div>
      <div><dt>Median age</dt><dd>${decimal(medianAge, 1)} <small>years</small></dd></div>
      <div><dt>Urban population</dt><dd>59.3<small>%</small></dd></div>
      <div><dt>Age dependency ratio</dt><dd>${decimal(dependencyRatio, 1)} <small>per 100 working-age</small></dd></div>
      <div><dt>Provinces</dt><dd>34</dd></div>
    </dl>
    <p class="note" style="margin-top: 13px;">Population counts are rounded to the nearest thousand. Percentages may not sum to 100 because of rounding.</p>
  </section>

  <section class="content-section" aria-labelledby="structure">
    <div class="section-heading"><div><span class="section-number">02 / Age structure</span><h2 id="structure">Age and sex profile</h2></div><p>Share of total population, five-year bands</p></div>
    <div class="grid-2">
      <div class="age-chart">${agePyramid({ data: ageBands, label: 'Population by age band and sex, 2024', description: 'A pyramid showing the share of population in each five-year age band, split male and female. The 25 to 34 bands are widest.' })}</div>
      <div class="prose">
        <p>The working-age population, aged 15–64, is 68.1% of residents. The broadest cohorts are aged 20–39, reflecting sustained growth in the young adult population.</p>
        <p>The 65-plus share is 7.6%, up from 6.5% a decade earlier. Provincial age structures differ sharply: productive-age migration raises the share in Jakarta and industrial provinces, while eastern provinces retain younger profiles.</p>
        <div class="callout"><strong>Defining the age dependency ratio</strong><p>Residents aged under 15 and 65-plus per 100 residents aged 15–64. A lower ratio indicates a larger potential workforce relative to dependants.</p></div>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="urban">
    <div class="section-heading"><div><span class="section-number">03 / Settlement</span><h2 id="urban">Urbanisation, 2015–2024</h2></div><p>Share of population living in urban areas</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: urbanisationTrend, xKey: 'year', yKey: 'value', label: 'Urban population share, 2015 to 2024', description: 'Urbanisation rose steadily from 53.3 percent in 2015 to 59.3 percent in 2024.', format: (value) => percent(value, 1), axisFormat: (value) => decimal(value, 0) + '%', yMin: 50, yMax: 62, tone: 'ochre', area: true })}</div>
      <div class="prose">
        <p>59.3% of Indonesians lived in urban areas in 2024, an increase of 6.0 percentage points since 2015. Urban growth is fastest on the fringes of the Jakarta metropolitan area, Surabaya, Medan and Makassar.</p>
        <p>DKI Jakarta is entirely urban. The lowest urban shares are in Papua, Nusa Tenggara Timur and Lampung, where village settlement remains dominant.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="provinces">
    <div class="section-heading"><div><span class="section-number">04 / Provinces</span><h2 id="provinces">Population by province</h2></div><p>34 provinces · mid-2024</p></div>
    <div class="table-wrap">
      <table class="data-table">
        <caption>Population, growth and urban share by province, ranked by population</caption>
        <thead><tr><th scope="col">Rank</th><th scope="col">Province</th><th scope="col">Population</th><th scope="col">Share of Indonesia</th><th scope="col">Annual growth</th><th scope="col">Urban share</th></tr></thead>
        <tbody>${ranked.map((province, index) => `<tr>
          <td data-label="Rank"><span class="rank">${index + 1}</span></td>
          <th scope="row">${province.name}</th>
          <td data-label="Population">${decimal(province.population, 1)} thousand</td>
          <td data-label="Share of Indonesia">${percent((province.population / totalPopulation) * 100, 2)}</td>
          <td data-label="Annual growth">${province.growth > 0 ? '+' : ''}${decimal(province.growth, 2)}%</td>
          <td data-label="Urban share">${percent(province.urban, 2)}</td>
        </tr>`).join('')}</tbody>
        <tfoot><tr><td data-label="Rank">—</td><th scope="row" data-label="Indonesia">Indonesia</th><td data-label="Population">${number(281_600, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} thousand</td><td data-label="Share of Indonesia">${percent(100, 2)}</td><td data-label="Annual growth">+${decimal(1.03, 2)}%</td><td data-label="Urban share">${percent(59.3, 2)}</td></tr></tfoot>
      </table>
    </div>
  </section>

  <section class="content-section" aria-labelledby="regions">
    <div class="section-heading"><div><span class="section-number">05 / Regional totals</span><h2 id="regions">Population by island group</h2></div><p>Population in millions</p></div>
    <div class="table-wrap"><table class="data-table">
      <caption>Population and growth by island group</caption>
      <thead><tr><th scope="col">Region</th><th scope="col">Provinces</th><th scope="col">Population</th><th scope="col">National share</th><th scope="col">Reference year</th></tr></thead>
      <tbody>${regions.map((region) => `<tr><th scope="row">${region.label}</th><td data-label="Provinces">${region.provinces}</td><td data-label="Population">${decimal(region.population, 2)} million</td><td data-label="National share">${percent((region.population / totalPopulation) * 100, 1)}</td><td data-label="Reference year">2024</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="note" style="margin-top: 12px;">Jawa accounts for 56.5% of the national population but 6.4% of land area. <a href="regions.html">Compare province indicators</a>.</p>
  </section>
</div>`;

enableChartTooltips();
status(true);
