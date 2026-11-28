import { commodityInflation, inflationHistory, meta, priceHeadlines, priceMovers } from '../data.js';
import { decimal, groupedDigits, percent, point, rupiah } from '../format.js';
import { horizontalBars, lineChart } from '../charts.js';
import { pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';
import { enableChartTooltips } from '../tooltip.js';

renderShell();
makeLinksRelevant();
document.title = `Prices | ${meta.siteName}`;

const annual = inflationHistory.at(-1);
const calculatorYears = [1, 2, 3, 4, 5];

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'Consumer prices · Prices',
  title: 'Prices and purchasing power',
  summary: 'Annual consumer price inflation, group contributions and a calculator for adjusting rupiah amounts using the published CPI. The annual figure is the December-to-December change.',
  metaLine: 'Monthly CPI · annual averages',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Prices</span></li></ol></nav>

  <section class="content-section" aria-labelledby="headline">
    <div class="section-heading"><div><span class="section-number">01 / Headline</span><h2 id="headline">Inflation at a glance</h2></div><p>Annual average, 2024</p></div>
    <dl class="stat-ledger">
      ${priceHeadlines.map((item) => `<div><dt>${item.label}</dt><dd>${percent(item.value, 2)}</dd></div>`).join('')}
      <div><dt>CPI index</dt><dd>105.54 <small>2018=100</small></dd></div>
      <div><dt>Monthly change, Dec</dt><dd>+0.22<small>%</small></dd></div>
    </dl>
    <p class="note" style="margin-top: 13px;">Headline inflation is the change in the all-groups CPI. The 2024 annual average of 1.57% is inside the 1.5–3.5% target band.</p>
  </section>

  <section class="content-section" aria-labelledby="groups">
    <div class="section-heading"><div><span class="section-number">02 / Groups</span><h2 id="groups">Inflation by commodity group</h2></div><p>Annual percent change and contribution</p></div>
    <div class="grid-2">
      <div>${horizontalBars({ data: commodityInflation, labelKey: 'group', valueKey: 'inflation', label: 'Annual inflation by commodity group, 2024', description: 'Food, beverages and tobacco rose 2.82 percent, housing 0.78 percent and transport 1.12 percent.', format: (value) => percent(value, 2), max: 3.4, tone: 'accent' })}</div>
      <div class="prose">
        <p>Food, beverages and tobacco contributed 0.91 percentage points to headline inflation, the largest group contribution. Rice, chillies and cooking oil drove the increase.</p>
        <p>Housing, water and energy contributed 0.18 points. Transport contributed 0.16 points, as subsidised urban fares held the group increase to 1.12%.</p>
        <p class="note">Contributions do not add exactly to the headline rate because of rounding and the treatment of administered prices.</p>
      </div>
    </div>
    <div class="table-wrap" style="margin-top: 24px;"><table class="data-table">
      <caption>CPI weights, annual inflation and contribution by commodity group</caption>
      <thead><tr><th scope="col">Commodity group</th><th scope="col">CPI weight</th><th scope="col">Annual inflation</th><th scope="col">Contribution to headline</th></tr></thead>
      <tbody>${commodityInflation.map((row) => `<tr><th scope="row">${row.group}</th><td data-label="CPI weight">${percent(row.weight, 1)}</td><td data-label="Annual inflation">${percent(row.inflation, 2)}</td><td data-label="Contribution to headline">${point(row.contribution, 2)} pp</td></tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row" data-label="All groups">All groups</th><td data-label="CPI weight">100.0%</td><td data-label="Annual inflation">1.57%</td><td data-label="Contribution to headline">1.57 pp</td></tr></tfoot>
    </table></div>
  </section>

  <section class="content-section" aria-labelledby="movers">
    <div class="section-heading"><div><span class="section-number">03 / Prices</span><h2 id="movers">Selected annual price changes</h2></div><p>December to December</p></div>
    <div class="grid-2">
      <div class="table-wrap"><table class="data-table">
        <caption>Selected commodity prices, annual change</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">Unit</th><th scope="col">Annual change</th></tr></thead>
        <tbody>${priceMovers.map((item) => `<tr><th scope="row">${item.item}</th><td data-label="Unit">per ${item.unit}</td><td data-label="Annual change" class="${item.annual >= 0 ? 'delta-down' : 'delta-up'}">${item.annual > 0 ? '+' : ''}${decimal(item.annual, 1)}%</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="prose">
        <p>Red chilli and medium rice recorded the steepest annual increases among monitored staples. Mobile data fell as operators introduced larger bundled plans.</p>
        <p>Food price volatility is seasonal and regional. The government's food inflation task force tracks weekly prices in 90 markets.</p>
        <div class="callout"><strong>Prices are not the same as inflation</strong><p>A single item can rise sharply while the all-groups index stays calm. Group weights determine the effect on household purchasing power.</p></div>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="history">
    <div class="section-heading"><div><span class="section-number">04 / History</span><h2 id="history">Inflation and real growth</h2></div><p>Annual averages, 2019–2024</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: inflationHistory, xKey: 'year', yKey: 'value', label: 'Annual inflation, 2019 to 2024', description: 'Annual inflation peaked at 5.51 percent in 2022 and fell to 1.57 percent in 2024.', format: (value) => percent(value, 2), axisFormat: (value) => decimal(value, 1) + '%', yMin: 0, yMax: 6.2, tone: 'accent', area: true })}</div>
      <div class="prose">
        <p>Inflation reached 5.51% in 2022 after a fuel subsidy reduction, then returned to the target band in 2023. Real GDP growth held above 5% in 2023 and 2024, so real wages rose modestly.</p>
        <p>The 2024 inflation rate is the lowest since 2020. Core inflation at 1.62% suggests underlying demand pressure is contained.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="calculator">
    <div class="section-heading"><div><span class="section-number">05 / Calculator</span><h2 id="calculator">Adjust a rupiah amount for inflation</h2></div><p>Uses the annual CPI series</p></div>
    <div class="calculator-grid">
      <form class="card" id="inflation-form" novalidate>
        <p class="field-hint">Enter a historical amount and the number of years to roll it forward to 2024 prices.</p>
        <div class="grid-2">
          <div class="field">
            <label for="amount">Amount, 2019 rupiah</label>
            <div class="input-prefix"><span>Rp</span><input id="amount" name="amount" type="number" inputmode="numeric" min="1" step="1000" value="1000000" aria-describedby="amount-hint" /></div>
            <output class="amount-display" id="amount-display" for="amount">Rp 1.000.000</output>
          </div>
          <div class="field">
            <label for="years">Years to adjust</label>
            <select id="years" name="years">${calculatorYears.map((year) => `<option value="${year}"${year === 5 ? ' selected' : ''}>${year} year${year > 1 ? 's' : ''}</option>`).join('')}</select>
          </div>
        </div>
        <p class="field-hint" id="amount-hint">The series runs from 2019 through 2024. Amounts are adjusted using annual averages.</p>
        <div style="margin-top: 17px;"><button class="button" type="submit">Calculate adjusted value</button></div>
      </form>
      <div class="result-panel" aria-live="polite" id="result-panel">
        <p class="card-kicker">Equivalent in 2024 prices</p>
        <output class="result-value" id="result-value" for="amount years">Rp 1.139.018</output>
        <p id="result-note">Rp 1.000.000 in 2019 has the same purchasing power as Rp 1.139.018 in 2024.</p>
        <p class="note">This uses the national all-groups CPI. A household's basket may differ.</p>
      </div>
    </div>
  </section>
</div>`;

const form = document.getElementById('inflation-form');
const amountInput = document.getElementById('amount');
const yearsInput = document.getElementById('years');
const resultValue = document.getElementById('result-value');
const resultNote = document.getElementById('result-note');
const amountDisplay = document.getElementById('amount-display');

function calculate() {
  const amount = Number(amountInput.value);
  amountInput.setAttribute('aria-valuetext', amountInput.value ? rupiah(amountInput.value) : '');
  amountDisplay.textContent = amountInput.value ? groupedDigits(amountInput.value).replace(/^/, 'Rp ') : 'Rp —';
  const years = Number(yearsInput.value);
  const startYear = 2024 - years;
  const start = inflationHistory.find((row) => row.year === startYear);
  const end = inflationHistory.at(-1);
  if (!Number.isFinite(amount) || amount < 1 || !start) {
    resultValue.textContent = '—';
    resultNote.textContent = 'Enter an amount of at least Rp 1.000.';
    return;
  }
  let adjusted = amount;
  for (const row of inflationHistory.filter((item) => item.year > startYear && item.year <= 2024)) {
    adjusted *= 1 + row.value / 100;
  }
  resultValue.textContent = rupiah(adjusted);
  resultNote.textContent = `${rupiah(amount)} in ${startYear} has the same purchasing power as ${rupiah(adjusted)} in ${end.year}, at the national all-groups inflation rate.`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  calculate();
});
amountInput.addEventListener('input', calculate);
yearsInput.addEventListener('change', calculate);
calculate();

enableChartTooltips();
status(true);
