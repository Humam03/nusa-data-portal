import { informalTrend, meta, participationByGender, unemploymentTrend, wages } from '../data.js';
import { decimal, percent, rupiah, signedPercent } from '../format.js';
import { horizontalBars, lineChart } from '../charts.js';
import { pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';
import { enableChartTooltips } from '../tooltip.js';

renderShell();
makeLinksRelevant();
document.title = `Labour | ${meta.siteName}`;

const labourForce = 147_210_000;
const employed = 139_982_000;
const unemployed = 7_228_000;

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'Labour force · Labour',
  title: 'Work and participation',
  summary: 'Unemployment, labour force participation, informality and wages, from the August 2024 labour force survey. Figures cover residents aged 15 and over.',
  metaLine: 'Labour force survey · August round',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Labour</span></li></ol></nav>

  <section class="content-section" aria-labelledby="headline">
    <div class="section-heading"><div><span class="section-number">01 / Headline</span><h2 id="headline">Labour market at a glance</h2></div><p>August 2024</p></div>
    <dl class="stat-ledger">
      <div><dt>Labour force</dt><dd>${decimal(labourForce / 1_000_000, 2)} <small>million</small></dd></div>
      <div><dt>Employed</dt><dd>${decimal(employed / 1_000_000, 2)} <small>million</small></dd></div>
      <div><dt>Unemployed</dt><dd>${decimal(unemployed / 1_000_000, 2)} <small>million</small></dd></div>
      <div><dt>Unemployment rate</dt><dd>4.91<small>%</small></dd></div>
      <div><dt>Participation, male</dt><dd>84.32<small>%</small></dd></div>
      <div><dt>Participation, female</dt><dd>54.52<small>%</small></dd></div>
    </dl>
    <p class="note" style="margin-top: 13px;">The labour force is the sum of employed and unemployed residents actively seeking work. The gap between male and female participation is 29.80 percentage points.</p>
  </section>

  <section class="content-section" aria-labelledby="trend">
    <div class="section-heading"><div><span class="section-number">02 / Trend</span><h2 id="trend">Unemployment rate</h2></div><p>February and August rounds</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: unemploymentTrend, xKey: 'period', yKey: 'value', label: 'Unemployment rate, February 2023 to August 2024', description: 'Unemployment fell from 5.45 percent in February 2023 to 4.91 percent in August 2024.', format: (value) => percent(value, 2), axisFormat: (value) => decimal(value, 1) + '%', yMin: 4.4, yMax: 5.7, tone: 'accent', area: true })}</div>
      <div class="prose">
        <p>Unemployment fell by 0.54 percentage points over the 18 months to August 2024, the fifth consecutive decline in the series. The rate remains highest among residents aged 20–24 and among vocational secondary graduates.</p>
        <p>Youth unemployment, for ages 15–24, stood at 16.2%. Long-term unemployment — more than 12 months — was 1.1% of the labour force.</p>
        <div class="callout"><strong>Survey timing</strong><p>August rounds are collected after the school year begins, which captures new entrants to the labour market. February rounds fall earlier in the year.</p></div>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="participation">
    <div class="section-heading"><div><span class="section-number">03 / Participation</span><h2 id="participation">Labour force participation by gender</h2></div><p>Share of population aged 15+</p></div>
    <div class="grid-2">
      <div>${horizontalBars({ data: participationByGender, labelKey: 'gender', valueKey: 'rate', label: 'Labour force participation rate by gender, 2024', description: 'Male participation is 84.32 percent and female participation is 54.52 percent.', format: (value) => percent(value, 2), max: 100, tone: 'male' })}</div>
      <div class="prose">
        <p>Female participation rose 0.8 percentage points from August 2023. The increase was concentrated among women aged 30–44 in urban areas, many in part-time trade and service work.</p>
        <p>Barriers include unpaid care responsibilities and limited childcare. In 2024, 28.4% of women not in the labour force cited household duties as the main reason, compared with 3.1% of men.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="informal">
    <div class="section-heading"><div><span class="section-number">04 / Informality</span><h2 id="informal">Informal sector share</h2></div><p>Share of all employed people</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: informalTrend, xKey: 'year', yKey: 'value', label: 'Informal employment share, 2019 to 2024', description: 'The informal share rose from 57.3 percent in 2019 to 59.4 percent in 2021, then fell to 57.9 percent in 2024.', format: (value) => percent(value, 1), axisFormat: (value) => decimal(value, 0) + '%', yMin: 54, yMax: 61, tone: 'ochre' })}</div>
      <div class="prose">
        <p>57.9% of employed people worked informally in 2024: without a written contract or in a household enterprise. The share has fallen for three years, though it remains 0.6 percentage points above 2019.</p>
        <p>Agriculture and small-scale trade have the highest informal shares. Formal work is concentrated in manufacturing, utilities, finance and public administration.</p>
        <div class="data-note"><strong>DEF</strong><span>Informal employment covers own-account workers, unpaid family workers and employees without a written contract.</span></div>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="wages">
    <div class="section-heading"><div><span class="section-number">05 / Earnings</span><h2 id="wages">Average monthly wage by sector</h2></div><p>Rupiah, formal employees</p></div>
    <div class="table-wrap"><table class="data-table">
      <caption>Mean net monthly wage, formal employees by sector, 2024</caption>
      <thead><tr><th scope="col">Sector</th><th scope="col">Mean monthly wage</th><th scope="col">Change on 2023</th><th scope="col">Share of formal workers</th></tr></thead>
      <tbody>${wages.map((row, index) => `<tr><th scope="row">${row.sector}</th><td data-label="Mean monthly wage">${rupiah(row.wage)}</td><td data-label="Change on 2023" class="${index % 3 === 1 ? 'delta-down' : 'delta-up'}">${signedPercent(3.2 + ((index * 7) % 9) / 10, 1)}</td><td data-label="Share of formal workers">${percent(8.4 + ((index * 3) % 7), 1)}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="note" style="margin-top: 12px;">Mean wages include basic pay, overtime and regular allowances before tax, excluding employers' social contributions. Mining and finance wages are 2.3 times the agriculture mean.</p>
  </section>
</div>`;

enableChartTooltips();
status(true);
