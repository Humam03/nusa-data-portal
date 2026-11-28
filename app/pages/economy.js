import { exchangeRate, exportPartners, gdpGrowth, meta, sectorShares, tradeSeries } from '../data.js';
import { decimal, percent, rupiah } from '../format.js';
import { columnChart, groupedColumns, horizontalBars, lineChart } from '../charts.js';
import { pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';
import { enableChartTooltips } from '../tooltip.js';

renderShell();
makeLinksRelevant();
document.title = `Economy | ${meta.siteName}`;

const gdpValue = 22_140_000_000_000_000;
const tradeBalance = 31.1;

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'National accounts · Economy',
  title: 'Output, trade and prices',
  summary: 'Quarterly gross domestic product, sector contributions and external trade. GDP is measured in constant 2010 prices; trade values are free-on-board and cost-insurance-freight.',
  metaLine: 'Quarterly national accounts',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Economy</span></li></ol></nav>

  <section class="content-section" aria-labelledby="output">
    <div class="section-heading"><div><span class="section-number">01 / Output</span><h2 id="output">GDP growth by quarter</h2></div><p>Year-on-year, constant prices</p></div>
    <div class="grid-2">
      <div>
        ${columnChart({ data: gdpGrowth, xKey: 'period', yKey: 'value', label: 'Quarterly GDP growth, Q1 2023 to Q4 2024', description: 'Annual GDP growth fluctuated between 4.94 and 5.17 percent across the eight quarters, ending at 5.02 percent in Q4 2024.', format: (value) => percent(value, 2), axisFormat: (value) => decimal(value, 1) + '%', yMin: 4.6, yMax: 5.4, tone: 'blue' })}
      </div>
      <div class="prose">
        <p>Real GDP grew 5.02% in the December quarter, after 4.95% in the September quarter. Growth was supported by household consumption, construction and machinery investment; agriculture slowed on delayed rains.</p>
        <p>Annual GDP reached Rp 22,140 trillion in current prices, equivalent to Rp 78.5 million per person. Real output rose 5.03% over 2024.</p>
        <div class="callout"><strong>Revision note</strong><p>Q3 and Q4 2024 estimates are provisional. The annual benchmark will be revised after the 2026 national accounts reconciliation.</p></div>
      </div>
    </div>
    <dl class="stat-ledger" style="margin-top: 22px;">
      <div><dt>Annual GDP</dt><dd>Rp 22.140 <small>triliun, current prices</small></dd></div>
      <div><dt>Annual real growth</dt><dd>5.03<small>%</small></dd></div>
      <div><dt>GDP per capita</dt><dd>Rp 78.5<small> million</small></dd></div>
      <div><dt>Household consumption</dt><dd>54.2<small>% of GDP</small></dd></div>
      <div><dt>Gross fixed capital</dt><dd>30.1<small>% of GDP</small></dd></div>
      <div><dt>Trade balance</dt><dd>US$${decimal(tradeBalance, 1)}<small> billion</small></dd></div>
    </dl>
  </section>

  <section class="content-section" aria-labelledby="sectors">
    <div class="section-heading"><div><span class="section-number">02 / Production</span><h2 id="sectors">Contribution to GDP</h2></div><p>Share of gross value added, 2024</p></div>
    <div class="grid-2">
      <div>${horizontalBars({ data: sectorShares, labelKey: 'sector', valueKey: 'share', label: 'Sector contribution to gross value added, 2024', description: 'Manufacturing contributes 18.7 percent, wholesale and retail trade 12.8 percent, and agriculture 12.6 percent of gross value added.', format: (value) => percent(value, 1), max: 30, tone: 'blue' })}</div>
      <div class="prose">
        <p>Manufacturing remains the largest single production sector at 18.7% of gross value added. Food processing, chemicals and transport equipment account for most manufacturing output.</p>
        <p>Mining contributes 8.7%, concentrated in coal, nickel and copper. Information and communication is the fastest-growing sector at 8.1% year-on-year, from a small base.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="trade">
    <div class="section-heading"><div><span class="section-number">03 / External trade</span><h2 id="trade">Exports and imports</h2></div><p>US$ billion, free-on-board / cost-insurance-freight</p></div>
    <div class="grid-2">
      <div>${groupedColumns({ data: tradeSeries, xKey: 'year', series: [{ key: 'exports', label: 'Exports', tone: 'blue' }, { key: 'imports', label: 'Imports', tone: 'ochre' }], label: 'Exports and imports, 2019 to 2024', description: 'Exports rose from 167.7 billion US dollars in 2019 to 264.7 billion in 2024. Imports were 233.6 billion in 2024.', format: (value) => decimal(value, 1) })}</div>
      <div class="prose">
        <p>Exports were US$264.7 billion in 2024, 2.3% higher than 2023. Imports rose 5.3% to US$233.6 billion, producing a surplus of US$31.1 billion.</p>
        <p>China remains the largest destination for exports at 25.0%, followed by the United States and Japan. Machinery, electrical goods and refined petroleum dominate imports.</p>
        <div class="callout"><strong>Commodity dependence</strong><p>Coal, palm oil, nickel products and copper account for 31% of merchandise exports. Prices are sensitive to global demand and weather in producing regions.</p></div>
      </div>
    </div>
    <div class="grid-2" style="margin-top: 24px;">
      <div class="table-wrap"><table class="data-table">
        <caption>Leading export destinations, 2024</caption>
        <thead><tr><th scope="col">Destination</th><th scope="col">Share</th><th scope="col">Value, US$ billion</th></tr></thead>
        <tbody>${exportPartners.map((partner) => `<tr><th scope="row">${partner.country}</th><td data-label="Share">${percent(partner.share, 1)}</td><td data-label="Value">${decimal(partner.value, 1)}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="prose">
        <h3>Trade balance</h3>
        <p>The merchandise surplus narrowed from US$36.9 billion in 2023. A surplus in minerals and animal/vegetable fats was partly offset by deficits in machinery, vehicles and plastics.</p>
        <p>Service trade recorded a US$5.2 billion deficit, largely from freight and travel imports.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="exchange">
    <div class="section-heading"><div><span class="section-number">04 / Exchange rate</span><h2 id="exchange">Rupiah against the US dollar</h2></div><p>Monthly mid-rate, Rp per US$</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: exchangeRate, xKey: 'month', yKey: 'value', label: 'Rupiah exchange rate against the US dollar, 2024 monthly', description: 'The rupiah weakened from 15,680 in January to 16,380 in June, then recovered to 15,360 by September before ending the year at 16,020.', format: (value) => rupiah(value), axisFormat: (value) => `${Math.round(value / 1000)}k`, tone: 'accent', area: true })}</div>
      <div class="prose">
        <p>The rupiah averaged Rp 15,910 per US dollar in 2024. It touched a monthly low of Rp 16,380 in June before recovering to Rp 15,360 in September on portfolio inflows.</p>
        <p>A weaker rupiah raises import costs and dollar-denominated debt service. The policy rate averaged 6.04% over the year.</p>
        <div class="data-note"><strong>RATE</strong><span>Monthly averages are calculated from daily interbank mid-rates. December is provisional.</span></div>
      </div>
    </div>
  </section>
</div>`;

enableChartTooltips();
status(true);
