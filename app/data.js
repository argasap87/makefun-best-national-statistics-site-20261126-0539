// Solara's figures. Every series is the Solara Statistics Office's own
// published series; the year a figure belongs to is shown beside it on
// every page, and the release that published it is named in Data & methods.
// The country is fictional; the arithmetic is real — the regional
// populations add up to the national total, and the sector shares to 100.

export const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const SOURCE = {
  yearbook: 'Statistical Yearbook 2025',
  population: 'Population Estimates, June 2025 release',
  nationalAccounts: 'National Accounts 2025, September release',
  labour: 'Labour Force Survey 2025',
  prices: 'Consumer Prices, October 2025 release',
  health: 'Health & Vital Statistics 2025',
  regions: 'Regional Accounts & Population 2025',
};

export const SERIES = {
  // millions of people at 30 June
  population: [4.31, 4.36, 4.41, 4.47, 4.52, 4.58, 4.64, 4.70, 4.76, 4.82],
  // $ billion, current prices
  gdp: [46.2, 48.1, 50.3, 52.0, 50.8, 54.6, 57.9, 59.8, 60.5, 61.4],
  // percent of the labour force
  unemployment: [6.8, 6.4, 5.9, 5.5, 7.1, 6.2, 5.4, 4.8, 4.4, 4.1],
  // percent, annual change in the consumer price index
  inflation: [1.8, 2.1, 2.4, 1.9, 0.7, 2.9, 3.4, 2.8, 2.5, 2.3],
  // years at birth
  lifeExpectancy: [79.4, 79.6, 79.8, 80.1, 79.9, 80.4, 80.7, 80.9, 81.0, 81.2],
  // years
  medianAge: [36.1, 36.4, 36.7, 37.0, 37.3, 37.5, 37.8, 38.0, 38.2, 38.4],
  // $ per person
  gdpPerCapita: [10719, 11032, 11406, 11633, 11239, 11921, 12478, 12723, 12710, 12739],
};

// Age structure, 2025, share of the population in percent.
export const AGE_GROUPS_2025 = [
  { label: '0–14', share: 17.8 },
  { label: '15–24', share: 12.4 },
  { label: '25–44', share: 28.6 },
  { label: '45–64', share: 26.1 },
  { label: '65+', share: 15.1 },
];

// Vital events, 2025.
export const VITAL_2025 = {
  births: 52400,
  deaths: 38900,
  marriages: 21300,
  divorces: 8400,
  naturalIncrease: 13500,
  netMigration: 46500,
};

// Share of gross value added, 2025, percent.
export const SECTORS_2025 = [
  { label: 'Services', share: 61, detail: 'Trade, tourism, finance and public services' },
  { label: 'Industry', share: 27, detail: 'Solar manufacturing, food processing, shipbuilding' },
  { label: 'Agriculture', share: 12, detail: 'Citrus, olives, fisheries and hill farming' },
];

// Trade, 2025, $ billion.
export const TRADE_2025 = {
  exports: 18.2,
  imports: 17.6,
  balance: 0.6,
  partners: [
    { partner: 'Meridian Union', exports: 6.1, imports: 5.4 },
    { partner: 'Kestrel States', exports: 3.8, imports: 3.9 },
    { partner: 'Alder Republic', exports: 2.9, imports: 2.6 },
    { partner: 'Other partners', exports: 5.4, imports: 5.7 },
  ],
};

// The six regions. Populations are 2025 and add up to 4.82 million.
// Each region has its own 2016–2025 population path so the year scrubber
// repaints the map, and its own 2025 GDP per capita and unemployment rate.
export const REGIONS = [
  {
    id: 'solara-city', name: 'Solara City', kind: 'Capital region',
    population: [1.42, 1.44, 1.46, 1.48, 1.50, 1.53, 1.56, 1.58, 1.60, 1.62],
    gdpPerCapita: 16840, unemployment: 3.4,
    note: 'The capital and its harbour towns; a third of Solara lives here.',
  },
  {
    id: 'coral-coast', name: 'Coral Coast', kind: 'Coastal region',
    population: [0.86, 0.87, 0.89, 0.90, 0.91, 0.93, 0.94, 0.96, 0.97, 0.98],
    gdpPerCapita: 12480, unemployment: 4.0,
    note: 'Beaches, fisheries and the resort towns; tourism employs one in five workers.',
  },
  {
    id: 'riverlands', name: 'Riverlands', kind: 'Agricultural region',
    population: [0.68, 0.69, 0.70, 0.71, 0.71, 0.72, 0.72, 0.73, 0.73, 0.74],
    gdpPerCapita: 10320, unemployment: 4.6,
    note: 'Citrus groves and olive terraces along the River Vara.',
  },
  {
    id: 'highplain', name: 'Highplain', kind: 'Inland region',
    population: [0.58, 0.58, 0.59, 0.59, 0.60, 0.60, 0.60, 0.61, 0.61, 0.61],
    gdpPerCapita: 9870, unemployment: 5.1,
    note: 'Solar farms and hill farming on the central plateau.',
  },
  {
    id: 'ember-isles', name: 'Ember Isles', kind: 'Island region',
    population: [0.42, 0.43, 0.43, 0.44, 0.44, 0.45, 0.46, 0.46, 0.47, 0.47],
    gdpPerCapita: 11230, unemployment: 4.3,
    note: 'Nine inhabited islands; ferries are the morning commute.',
  },
  {
    id: 'northgate', name: 'Northgate', kind: 'Border region',
    population: [0.35, 0.36, 0.36, 0.37, 0.37, 0.38, 0.39, 0.39, 0.40, 0.40],
    gdpPerCapita: 9140, unemployment: 5.8,
    note: 'The northern gateway; cross-border trade and logistics.',
  },
];

export const RELEASES = [
  { date: '12 Nov 2025', title: 'Population Estimates, June 2025', note: 'Solara reaches 4.82 million people.' },
  { date: '28 Oct 2025', title: 'Consumer Prices, October 2025', note: 'Inflation eases to 2.3% over the year.' },
  { date: '30 Sep 2025', title: 'National Accounts 2025', note: 'GDP $61.4 billion; economy grows 1.5%.' },
  { date: '15 Sep 2025', title: 'Labour Force Survey 2025', note: 'Unemployment falls to 4.1%, the lowest since 2016.' },
  { date: '02 Sep 2025', title: 'Regional Accounts & Population 2025', note: 'Solara City passes 1.6 million residents.' },
  { date: '18 Aug 2025', title: 'Health & Vital Statistics 2025', note: 'Life expectancy reaches 81.2 years.' },
];

export const CALENDAR = [
  { date: '14 Jan 2026', title: 'Consumer Prices, December 2025' },
  { date: '28 Jan 2026', title: 'Labour Force Survey, Q4 2025' },
  { date: '11 Feb 2026', title: 'Trade in Goods, December 2025' },
  { date: '25 Mar 2026', title: 'National Accounts 2025, revised' },
  { date: '15 Apr 2026', title: 'Population Estimates, December 2025' },
];

export function yearIndex(year) {
  const i = YEARS.indexOf(year);
  return i === -1 ? YEARS.length - 1 : i;
}

export function fmt(n, decimals = 1) {
  return n.toFixed(decimals);
}

export function fmtInt(n) {
  return n.toLocaleString('en-US');
}
