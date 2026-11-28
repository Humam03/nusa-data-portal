// One locale-aware formatter for every figure on the portal.

const LOCALE = 'id-ID';

export function number(value, options = {}) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
  return new Intl.NumberFormat(LOCALE, options).format(value);
}

export function decimal(value, digits = 1) {
  return number(value, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function percent(value, digits = 2) {
  return `${decimal(value, digits)}%`;
}

export function signedPercent(value, digits = 2) {
  const sign = Number(value) > 0 ? '+' : '';
  return `${sign}${decimal(value, digits)}%`;
}

export function rupiah(value) {
  return `Rp ${number(value, { maximumFractionDigits: 0 })}`;
}

export function rupiahCompact(value) {
  if (value >= 1_000_000_000_000) return `Rp ${decimal(value / 1_000_000_000_000, 2)} triliun`;
  if (value >= 1_000_000_000) return `Rp ${decimal(value / 1_000_000_000, 1)} miliar`;
  if (value >= 1_000_000) return `Rp ${decimal(value / 1_000_000, 1)} juta`;
  return rupiah(value);
}

export function point(value, digits = 1) {
  const sign = Number(value) > 0 ? '+' : '';
  return `${sign}${decimal(value, digits)}`;
}

export function monthYear(index) {
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index];
}

export function groupedDigits(value) {
  const text = String(value ?? '').replace(/[^0-9]/g, '');
  return text ? number(Number(text), { maximumFractionDigits: 0 }) : '';
}
