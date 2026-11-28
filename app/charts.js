// Small, dependency-free SVG chart builders. Each chart is a self-contained
// figure with an accessible name and a text alternative baked into <title>/<desc>.

import { decimal } from './format.js';
import { escape } from './ui.js';

let serial = 0;
const nextId = () => `chart-${++serial}`;

function openChart({ width, height, label, description }) {
  const id = nextId();
  return {
    id,
    start: `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title" preserveAspectRatio="xMidYMid meet">
      <title id="${id}-title">${escape(label)}</title><desc>${escape(description)}</desc>`,
  };
}

function niceTicks(min, max, count = 4) {
  if (min === max) return [min];
  return Array.from({ length: count + 1 }, (_, index) => min + ((max - min) * index) / count);
}

function xScale(domainMin, domainMax, from, to) {
  return (value) => from + ((value - domainMin) / (domainMax - domainMin || 1)) * (to - from);
}

function yScale(domainMin, domainMax, from, to) {
  return (value) => to - ((value - domainMin) / (domainMax - domainMin || 1)) * (to - from);
}

function range(values, { includeZero = false, pad = 0.12, min: floor, max: ceiling } = {}) {
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (includeZero) min = Math.min(0, min);
  if (floor !== undefined) min = floor;
  if (ceiling !== undefined) max = ceiling;
  if (max === min) max = min + 1;
  const spread = (max - min) * pad;
  return { min: min - spread, max: max + spread };
}

function legend(series) {
  return `<div class="chart-legend">${series
    .map((item) => `<span><i class="legend-swatch ${item.className}" aria-hidden="true"></i>${escape(item.label)}</span>`)
    .join('')}</div>`;
}

export function lineChart({
  data,
  xKey,
  yKey,
  label,
  description,
  format = (value) => decimal(value, 1),
  axisFormat = format,
  yMin,
  yMax,
  tone = 'accent',
  area = false,
  lastCallout = true,
}) {
  const width = 760;
  const height = 310;
  const margin = { top: 24, right: 26, bottom: 50, left: 66 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  const values = data.map((row) => Number(row[yKey]));
  const limits = range(values, { min: yMin, max: yMax, pad: 0.08 });
  const x = xScale(0, data.length - 1, margin.left, width - margin.right);
  const y = yScale(limits.min, limits.max, margin.top, height - margin.bottom);
  const points = data.map((row, index) => ({ row, px: x(index), py: y(Number(row[yKey])) }));
  const path = points.map((point, index) => `${index ? 'L' : 'M'}${point.px.toFixed(2)},${point.py.toFixed(2)}`).join(' ');
  const chart = openChart({ width, height, label, description });
  const areaPath = `${path} L${points.at(-1).px},${height - margin.bottom} L${points[0].px},${height - margin.bottom} Z`;
  const ticks = niceTicks(limits.min, limits.max, 4);
  const xStep = Math.ceil(data.length / 7);

  return `<figure class="chart figure">
    <div class="chart-frame">
      ${chart.start}
      <defs><linearGradient id="${chart.id}-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="grad-stop" /><stop offset="1" class="grad-fade" /></linearGradient></defs>
      <g class="grid" aria-hidden="true">${ticks.map((tick) => `<line x1="${margin.left}" x2="${width - margin.right}" y1="${y(tick)}" y2="${y(tick)}" /><text x="${margin.left - 12}" y="${y(tick) + 4}" text-anchor="end">${escape(axisFormat(tick))}</text>`).join('')}</g>
      ${area ? `<path class="area area-${tone}" d="${areaPath}" fill="url(#${chart.id}-fill)" />` : ''}
      <path class="series-line tone-${tone}" d="${path}" />
      ${points.map((point, index) => `<g class="point-group" tabindex="0" data-label="${escape(point.row[xKey])}" data-value="${escape(format(point.row[yKey]))}"><rect class="hit-area" x="${point.px - 10}" y="${point.py - 18}" width="20" height="36" /><circle class="chart-point tone-${tone}" cx="${point.px}" cy="${point.py}" r="${index === points.length - 1 ? 5 : 3.5}" />${lastCallout && index === points.length - 1 ? `<text class="last-value" x="${point.px - 4}" y="${point.py - 12}" text-anchor="end">${escape(format(point.row[yKey]))}</text>` : ''}</g>`).join('')}
      <g class="x-axis" aria-hidden="true">${data.map((row, index) => `<text class="${index % xStep === 0 || index === data.length - 1 ? '' : 'tick-optional'}" x="${x(index)}" y="${height - margin.bottom + 24}" text-anchor="middle">${escape(row[xKey])}</text>`).join('')}</g>
      </svg>
    </div>
  </figure>`;
}

export function columnChart({
  data,
  xKey,
  yKey,
  label,
  description,
  format = (value) => decimal(value, 2),
  axisFormat = (value) => decimal(value, 1),
  yMin,
  yMax,
  tone = 'accent',
}) {
  const width = 760;
  const height = 330;
  const margin = { top: 28, right: 20, bottom: 54, left: 57 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  const values = data.map((row) => Number(row[yKey]));
  const limits = range(values, { min: yMin, max: yMax, pad: 0.12 });
  const step = plotW / data.length;
  const barWidth = Math.min(48, step * 0.58);
  const y = yScale(limits.min, limits.max, margin.top, height - margin.bottom);
  const ticks = niceTicks(limits.min, limits.max, 4);
  const chart = openChart({ width, height, label, description });

  return `<figure class="chart figure">
    <div class="chart-frame">
      ${chart.start}
      <g class="grid" aria-hidden="true">${ticks.map((tick) => `<line x1="${margin.left}" x2="${width - margin.right}" y1="${y(tick)}" y2="${y(tick)}" /><text x="${margin.left - 12}" y="${y(tick) + 4}" text-anchor="end">${escape(axisFormat(tick))}</text>`).join('')}</g>
      ${data.map((row, index) => {
        const cx = margin.left + step * index + step / 2;
        const top = y(Number(row[yKey]));
        const barHeight = height - margin.bottom - top;
        return `<g class="bar-group ${index === data.length - 1 ? 'is-latest' : ''}" tabindex="0" data-label="${escape(row[xKey])}" data-value="${escape(format(row[yKey]))}">
          <rect class="bar tone-${tone}" x="${cx - barWidth / 2}" y="${top}" width="${barWidth}" height="${Math.max(barHeight, 1)}" rx="2" />
          <text class="value-label" x="${cx}" y="${top - 8}" text-anchor="middle">${escape(format(row[yKey]))}</text>
          <text class="x-label" x="${cx}" y="${height - margin.bottom + 24}" text-anchor="middle">${escape(row[xKey])}</text>
        </g>`;
      }).join('')}
      </svg>
    </div>
  </figure>`;
}

export function groupedColumns({
  data,
  xKey,
  series,
  label,
  description,
  format = (value) => decimal(value, 1),
  axisFormat = format,
}) {
  const width = 760;
  const height = 330;
  const margin = { top: 50, right: 18, bottom: 48, left: 55 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  const allValues = data.flatMap((row) => series.map((item) => Number(row[item.key])));
  const limits = range(allValues, { includeZero: true, pad: 0.08 });
  const step = plotW / data.length;
  const barWidth = Math.min(18, (step * 0.62) / series.length);
  const y = yScale(limits.min, limits.max, margin.top, height - margin.bottom);
  const ticks = niceTicks(limits.min, limits.max, 4);
  const chart = openChart({ width, height, label, description });

  return `<figure class="chart figure">
    ${legend(series.map((item) => ({ label: item.label, className: item.tone })))}
    <div class="chart-frame">
      ${chart.start}
      <g class="grid" aria-hidden="true">${ticks.map((tick) => `<line x1="${margin.left}" x2="${width - margin.right}" y1="${y(tick)}" y2="${y(tick)}" /><text x="${margin.left - 12}" y="${y(tick) + 4}" text-anchor="end">${escape(axisFormat(tick))}</text>`).join('')}</g>
      ${data.map((row, index) => {
        const center = margin.left + step * index + step / 2;
        return `<g class="bar-group">${series.map((item, itemIndex) => {
          const top = y(Number(row[item.key]));
          const x = center + (itemIndex - (series.length - 1) / 2) * (barWidth + 3) - barWidth / 2;
          return `<rect class="bar tone-${item.tone}" x="${x}" y="${top}" width="${barWidth}" height="${height - margin.bottom - top}" rx="1" tabindex="0" data-label="${escape(`${row[xKey]} · ${item.label}`)}" data-value="${escape(format(row[item.key]))}" />`;
        }).join('')}<text class="x-label" x="${center}" y="${height - margin.bottom + 24}" text-anchor="middle">${escape(row[xKey])}</text></g>`;
      }).join('')}
      </svg>
    </div>
  </figure>`;
}

export function horizontalBars({
  data,
  labelKey,
  valueKey,
  label,
  description,
  format = (value) => decimal(value, 1),
  max,
  tone = 'accent',
  valueSuffix = '',
}) {
  const width = 760;
  const rowHeight = 46;
  const margin = { top: 12, right: 70, bottom: 30, left: 210 };
  const height = data.length * rowHeight + margin.top + margin.bottom;
  const plotW = width - margin.left - margin.right;
  const ceiling = max ?? Math.max(...data.map((row) => Number(row[valueKey]))) * 1.12;
  const x = xScale(0, ceiling, margin.left, width - margin.right);
  const ticks = niceTicks(0, ceiling, 4);
  const chart = openChart({ width, height, label, description });

  return `<figure class="chart figure">
    <div class="chart-frame">
      ${chart.start}
      <g class="grid vertical" aria-hidden="true">${ticks.map((tick) => `<line x1="${x(tick)}" x2="${x(tick)}" y1="${margin.top}" y2="${height - margin.bottom}" /><text x="${x(tick)}" y="${height - 8}" text-anchor="middle">${escape(format(tick))}</text>`).join('')}</g>
      ${data.map((row, index) => {
        const cy = margin.top + index * rowHeight + rowHeight / 2;
        const barWidth = Math.max(x(Number(row[valueKey])) - margin.left, 1);
        return `<g class="h-bar-group" tabindex="0" data-label="${escape(row[labelKey])}" data-value="${escape(format(row[valueKey]))}${escape(valueSuffix)}">
          <text class="h-label" x="${margin.left - 12}" y="${cy + 4}" text-anchor="end">${escape(row[labelKey])}</text>
          <rect class="bar tone-${tone}" x="${margin.left}" y="${cy - 10}" width="${barWidth}" height="20" rx="2" />
          <text class="value-label" x="${margin.left + barWidth + 9}" y="${cy + 4}">${escape(format(row[valueKey]))}${escape(valueSuffix)}</text>
        </g>`;
      }).join('')}
      </svg>
    </div>
  </figure>`;
}

export function agePyramid({ data, label, description }) {
  const width = 760;
  const rowHeight = 28;
  const margin = { top: 46, right: 58, bottom: 32, left: 58 };
  const height = data.length * rowHeight + margin.top + margin.bottom;
  const center = width / 2;
  const halfW = center - margin.left - 72;
  const maxValue = Math.max(...data.flatMap((row) => [row.male, row.female])) * 1.15;
  const chart = openChart({ width, height, label, description });
  const ticks = [0, 2, 4, 6, 8];

  return `<figure class="chart figure">
    ${legend([{ label: 'Male', className: 'male' }, { label: 'Female', className: 'female' }])}
    <div class="chart-frame">
      ${chart.start}
      <g class="pyramid-head" aria-hidden="true"><text x="${center - 12}" y="22" text-anchor="end">Male</text><text x="${center + 12}" y="22">Female</text></g>
      <g class="grid" aria-hidden="true">${ticks.map((tick) => {
        const span = (tick / maxValue) * halfW;
        return `<line x1="${center - span}" x2="${center - span}" y1="${margin.top - 10}" y2="${height - margin.bottom}" /><line x1="${center + span}" x2="${center + span}" y1="${margin.top - 10}" y2="${height - margin.bottom}" /><text x="${center - span}" y="${height - 10}" text-anchor="middle">${tick}%</text><text x="${center + span}" y="${height - 10}" text-anchor="middle">${tick}%</text>`;
      }).join('')}</g>
      ${data.map((row, index) => {
        const cy = margin.top + index * rowHeight + rowHeight / 2;
        const maleW = (row.male / maxValue) * halfW;
        const femaleW = (row.female / maxValue) * halfW;
        return `<g class="pyramid-row"><g tabindex="0" data-label="Male, age ${row.band}" data-value="${decimal(row.male, 1)}%"><rect class="pyramid-bar male" x="${center - maleW - 56}" y="${cy - 8}" width="${maleW}" height="16" rx="1" /></g><g tabindex="0" data-label="Female, age ${row.band}" data-value="${decimal(row.female, 1)}%"><rect class="pyramid-bar female" x="${center + 56}" y="${cy - 8}" width="${femaleW}" height="16" rx="1" /></g><text class="age-label" x="${center}" y="${cy + 4}" text-anchor="middle">${escape(row.band)}</text></g>`;
      }).join('')}
      </svg>
    </div>
  </figure>`;
}

export function stackedTrend({ data, label, description }) {
  const width = 760;
  const height = 260;
  const margin = { top: 28, right: 28, bottom: 44, left: 54 };
  const y = yScale(0, 100, margin.top, height - margin.bottom);
  const x = xScale(0, data.length - 1, margin.left, width - margin.right);
  const points = data.map((row, index) => ({ row, px: x(index), py: y(row.value) }));
  const path = points.map((point, index) => `${index ? 'L' : 'M'}${point.px.toFixed(2)},${point.py.toFixed(2)}`).join(' ');
  const chart = openChart({ width, height, label, description });
  return `<figure class="chart figure">
    <div class="chart-frame">
      ${chart.start}
      <g class="grid" aria-hidden="true">${[0, 25, 50, 75, 100].map((tick) => `<line x1="${margin.left}" x2="${width - margin.right}" y1="${y(tick)}" y2="${y(tick)}" /><text x="${margin.left - 10}" y="${y(tick) + 4}" text-anchor="end">${tick}%</text>`).join('')}</g>
      <path class="series-line tone-accent" d="${path}" />
      ${points.map((point) => `<g tabindex="0" data-label="${point.row.year}" data-value="${decimal(point.row.value, 1)}%"><circle class="chart-point tone-accent" cx="${point.px}" cy="${point.py}" r="4" /></g>`).join('')}
      <g class="x-axis" aria-hidden="true">${data.map((row, index) => `<text x="${x(index)}" y="${height - margin.bottom + 24}" text-anchor="middle">${row.year}</text>`).join('')}</g>
      </svg>
    </div>
  </figure>`;
}
