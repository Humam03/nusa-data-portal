import { meta, provinces, regions } from '../data.js';
import { decimal, percent } from '../format.js';
import { pageMasthead, escape, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';

renderShell();
makeLinksRelevant();
document.title = `Compare regions | ${meta.siteName}`;

const indicators = [
  { key: 'population', label: 'Population', unit: 'thousand', digits: 1, direction: 'neutral', format: (value) => `${decimal(value, 1)} thousand` },
  { key: 'growth', label: 'Annual population growth', unit: '%', digits: 2, direction: 'neutral', format: (value) => `+${decimal(value, 2)}%` },
  { key: 'urban', label: 'Urban population share', unit: '%', digits: 2, direction: 'neutral', format: (value) => percent(value, 2) },
  { key: 'lifeExpectancy', label: 'Life expectancy', unit: 'years', digits: 1, direction: 'high', format: (value) => `${decimal(value, 1)} years` },
  { key: 'hdi', label: 'Human Development Index', unit: 'index', digits: 2, direction: 'high', format: (value) => decimal(value, 2) },
  { key: 'poverty', label: 'Poverty rate', unit: '%', digits: 2, direction: 'low', format: (value) => percent(value, 2) },
  { key: 'unemployment', label: 'Unemployment rate', unit: '%', digits: 2, direction: 'low', format: (value) => percent(value, 2) },
  { key: 'gdp', label: 'GDP per capita', unit: 'Rp million', digits: 1, direction: 'high', format: (value) => `Rp ${decimal(value, 1)} million` },
  { key: 'literacy', label: 'Adult literacy', unit: '%', digits: 1, direction: 'high', format: (value) => percent(value, 1) },
];

function options(selected) {
  return provinces.map((province) => `<option value="${province.code}"${province.code === selected ? ' selected' : ''}>${escape(province.name)}</option>`).join('');
}

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'Regional comparison · Regions',
  title: 'Compare two provinces',
  summary: 'Choose two provinces to compare population, welfare, work and public services. The comparison uses the same indicators and reference period for both places.',
  metaLine: 'Provincial indicators · 2024',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Regions</span></li></ol></nav>

  <section class="content-section" aria-labelledby="tool">
    <div class="section-heading"><div><span class="section-number">01 / Tool</span><h2 id="tool">Select provinces</h2></div><p>All 34 provinces available</p></div>
    <form class="toolbar" id="compare-form">
      <div class="field">
        <label for="province-a">First province</label>
        <select id="province-a" name="province-a">${options('31')}</select>
      </div>
      <button class="button secondary small" type="button" id="swap" aria-label="Swap the two selected provinces">Swap</button>
      <div class="field">
        <label for="province-b">Second province</label>
        <select id="province-b" name="province-b">${options('32')}</select>
      </div>
      <p class="field-hint">Comparisons are descriptive, not measures of policy performance.</p>
    </form>

    <div class="grid-4" id="comparison-summary" aria-live="polite"></div>
    <div class="table-wrap" style="margin-top: 22px;">
      <table class="data-table" id="comparison-table">
        <caption>Selected indicators for two provinces</caption>
        <thead><tr><th scope="col">Indicator</th><th scope="col" id="head-a">Province A</th><th scope="col" id="head-b">Province B</th><th scope="col">Gap</th></tr></thead>
        <tbody id="comparison-body"></tbody>
      </table>
    </div>
    <p class="note" id="comparison-note" style="margin-top: 12px;">Higher values are preferable for life expectancy, HDI, GDP per capita and literacy. Lower values are preferable for poverty and unemployment.</p>
  </section>

  <section class="content-section" aria-labelledby="context">
    <div class="section-heading"><div><span class="section-number">02 / Context</span><h2 id="context">Regional context</h2></div><p>Island-group profiles</p></div>
    <div class="province-grid">
      ${regions.map((region) => `<article class="province-card">
        <h3>${escape(region.label)}</h3>
        <p>${region.provinces} provinces</p>
        <dl><dt>Population</dt><dd>${decimal(region.population, 2)} million</dd><dt>GDP share</dt><dd>${percent(region.gdpShare, 1)}</dd><dt>Poverty</dt><dd>${percent(region.poverty, 1)}</dd><dt>Life expectancy</dt><dd>${decimal(region.lifeExpectancy, 1)} years</dd></dl>
      </article>`).join('')}
    </div>
    <p class="note">Provincial boundaries follow the 2024 administrative structure. Population shares are rounded; regional totals are the sum of available provincial estimates.</p>
  </section>
</div>`;

const selectA = document.getElementById('province-a');
const selectB = document.getElementById('province-b');
const body = document.getElementById('comparison-body');
const summary = document.getElementById('comparison-summary');
const headA = document.getElementById('head-a');
const headB = document.getElementById('head-b');
const note = document.getElementById('comparison-note');

function byCode(code) {
  return provinces.find((province) => province.code === code);
}

function renderComparison() {
  let a = byCode(selectA.value);
  let b = byCode(selectB.value);
  if (a.code === b.code) {
    b = provinces.find((province) => province.code !== a.code);
    selectB.value = b.code;
  }

  headA.textContent = a.name;
  headB.textContent = b.name;
  body.innerHTML = indicators.map((indicator) => {
    const gap = a[indicator.key] - b[indicator.key];
    let gapClass = '';
    if (indicator.direction === 'high') gapClass = gap > 0 ? 'delta-up' : gap < 0 ? 'delta-down' : '';
    if (indicator.direction === 'low') gapClass = gap < 0 ? 'delta-up' : gap > 0 ? 'delta-down' : '';
    return `<tr>
      <th scope="row">${indicator.label}<br><span class="note">${indicator.direction === 'neutral' ? 'No preferred direction' : indicator.direction === 'high' ? 'Higher is preferable' : 'Lower is preferable'}</span></th>
      <td data-label="${escape(a.name)}">${indicator.format(a[indicator.key])}</td>
      <td data-label="${escape(b.name)}">${indicator.format(b[indicator.key])}</td>
      <td data-label="Gap" class="${gapClass}">${gap > 0 ? '+' : ''}${decimal(gap, indicator.digits)}${indicator.key === 'population' ? ' thousand' : indicator.key === 'gdp' ? ' million' : indicator.unit === '%' ? ' pp' : indicator.unit === 'years' ? ' years' : ''}</td>
    </tr>`;
  }).join('');

  const lifeGap = Math.abs(a.lifeExpectancy - b.lifeExpectancy).toFixed(1).replace('.', ',');
  const povertyGap = Math.abs(a.poverty - b.poverty).toFixed(2).replace('.', ',');
  const higherLife = a.lifeExpectancy >= b.lifeExpectancy ? a : b;
  const lowerPoverty = a.poverty <= b.poverty ? a : b;
  const higherHdi = a.hdi >= b.hdi ? a : b;
  const lowerHdi = a.hdi >= b.hdi ? b : a;
  summary.innerHTML = `
    <article class="card"><p class="card-kicker">Longer lives</p><p class="metric-value">${escape(higherLife.name)}</p><p class="note">Life expectancy is ${lifeGap} years higher.</p></article>
    <article class="card"><p class="card-kicker">Lower poverty</p><p class="metric-value">${escape(lowerPoverty.name)}</p><p class="note">Poverty rate is ${povertyGap} points lower.</p></article>
    <article class="card"><p class="card-kicker">Development index</p><p class="metric-value">${escape(higherHdi.name)}</p><p class="note">HDI ${decimal(higherHdi.hdi, 2)} versus ${decimal(lowerHdi.hdi, 2)}.</p></article>
    <article class="card"><p class="card-kicker">Population</p><p class="metric-value">${escape((a.population >= b.population ? a : b).name)}</p><p class="note">The larger of the two by ${decimal(Math.abs(a.population - b.population), 1)} thousand.</p></article>`;
  note.textContent = `Difference column: ${a.name} minus ${b.name}. Higher values are preferable for life expectancy, HDI, GDP per capita and literacy; lower values for poverty and unemployment.`;
}

selectA.addEventListener('change', renderComparison);
selectB.addEventListener('change', renderComparison);
document.getElementById('swap').addEventListener('click', () => {
  const previous = selectA.value;
  selectA.value = selectB.value;
  selectB.value = previous;
  renderComparison();
});

renderComparison();
status(true);
