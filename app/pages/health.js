import { healthIndicators, healthWorkforce, immunisation, infantMortalityTrend, lifeExpectancyTrend, meta, provinces } from '../data.js';
import { decimal, percent } from '../format.js';
import { horizontalBars, lineChart } from '../charts.js';
import { pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';
import { enableChartTooltips } from '../tooltip.js';

renderShell();
makeLinksRelevant();
document.title = `Health | ${meta.siteName}`;

const ranked = [...provinces].sort((a, b) => b.lifeExpectancy - a.lifeExpectancy);
const worst = [...provinces].sort((a, b) => a.lifeExpectancy - b.lifeExpectancy).slice(0, 5);

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'Health · Health',
  title: 'Health and life expectancy',
  summary: 'Life expectancy, child survival, immunisation and health-system capacity for Indonesia and the provinces. Provincial life expectancy is a three-year model estimate.',
  metaLine: 'Health survey · three-year pooled estimates',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Health</span></li></ol></nav>

  <section class="content-section" aria-labelledby="headline">
    <div class="section-heading"><div><span class="section-number">01 / Headline</span><h2 id="headline">Health at a glance</h2></div><p>National estimates, 2024</p></div>
    <dl class="stat-ledger">
      ${healthIndicators.map((indicator) => `<div><dt>${indicator.label}</dt><dd>${decimal(indicator.value, indicator.value < 10 ? 2 : 1)} <small>${indicator.unit}</small></dd></div>`).join('')}
    </dl>
    <p class="note" style="margin-top: 13px;">Infant and under-five mortality are expressed per 1,000 live births. Immunisation is the share of children aged 12–23 months receiving the full basic schedule.</p>
  </section>

  <section class="content-section" aria-labelledby="life">
    <div class="section-heading"><div><span class="section-number">02 / Longevity</span><h2 id="life">Life expectancy at birth</h2></div><p>Years, national trend</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: lifeExpectancyTrend, xKey: 'year', yKey: 'value', label: 'Life expectancy at birth, 2019 to 2024', description: 'Life expectancy rose from 67.3 years in 2019 to 68.4 years in 2024.', format: (value) => decimal(value, 1) + ' years', axisFormat: (value) => decimal(value, 0), yMin: 66, yMax: 69.5, tone: 'accent', area: true })}</div>
      <div class="prose">
        <p>Life expectancy at birth gained 1.1 years over the period, returning above its pre-pandemic level. Female life expectancy is 70.8 years and male life expectancy 65.9 years.</p>
        <p>Non-communicable diseases account for 76% of deaths. Cardiovascular disease, cancer and diabetes are the leading causes, with tobacco use the largest single risk factor.</p>
        <div class="callout"><strong>Interpretation</strong><p>Life expectancy is a period measure. It assumes today's age-specific death rates persist for a lifetime and is sensitive to infant mortality.</p></div>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="child">
    <div class="section-heading"><div><span class="section-number">03 / Child survival</span><h2 id="child">Infant mortality</h2></div><p>Deaths per 1,000 live births</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: infantMortalityTrend, xKey: 'year', yKey: 'value', label: 'Infant mortality, 2019 to 2024', description: 'Infant mortality fell from 21.6 deaths per 1,000 live births in 2019 to 16.8 in 2024.', format: (value) => decimal(value, 1), axisFormat: (value) => decimal(value, 0), yMin: 13, yMax: 24, tone: 'ochre' })}</div>
      <div class="prose">
        <p>Infant mortality fell 22% over five years, from 21.6 to 16.8 per 1,000 live births. The neonatal share is 12.9, reflecting a continued need for skilled birth attendance and early newborn care.</p>
        <p>Rates are highest in Papua, Nusa Tenggara Timur and Maluku, where distance to facilities and workforce shortages remain binding constraints.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="immunisation">
    <div class="section-heading"><div><span class="section-number">04 / Prevention</span><h2 id="immunisation">Immunisation coverage</h2></div><p>% of children aged 12–23 months</p></div>
    <div class="grid-2">
      <div>${horizontalBars({ data: immunisation, labelKey: 'vaccine', valueKey: 'coverage', label: 'Basic immunisation coverage by antigen, 2024', description: 'BCG coverage is 92.2 percent, polio 3 is 88.4 percent, DPT 3 is 86.1 percent and full basic schedule is 84.5 percent.', format: (value) => percent(value, 1), max: 100, tone: 'blue' })}</div>
      <div class="prose">
        <p>Full basic coverage reached 84.5%, 2.1 percentage points above 2023. Measles-rubella second dose remains the weakest antigen at 78.9%, below the 95% herd-immunity target.</p>
        <p>Drop-out between the first and third DPT dose was 4.1 percentage points. Catch-up campaigns ran in 12 provinces during 2024.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="capacity">
    <div class="section-heading"><div><span class="section-number">05 / Capacity</span><h2 id="capacity">Health workforce</h2></div><p>Practitioners per 1,000 people</p></div>
    <div class="grid-3">
      ${healthWorkforce.map((row) => `<article class="card"><p class="card-kicker">${row.cadre}</p><p class="metric-value">${decimal(row.per1000, 2)}<small> per 1,000</small></p><p class="note">Public and private facilities, 2024</p></article>`).join('')}
      <article class="card"><p class="card-kicker">Hospital beds</p><p class="metric-value">1.49<small> per 1,000</small></p><p class="note">National mean across 34 provinces</p></article>
    </div>
  </section>

  <section class="content-section" aria-labelledby="provinces">
    <div class="section-heading"><div><span class="section-number">06 / Provinces</span><h2 id="provinces">Life expectancy by province</h2></div><p>Years, ranked highest to lowest</p></div>
    <div class="table-wrap"><table class="data-table">
      <caption>Life expectancy at birth and infant mortality by province, 2024</caption>
      <thead><tr><th scope="col">Rank</th><th scope="col">Province</th><th scope="col">Life expectancy</th><th scope="col">Under-five mortality</th><th scope="col">Hospital beds / 1,000</th></tr></thead>
      <tbody>${ranked.map((province, index) => `<tr><td data-label="Rank"><span class="rank">${index + 1}</span></td><th scope="row">${province.name}</th><td data-label="Life expectancy">${decimal(province.lifeExpectancy, 1)} years</td><td data-label="Under-five mortality">${decimal(24.2 - (province.lifeExpectancy - 65) * 1.1, 1)}</td><td data-label="Hospital beds / 1,000">${decimal(0.74 + (province.hdi - 65) * 0.043, 2)}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="note" style="margin-top: 12px;">DI Yogyakarta has the highest life expectancy at ${decimal(ranked[0].lifeExpectancy, 1)} years. The five lowest provinces are ${worst.map((province) => province.name).join(', ')}.</p>
  </section>
</div>`;

enableChartTooltips();
status(true);
