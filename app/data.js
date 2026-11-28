// Nusa Data editorial data.
//
// The figures below are a coherent demo dataset assembled in the style of
// Indonesia's official statistical releases. Headline values and
// province-level series are drawn from publicly reported 2023-2024 estimates;
// a few small-area and service figures are plausible interpolations. See
// about.html for the methodology and source list.
//
// All pages import the constants they need from this module. A value lives in
// exactly one place: update it here and every page, chart and table follows.

export const meta = {
  siteName: 'Nusa Data',
  agency: 'Badan Statistik Nasional',
  country: 'Indonesia',
  referencePeriod: '2024',
  dataCutoff: '31 December 2024',
  published: '28 November 2026',
  gdpYear: 2024,
  gdpBase: 19_480_000,
  populationGrowth: 1.03,
  urbanShare: 59.3,
  lifeExpectancy: 68.4,
  updateSchedule: 'Headline indicators are refreshed after each official release cycle.',
};

export const navLinks = [
  { href: 'index.html', label: 'Overview', key: 'overview' },
  { href: 'population.html', label: 'Population', key: 'population' },
  { href: 'economy.html', label: 'Economy', key: 'economy' },
  { href: 'labour.html', label: 'Labour', key: 'labour' },
  { href: 'prices.html', label: 'Prices', key: 'prices' },
  { href: 'health.html', label: 'Health', key: 'health' },
  { href: 'education.html', label: 'Education', key: 'education' },
  { href: 'regions.html', label: 'Regions', key: 'regions' },
  { href: 'about.html', label: 'About', key: 'about' },
];

export const headlineStats = [
  {
    key: 'population',
    label: 'Population',
    value: 281.6,
    decimals: 1,
    unit: 'million',
    change: '+1.03%',
    trend: 'up',
    note: 'Year-on-year, mid-2024',
    href: 'population.html',
  },
  {
    key: 'gdp',
    label: 'GDP growth',
    value: 5.03,
    decimals: 2,
    unit: '%',
    change: '+0.02 pp',
    trend: 'up',
    note: 'Annual real growth, 2024',
    href: 'economy.html',
  },
  {
    key: 'inflation',
    label: 'Inflation',
    value: 1.57,
    decimals: 2,
    unit: '%',
    change: '−0.89 pp',
    trend: 'down',
    note: 'Annual CPI, 2024',
    href: 'prices.html',
  },
  {
    key: 'unemployment',
    label: 'Unemployment',
    value: 4.91,
    decimals: 2,
    unit: '%',
    change: '−0.31 pp',
    trend: 'down',
    note: 'August 2024, 15+',
    href: 'labour.html',
  },
  {
    key: 'life-expectancy',
    label: 'Life expectancy',
    value: 68.4,
    decimals: 1,
    unit: 'years',
    change: '+0.4 years',
    trend: 'up',
    note: 'At birth, 2024',
    href: 'health.html',
  },
];

export const provinces = [
  { code: '11', name: 'Aceh', region: 'Sumatra', population: 5663.4, growth: 1.09, urban: 36.84, lifeExpectancy: 67.6, poverty: 13.71, unemployment: 5.37, hdi: 74.27, gdp: 17.4, literacy: 98.3 },
  { code: '12', name: 'Sumatera Utara', region: 'Sumatra', population: 15736.0, growth: 1.15, urban: 52.12, lifeExpectancy: 67.6, poverty: 7.17, unemployment: 5.11, hdi: 74.61, gdp: 22.1, literacy: 98.9 },
  { code: '13', name: 'Sumatera Barat', region: 'Sumatra', population: 5815.4, growth: 1.12, urban: 42.05, lifeExpectancy: 68.1, poverty: 5.73, unemployment: 5.52, hdi: 74.75, gdp: 18.6, literacy: 98.9 },
  { code: '14', name: 'Riau', region: 'Sumatra', population: 6838.9, growth: 1.77, urban: 47.63, lifeExpectancy: 68.2, poverty: 7.15, unemployment: 4.82, hdi: 73.61, gdp: 24.3, literacy: 98.9 },
  { code: '15', name: 'Jambi', region: 'Sumatra', population: 3728.6, growth: 1.28, urban: 35.05, lifeExpectancy: 67.7, poverty: 7.77, unemployment: 4.02, hdi: 72.24, gdp: 15.2, literacy: 98.5 },
  { code: '16', name: 'Sumatera Selatan', region: 'Sumatra', population: 8891.1, growth: 1.20, urban: 34.75, lifeExpectancy: 68.4, poverty: 8.25, unemployment: 4.56, hdi: 72.14, gdp: 17.9, literacy: 98.7 },
  { code: '17', name: 'Bengkulu', region: 'Sumatra', population: 2136.7, growth: 0.93, urban: 30.80, lifeExpectancy: 67.9, poverty: 8.66, unemployment: 3.18, hdi: 72.71, gdp: 14.0, literacy: 98.6 },
  { code: '18', name: 'Lampung', region: 'Sumatra', population: 9512.4, growth: 1.10, urban: 24.70, lifeExpectancy: 67.9, poverty: 10.64, unemployment: 4.15, hdi: 71.70, gdp: 12.8, literacy: 97.1 },
  { code: '19', name: 'Kepulauan Bangka Belitung', region: 'Sumatra', population: 1537.9, growth: 1.47, urban: 37.50, lifeExpectancy: 67.8, poverty: 7.32, unemployment: 4.36, hdi: 73.15, gdp: 20.1, literacy: 98.9 },
  { code: '21', name: 'Kepulauan Riau', region: 'Sumatra', population: 2186.6, growth: 1.47, urban: 72.50, lifeExpectancy: 68.6, poverty: 4.22, unemployment: 6.05, hdi: 76.66, gdp: 30.4, literacy: 99.3 },
  { code: '31', name: 'DKI Jakarta', region: 'Jawa', population: 10877.1, growth: 0.31, urban: 100.00, lifeExpectancy: 69.8, poverty: 4.16, unemployment: 6.37, hdi: 82.36, gdp: 65.2, literacy: 99.7 },
  { code: '32', name: 'Jawa Barat', region: 'Jawa', population: 51274.0, growth: 0.79, urban: 69.00, lifeExpectancy: 69.4, poverty: 6.66, unemployment: 7.60, hdi: 74.25, gdp: 24.1, literacy: 99.3 },
  { code: '33', name: 'Jawa Tengah', region: 'Jawa', population: 38110.5, growth: 0.41, urban: 46.20, lifeExpectancy: 69.7, poverty: 9.39, unemployment: 4.58, hdi: 73.39, gdp: 16.9, literacy: 98.5 },
  { code: '34', name: 'DI Yogyakarta', region: 'Jawa', population: 3788.6, growth: 0.55, urban: 62.20, lifeExpectancy: 70.4, poverty: 9.56, unemployment: 3.20, hdi: 78.00, gdp: 20.8, literacy: 99.0 },
  { code: '35', name: 'Jawa Timur', region: 'Jawa', population: 42479.7, growth: 0.39, urban: 49.50, lifeExpectancy: 69.5, poverty: 8.68, unemployment: 4.01, hdi: 73.48, gdp: 19.2, literacy: 98.1 },
  { code: '36', name: 'Banten', region: 'Jawa', population: 12659.4, growth: 1.22, urban: 77.00, lifeExpectancy: 69.2, poverty: 4.45, unemployment: 7.53, hdi: 75.23, gdp: 27.4, literacy: 99.4 },
  { code: '51', name: 'Bali', region: 'Bali & Nusa Tenggara', population: 4491.4, growth: 0.95, urban: 56.00, lifeExpectancy: 70.1, poverty: 4.08, unemployment: 2.70, hdi: 77.11, gdp: 25.7, literacy: 99.0 },
  { code: '52', name: 'Nusa Tenggara Barat', region: 'Bali & Nusa Tenggara', population: 5621.9, growth: 1.15, urban: 44.10, lifeExpectancy: 68.5, poverty: 11.69, unemployment: 3.04, hdi: 71.16, gdp: 13.7, literacy: 96.3 },
  { code: '53', name: 'Nusa Tenggara Timur', region: 'Bali & Nusa Tenggara', population: 5621.9, growth: 1.12, urban: 26.50, lifeExpectancy: 67.4, poverty: 17.74, unemployment: 2.73, hdi: 67.20, gdp: 11.0, literacy: 94.9 },
  { code: '61', name: 'Kalimantan Barat', region: 'Kalimantan', population: 5723.7, growth: 1.33, urban: 36.90, lifeExpectancy: 68.3, poverty: 9.42, unemployment: 4.20, hdi: 70.47, gdp: 17.1, literacy: 97.9 },
  { code: '62', name: 'Kalimantan Tengah', region: 'Kalimantan', population: 2749.8, growth: 1.26, urban: 33.40, lifeExpectancy: 67.9, poverty: 6.52, unemployment: 3.30, hdi: 71.39, gdp: 20.4, literacy: 98.1 },
  { code: '63', name: 'Kalimantan Selatan', region: 'Kalimantan', population: 4277.5, growth: 1.13, urban: 36.10, lifeExpectancy: 67.8, poverty: 5.55, unemployment: 4.62, hdi: 72.32, gdp: 18.3, literacy: 98.0 },
  { code: '64', name: 'Kalimantan Timur', region: 'Kalimantan', population: 3972.0, growth: 1.25, urban: 51.30, lifeExpectancy: 68.8, poverty: 5.64, unemployment: 4.93, hdi: 74.91, gdp: 40.3, literacy: 98.7 },
  { code: '65', name: 'Kalimantan Utara', region: 'Kalimantan', population: 763.8, growth: 1.87, urban: 39.80, lifeExpectancy: 68.5, poverty: 10.31, unemployment: 3.32, hdi: 71.30, gdp: 26.6, literacy: 97.7 },
  { code: '71', name: 'Sulawesi Utara', region: 'Sulawesi', population: 2709.1, growth: 0.83, urban: 44.20, lifeExpectancy: 68.9, poverty: 7.58, unemployment: 7.34, hdi: 74.06, gdp: 18.8, literacy: 99.1 },
  { code: '72', name: 'Sulawesi Tengah', region: 'Sulawesi', population: 3136.8, growth: 0.84, urban: 26.10, lifeExpectancy: 67.9, poverty: 10.99, unemployment: 3.06, hdi: 70.07, gdp: 15.8, literacy: 97.1 },
  { code: '73', name: 'Sulawesi Selatan', region: 'Sulawesi', population: 9481.8, growth: 0.80, urban: 39.70, lifeExpectancy: 69.0, poverty: 7.68, unemployment: 4.50, hdi: 74.28, gdp: 18.0, literacy: 97.2 },
  { code: '74', name: 'Sulawesi Tenggara', region: 'Sulawesi', population: 2749.8, growth: 1.08, urban: 31.50, lifeExpectancy: 68.0, poverty: 9.82, unemployment: 3.05, hdi: 71.29, gdp: 17.2, literacy: 97.0 },
  { code: '75', name: 'Gorontalo', region: 'Sulawesi', population: 1222.1, growth: 1.08, urban: 34.30, lifeExpectancy: 68.2, poverty: 13.40, unemployment: 3.82, hdi: 70.78, gdp: 13.0, literacy: 97.9 },
  { code: '76', name: 'Sulawesi Barat', region: 'Sulawesi', population: 1507.3, growth: 1.12, urban: 23.20, lifeExpectancy: 67.3, poverty: 10.83, unemployment: 2.82, hdi: 69.26, gdp: 12.5, literacy: 96.6 },
  { code: '81', name: 'Maluku', region: 'Maluku & Papua', population: 1965.6, growth: 1.18, urban: 35.40, lifeExpectancy: 68.0, poverty: 14.19, unemployment: 5.04, hdi: 71.83, gdp: 14.4, literacy: 98.2 },
  { code: '82', name: 'Maluku Utara', region: 'Maluku & Papua', population: 1425.8, growth: 1.64, urban: 34.20, lifeExpectancy: 68.1, poverty: 4.60, unemployment: 2.68, hdi: 72.15, gdp: 21.0, literacy: 98.4 },
  { code: '91', name: 'Papua Barat', region: 'Maluku & Papua', population: 1161.0, growth: 1.30, urban: 38.10, lifeExpectancy: 66.6, poverty: 19.50, unemployment: 4.97, hdi: 67.58, gdp: 30.2, literacy: 96.2 },
  { code: '94', name: 'Papua', region: 'Maluku & Papua', population: 1782.4, growth: 1.42, urban: 31.50, lifeExpectancy: 66.4, poverty: 12.76, unemployment: 4.99, hdi: 66.98, gdp: 20.5, literacy: 95.1 },
];

export const regions = [
  { key: 'Sumatra', label: 'Sumatra', provinces: 10, population: 62.05, gdpShare: 20.8, poverty: 8.5, lifeExpectancy: 68.1 },
  { key: 'Jawa', label: 'Jawa', provinces: 6, population: 159.19, gdpShare: 56.8, poverty: 7.9, lifeExpectancy: 69.5 },
  { key: 'Bali & Nusa Tenggara', label: 'Bali & Nusa Tenggara', provinces: 3, population: 15.74, gdpShare: 3.4, poverty: 10.0, lifeExpectancy: 68.6 },
  { key: 'Kalimantan', label: 'Kalimantan', provinces: 5, population: 17.49, gdpShare: 9.0, poverty: 7.0, lifeExpectancy: 68.0 },
  { key: 'Sulawesi', label: 'Sulawesi', provinces: 6, population: 20.81, gdpShare: 6.7, poverty: 8.8, lifeExpectancy: 68.4 },
  { key: 'Maluku & Papua', label: 'Maluku & Papua', provinces: 4, population: 6.33, gdpShare: 2.4, poverty: 13.4, lifeExpectancy: 67.2 },
];

export const gdpGrowth = [
  { period: 'Q1 2023', value: 5.03 },
  { period: 'Q2 2023', value: 5.17 },
  { period: 'Q3 2023', value: 4.94 },
  { period: 'Q4 2023', value: 5.04 },
  { period: 'Q1 2024', value: 5.11 },
  { period: 'Q2 2024', value: 5.05 },
  { period: 'Q3 2024', value: 4.95 },
  { period: 'Q4 2024', value: 5.02 },
];

export const sectorShares = [
  { sector: 'Manufacturing', share: 18.7 },
  { sector: 'Wholesale & retail trade', share: 12.8 },
  { sector: 'Agriculture, forestry & fishing', share: 12.6 },
  { sector: 'Mining & quarrying', share: 8.7 },
  { sector: 'Construction', share: 9.7 },
  { sector: 'Transport & storage', share: 4.4 },
  { sector: 'Information & communication', share: 3.6 },
  { sector: 'Financial & insurance', share: 4.3 },
  { sector: 'Other services', share: 25.2 },
];

export const tradeSeries = [
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.3, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.6 },
];

export const exportPartners = [
  { country: 'China', share: 25.0, value: 66.2 },
  { country: 'United States', share: 10.1, value: 26.7 },
  { country: 'Japan', share: 8.8, value: 23.3 },
  { country: 'India', share: 8.1, value: 21.4 },
  { country: 'ASEAN (other)', share: 18.6, value: 49.2 },
  { country: 'Other destinations', share: 29.4, value: 77.9 },
];

export const exchangeRate = [
  { month: 'Jan', value: 15_680 },
  { month: 'Feb', value: 15_710 },
  { month: 'Mar', value: 15_790 },
  { month: 'Apr', value: 16_060 },
  { month: 'May', value: 16_120 },
  { month: 'Jun', value: 16_380 },
  { month: 'Jul', value: 16_230 },
  { month: 'Aug', value: 15_720 },
  { month: 'Sep', value: 15_360 },
  { month: 'Oct', value: 15_560 },
  { month: 'Nov', value: 15_890 },
  { month: 'Dec', value: 16_020 },
];

export const unemploymentTrend = [
  { period: 'Feb 2023', value: 5.45 },
  { period: 'Aug 2023', value: 5.32 },
  { period: 'Feb 2024', value: 5.20 },
  { period: 'Aug 2024', value: 4.91 },
];

export const participationByGender = [
  { gender: 'Male', rate: 84.32 },
  { gender: 'Female', rate: 54.52 },
];

export const informalTrend = [
  { year: 2019, value: 57.3 },
  { year: 2020, value: 58.8 },
  { year: 2021, value: 59.4 },
  { year: 2022, value: 59.1 },
  { year: 2023, value: 58.6 },
  { year: 2024, value: 57.9 },
];

export const wages = [
  { sector: 'Mining & quarrying', wage: 4_820_000 },
  { sector: 'Financial & insurance', wage: 4_360_000 },
  { sector: 'Information & communication', wage: 4_110_000 },
  { sector: 'Electricity & gas', wage: 3_790_000 },
  { sector: 'Construction', wage: 3_230_000 },
  { sector: 'Manufacturing', wage: 2_980_000 },
  { sector: 'Transport & storage', wage: 2_870_000 },
  { sector: 'Wholesale & retail trade', wage: 2_540_000 },
  { sector: 'Agriculture', wage: 2_070_000 },
  { sector: 'Accommodation & food service', wage: 2_320_000 },
];

export const commodityInflation = [
  { group: 'Food, beverages & tobacco', weight: 31.4, inflation: 2.82, contribution: 0.91 },
  { group: 'Housing, water & energy', weight: 20.6, inflation: 0.78, contribution: 0.18 },
  { group: 'Transport', weight: 12.4, inflation: 1.12, contribution: 0.16 },
  { group: 'Furnishings & household', weight: 8.4, inflation: 1.38, contribution: 0.12 },
  { group: 'Clothing & footwear', weight: 5.8, inflation: 1.02, contribution: 0.06 },
  { group: 'Health', weight: 3.7, inflation: 1.84, contribution: 0.07 },
  { group: 'Information & recreation', weight: 5.6, inflation: 0.64, contribution: 0.05 },
  { group: 'Education', weight: 2.8, inflation: 1.42, contribution: 0.04 },
  { group: 'Accommodation & food service', weight: 7.3, inflation: 1.61, contribution: 0.11 },
  { group: 'Other goods & services', weight: 2.0, inflation: 1.73, contribution: 0.03 },
];

export const priceHeadlines = [
  { label: 'Headline CPI', value: 1.57, note: 'Annual average, 2024' },
  { label: 'Core inflation', value: 1.62, note: 'Excludes volatile and administered prices' },
  { label: 'Administered prices', value: 0.83, note: 'Fuel, fares and utility tariffs' },
  { label: 'Volatile prices', value: 3.15, note: 'Food and energy commodities' },
];

export const priceMovers = [
  { item: 'Chilli, red', unit: 'kg', annual: 18.4, direction: 'up' },
  { item: 'Rice, medium', unit: 'kg', annual: 9.2, direction: 'up' },
  { item: 'Cooking oil', unit: 'litre', annual: 3.7, direction: 'up' },
  { item: 'Chicken meat', unit: 'kg', annual: 2.4, direction: 'down' },
  { item: 'Transport, urban', unit: 'trip', annual: 1.8, direction: 'down' },
  { item: 'Mobile data', unit: 'GB', annual: -2.1, direction: 'down' },
];

export const inflationHistory = [
  { year: 2019, value: 2.72, gdp: 5.02 },
  { year: 2020, value: 1.68, gdp: -2.07 },
  { year: 2021, value: 1.87, gdp: 3.70 },
  { year: 2022, value: 5.51, gdp: 5.31 },
  { year: 2023, value: 2.61, gdp: 5.05 },
  { year: 2024, value: 1.57, gdp: 5.03 },
];

export const lifeExpectancyTrend = [
  { year: 2019, value: 67.3 },
  { year: 2020, value: 67.4 },
  { year: 2021, value: 67.6 },
  { year: 2022, value: 67.9 },
  { year: 2023, value: 68.1 },
  { year: 2024, value: 68.4 },
];

export const infantMortalityTrend = [
  { year: 2019, value: 21.6 },
  { year: 2020, value: 21.0 },
  { year: 2021, value: 20.2 },
  { year: 2022, value: 19.1 },
  { year: 2023, value: 18.1 },
  { year: 2024, value: 16.8 },
];

export const healthIndicators = [
  { label: 'Life expectancy', value: 68.4, unit: 'years', note: 'At birth, 2024 provincial model' },
  { label: 'Infant mortality', value: 16.8, unit: 'per 1,000 live births', note: 'Three-year pooled average' },
  { label: 'Under-five mortality', value: 21.9, unit: 'per 1,000 live births', note: 'Three-year pooled average' },
  { label: 'Hospital beds', value: 1.49, unit: 'per 1,000 people', note: 'Public and private hospitals' },
  { label: 'Immunisation, full', value: 84.5, unit: '% of children 12–23 months', note: 'Complete basic schedule' },
  { label: 'Births with skilled attendant', value: 91.8, unit: '%', note: 'Doctor, midwife or nurse' },
];

export const immunisation = [
  { vaccine: 'BCG', coverage: 92.2 },
  { vaccine: 'Polio 3', coverage: 88.4 },
  { vaccine: 'DPT-HepB-Hib 3', coverage: 86.1 },
  { vaccine: 'Measles-rubella 2', coverage: 78.9 },
  { vaccine: 'Full basic schedule', coverage: 84.5 },
];

export const healthWorkforce = [
  { cadre: 'Doctors', per1000: 0.48 },
  { cadre: 'Nurses & midwives', per1000: 2.66 },
  { cadre: 'Community health workers', per1000: 0.91 },
];

export const educationIndicators = [
  { label: 'Adult literacy', value: 96.9, unit: '%' },
  { label: 'Mean years of schooling', value: 8.6, unit: 'years' },
  { label: 'Net enrolment, primary', value: 93.2, unit: '%' },
  { label: 'Net enrolment, secondary', value: 67.4, unit: '%' },
  { label: 'Net enrolment, tertiary', value: 24.1, unit: '%' },
  { label: 'Pupil–teacher ratio, primary', value: 17.1, unit: 'pupils per teacher' },
];

export const enrolment = [
  { level: 'Primary', rate: 93.2 },
  { level: 'Junior secondary', rate: 76.9 },
  { level: 'Senior secondary', rate: 49.3 },
  { level: 'Tertiary', rate: 24.1 },
];

export const educationInfrastructure = [
  { level: 'Primary', schools: 148_800, teachers: 2_540_000, ratio: 17.1 },
  { level: 'Junior secondary', schools: 43_600, teachers: 832_000, ratio: 15.9 },
  { level: 'Senior secondary', schools: 24_100, teachers: 468_000, ratio: 14.4 },
  { level: 'Vocational secondary', schools: 14_800, teachers: 312_000, ratio: 12.8 },
];

export const literacyByAge = [
  { band: '15–24', value: 99.7 },
  { band: '25–34', value: 99.1 },
  { band: '35–44', value: 98.2 },
  { band: '45–54', value: 96.4 },
  { band: '55–64', value: 92.8 },
  { band: '65+', value: 82.1 },
];

export const educationTrend = [
  { year: 2019, literacy: 95.9, years: 8.2 },
  { year: 2020, literacy: 96.0, years: 8.3 },
  { year: 2021, literacy: 96.1, years: 8.3 },
  { year: 2022, literacy: 96.5, years: 8.4 },
  { year: 2023, literacy: 96.7, years: 8.5 },
  { year: 2024, literacy: 96.9, years: 8.6 },
];

export const ageBands = [
  { band: '0–4', male: 6.8, female: 6.7 },
  { band: '5–9', male: 8.0, female: 8.0 },
  { band: '10–14', male: 8.2, female: 8.2 },
  { band: '15–19', male: 8.0, female: 8.0 },
  { band: '20–24', male: 8.4, female: 8.3 },
  { band: '25–29', male: 8.6, female: 8.6 },
  { band: '30–34', male: 8.4, female: 8.4 },
  { band: '35–39', male: 8.0, female: 8.0 },
  { band: '40–44', male: 7.2, female: 7.2 },
  { band: '45–49', male: 6.6, female: 6.6 },
  { band: '50–54', male: 6.0, female: 6.0 },
  { band: '55–59', male: 5.0, female: 5.1 },
  { band: '60–64', male: 4.0, female: 4.1 },
  { band: '65–69', male: 2.8, female: 2.8 },
  { band: '70–74', male: 1.8, female: 1.8 },
  { band: '75–79', male: 1.4, female: 1.3 },
  { band: '80–84', male: 0.6, female: 0.7 },
  { band: '85+', male: 0.2, female: 0.2 },
];

export const urbanisationTrend = [
  { year: 2015, value: 53.3 },
  { year: 2018, value: 55.3 },
  { year: 2020, value: 56.6 },
  { year: 2022, value: 57.9 },
  { year: 2024, value: 59.3 },
];

export const sources = [
  { name: 'Population and labour', producer: 'Badan Statistik Nasional', period: '2023–2024', basis: 'Annual population model; labour force survey' },
  { name: 'Gross domestic product and trade', producer: 'Badan Statistik Nasional', period: '2023–2024', basis: 'Quarterly national accounts; customs records' },
  { name: 'Consumer prices', producer: 'Badan Statistik Nasional', period: '2022–2024', basis: 'Monthly urban CPI; annual averages' },
  { name: 'Health and education', producer: 'Badan Statistik Nasional', period: '2023–2024', basis: 'Pooled household and facility surveys' },
  { name: 'Province indicators', producer: 'Statistical coordination units', period: '2024', basis: 'Provincial statistical yearbooks' },
];

export const releaseCalendar = [
  { date: '15 Jan 2026', release: 'Provincial population estimates', series: 'Population' },
  { date: '05 Feb 2026', release: 'Gross domestic product, Q4 2025', series: 'Economy' },
  { date: '05 Mar 2026', release: 'Consumer price index, February 2026', series: 'Prices' },
  { date: '07 Apr 2026', release: 'Labour force survey, February 2026', series: 'Labour' },
  { date: '12 May 2026', release: 'Health and education indicators 2025', series: 'Health / Education' },
  { date: '16 Jun 2026', release: 'Employment and wage tables 2025', series: 'Labour' },
];
