import { educationIndicators, educationInfrastructure, educationTrend, enrolment, literacyByAge, meta } from '../data.js';
import { decimal, number, percent } from '../format.js';
import { horizontalBars, lineChart } from '../charts.js';
import { pageMasthead, renderShell, status } from '../ui.js';
import { makeLinksRelevant } from '../relevant.js';
import { enableChartTooltips } from '../tooltip.js';

renderShell();
makeLinksRelevant();
document.title = `Education | ${meta.siteName}`;

document.getElementById('main-content').innerHTML = `
${pageMasthead({
  eyebrow: 'Education · Education',
  title: 'Learning and schooling',
  summary: 'Literacy, mean years of schooling, enrolment and school capacity. Net enrolment counts pupils of official age for each level; mean years of schooling covers residents aged 25 and over.',
  metaLine: 'Household survey · annual',
})}
<div class="shell">
  <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Overview</a></li><li><span aria-current="page">Education</span></li></ol></nav>

  <section class="content-section" aria-labelledby="headline">
    <div class="section-heading"><div><span class="section-number">01 / Headline</span><h2 id="headline">Education at a glance</h2></div><p>National estimates, 2024</p></div>
    <dl class="stat-ledger">
      ${educationIndicators.map((indicator) => `<div><dt>${indicator.label}</dt><dd>${decimal(indicator.value, indicator.value > 50 ? 1 : 1)} <small>${indicator.unit}</small></dd></div>`).join('')}
    </dl>
    <p class="note" style="margin-top: 13px;">Literacy covers residents aged 15 and over who can read and write a simple sentence. Mean years of schooling counts completed formal education.</p>
  </section>

  <section class="content-section" aria-labelledby="trend">
    <div class="section-heading"><div><span class="section-number">02 / Attainment</span><h2 id="trend">Literacy and years of schooling</h2></div><p>National trend, 2019–2024</p></div>
    <div class="grid-2">
      <div>${lineChart({ data: educationTrend, xKey: 'year', yKey: 'literacy', label: 'Adult literacy rate, 2019 to 2024', description: 'Adult literacy rose from 95.9 percent in 2019 to 96.9 percent in 2024.', format: (value) => percent(value, 1), axisFormat: (value) => decimal(value, 0) + '%', yMin: 94, yMax: 98, tone: 'accent', area: true })}</div>
      <div class="prose">
        <p>Adult literacy reached 96.9%, leaving 3.1% of adults without basic reading and writing skills. Mean years of schooling rose to 8.6, equivalent to the end of junior secondary.</p>
        <p>Attainment is highest in Jakarta and DI Yogyakarta. In Papua and Nusa Tenggara Timur, mean schooling remains below seven years.</p>
        <div class="callout"><strong>Learning, not just attendance</strong><p>Enrolment counts seats; it does not measure learning. National assessments show that many pupils are below the minimum proficiency level in reading and mathematics.</p></div>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="literacy">
    <div class="section-heading"><div><span class="section-number">03 / Literacy</span><h2 id="literacy">Literacy by age band</h2></div><p>% literate, 2024</p></div>
    <div class="grid-2">
      <div>${horizontalBars({ data: literacyByAge, labelKey: 'band', valueKey: 'value', label: 'Literacy rate by age band, 2024', description: 'Literacy is 99.7 percent among ages 15 to 24 and 82.1 percent among those aged 65 and over.', format: (value) => percent(value, 1), max: 100, tone: 'ochre' })}</div>
      <div class="prose">
        <p>Literacy falls steadily with age. The 17.6-point gap between the youngest and oldest bands reflects the expansion of basic education since the 1970s.</p>
        <p>Adult literacy programmes reached 1.2 million learners in 2024, concentrated in rural districts of eastern Indonesia.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="enrolment">
    <div class="section-heading"><div><span class="section-number">04 / Enrolment</span><h2 id="enrolment">Net enrolment by level</h2></div><p>% of official school-age population</p></div>
    <div class="grid-2">
      <div>${horizontalBars({ data: enrolment, labelKey: 'level', valueKey: 'rate', label: 'Net enrolment rate by education level, 2024', description: 'Primary enrolment is 93.2 percent, junior secondary 76.9 percent, senior secondary 49.3 percent and tertiary 24.1 percent.', format: (value) => percent(value, 1), max: 100, tone: 'blue' })}</div>
      <div class="prose">
        <p>Primary enrolment is near universal at 93.2%. Transition to junior secondary falls to 76.9%, and senior secondary to 49.3%, with cost and distance the most common reasons for leaving.</p>
        <p>Tertiary enrolment is 24.1%, up 0.9 points on 2023. Vocational senior secondary enrolment is 18.4% of the age group.</p>
      </div>
    </div>
  </section>

  <section class="content-section" aria-labelledby="infrastructure">
    <div class="section-heading"><div><span class="section-number">05 / Schools</span><h2 id="infrastructure">Schools and teachers</h2></div><p>Counts, 2024 school year</p></div>
    <div class="table-wrap"><table class="data-table">
      <caption>Schools, teachers and pupil–teacher ratios by level</caption>
      <thead><tr><th scope="col">Level</th><th scope="col">Schools</th><th scope="col">Teachers</th><th scope="col">Pupils per teacher</th></tr></thead>
      <tbody>${educationInfrastructure.map((row) => `<tr><th scope="row">${row.level}</th><td data-label="Schools">${number(row.schools)}</td><td data-label="Teachers">${number(row.teachers)}</td><td data-label="Pupils per teacher">${decimal(row.ratio, 1)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row" data-label="All levels">All levels</th><td data-label="Schools">231,300</td><td data-label="Teachers">4,152,000</td><td data-label="Pupils per teacher">15.9</td></tr></tfoot>
    </table></div>
    <p class="note" style="margin-top: 12px;">Teacher counts include civil-service and contract teachers in public and private schools. Ratios have fallen by 1.3 pupils per teacher since 2019.</p>
  </section>
</div>`;

enableChartTooltips();
status(true);
