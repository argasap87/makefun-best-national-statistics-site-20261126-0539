// The five pages of the site. Each is a function of the data and the
// current state (year, map indicator, selected region), so the year
// scrubber and every control re-render the same page with new numbers.

import {
  YEARS, SOURCE, SERIES, AGE_GROUPS_2025, VITAL_2025, SECTORS_2025,
  TRADE_2025, REGIONS, RELEASES, CALENDAR, yearIndex, fmt, fmtInt,
} from './data.js';
import { barChart, lineChart, donut, pyramid, atlasMap } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function yearScrubber(year) {
  return `<div class="scrubber card">
    <label for="year">Year <output id="year-out">${year}</output></label>
    <input type="range" id="year" min="2016" max="2025" step="1" value="${year}" aria-label="Choose a year">
    <div class="scrubber-scale"><span>2016</span><span>2025</span></div>
    <p class="hint">Scrub the year — every figure, chart and the map repaint for that year.</p>
  </div>`;
}

function kpiStrip(year) {
  const i = yearIndex(year);
  const prev = Math.max(0, i - 1);
  const growth = (((SERIES.population[i] - SERIES.population[prev]) / SERIES.population[prev]) * 100).toFixed(1);
  const tiles = [
    { value: `${fmt(SERIES.population[i])}m`, label: 'Population', sub: `+${growth}% on ${YEARS[prev]}`, src: SOURCE.population },
    { value: `$${fmt(SERIES.gdp[i])}bn`, label: 'GDP', sub: `$${fmtInt(SERIES.gdpPerCapita[i])} per person`, src: SOURCE.nationalAccounts },
    { value: `${fmt(SERIES.unemployment[i])}%`, label: 'Unemployment', sub: 'Lowest since 2016', src: SOURCE.labour },
    { value: `${fmt(SERIES.inflation[i])}%`, label: 'Inflation', sub: 'Consumer prices, annual', src: SOURCE.prices },
    { value: `${fmt(SERIES.lifeExpectancy[i])} yrs`, label: 'Life expectancy', sub: 'At birth', src: SOURCE.health },
    { value: `${fmt(SERIES.medianAge[i])}`, label: 'Median age', sub: 'Years', src: SOURCE.population },
  ];
  return `<section class="kpis" aria-label="Key figures for ${year}">${tiles
    .map((t) => `<div class="kpi"><p class="kpi-value">${t.value}</p><p class="kpi-label">${t.label}</p><p class="kpi-sub">${t.sub}</p><p class="kpi-src">${esc(t.src)}</p></div>`)
    .join('')}</section>`;
}

function releaseList(items) {
  return `<ul class="releases">${items
    .map((r) => `<li><span class="rel-date">${esc(r.date)}</span><strong>${esc(r.title)}</strong><span>${esc(r.note)}</span></li>`)
    .join('')}</ul>`;
}

export function overview(state) {
  const { year, indicator } = state;
  const i = yearIndex(year);
  const totalPop = REGIONS.reduce((s, r) => s + r.population[i], 0);
  const indLabel = indicator === 'population' ? 'Population by region' : indicator === 'gdp' ? 'GDP per person by region' : 'Unemployment by region';
  const rows = REGIONS.map((r) => `<tr><td><a href="#/regions/${r.id}">${esc(r.name)}</a></td><td>${fmt(r.population[i])}m</td><td>$${fmtInt(r.gdpPerCapita)}</td><td>${fmt(r.unemployment)}%</td></tr>`).join('');
  return `<section class="hero">
    <h1>The Living Atlas of Solara</h1>
    <p class="lede">Every official figure about the Republic of Solara, pinned to the place it belongs — and to the year it was measured. Pick a year, pick an indicator, and the country repaints itself.</p>
    ${yearScrubber(year)}
  </section>
  ${kpiStrip(year)}
  <div class="two-col">
    <section class="card">
      <h2>${esc(indLabel)}, ${year}</h2>
      <div class="indicator-btns" role="group" aria-label="Map indicator">
        <button data-indicator="population" class="${indicator === 'population' ? 'on' : ''}">Population</button>
        <button data-indicator="gdp" class="${indicator === 'gdp' ? 'on' : ''}">GDP per person</button>
        <button data-indicator="unemployment" class="${indicator === 'unemployment' ? 'on' : ''}">Unemployment</button>
      </div>
      ${atlasMap({ regions: REGIONS, yearIndex: i, indicator, selectedId: state.regionId })}
      <p class="src">Source: ${esc(SOURCE.regions)} · ${year}</p>
    </section>
    <section class="card">
      <h2>GDP, 2016–${year} ($ billion)</h2>
      ${barChart({ values: SERIES.gdp.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), highlight: i, unit: ' $bn', decimals: 1 })}
      <p class="src">Source: ${esc(SOURCE.nationalAccounts)}</p>
      <h2>Life expectancy, 2016–${year}</h2>
      ${lineChart({ values: SERIES.lifeExpectancy.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), unit: ' yrs', decimals: 1 })}
      <p class="src">Source: ${esc(SOURCE.health)}</p>
    </section>
  </div>
  <div class="two-col">
    <section class="card">
      <h2>Regions at a glance, ${year}</h2>
      <p class="hint">Regional populations add up to the national total: ${fmt(totalPop)}m people.</p>
      <table class="data-table"><thead><tr><th>Region</th><th>Population</th><th>GDP / person</th><th>Unemployment</th></tr></thead><tbody>${rows}</tbody></table>
      <p><a href="#/regions">Explore all six regions →</a></p>
    </section>
    <section class="card">
      <h2>Latest releases</h2>
      ${releaseList(RELEASES)}
      <p><a href="#/data">Release calendar →</a></p>
    </section>
  </div>`;
}

export function people(state) {
  const { year } = state;
  const i = yearIndex(year);
  return `<section class="hero"><h1>People of Solara</h1>
  <p class="lede">${fmt(SERIES.population[i])} million people called Solara home in ${year} — median age ${fmt(SERIES.medianAge[i])}, life expectancy ${fmt(SERIES.lifeExpectancy[i])} years.</p>
  ${yearScrubber(year)}</section>
  ${kpiStrip(year)}
  <div class="two-col">
    <section class="card"><h2>Population, 2016–${year} (millions)</h2>
      ${barChart({ values: SERIES.population.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), highlight: i, unit: 'm', decimals: 2 })}
      <p class="src">Source: ${esc(SOURCE.population)}</p></section>
    <section class="card"><h2>Life expectancy at birth, 2016–${year}</h2>
      ${lineChart({ values: SERIES.lifeExpectancy.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), unit: ' yrs', decimals: 1 })}
      <p class="src">Source: ${esc(SOURCE.health)}</p></section>
  </div>
  <div class="two-col">
    <section class="card"><h2>Age structure, 2025</h2>
      ${pyramid({ groups: AGE_GROUPS_2025 })}
      <p class="src">Source: ${esc(SOURCE.population)} · 15.1% of Solara is 65 or older.</p></section>
    <section class="card"><h2>Vital events, 2025</h2>
      <table class="data-table"><tbody>
        <tr><th>Births</th><td>${fmtInt(VITAL_2025.births)}</td></tr>
        <tr><th>Deaths</th><td>${fmtInt(VITAL_2025.deaths)}</td></tr>
        <tr><th>Natural increase</th><td>+${fmtInt(VITAL_2025.naturalIncrease)}</td></tr>
        <tr><th>Net migration</th><td>+${fmtInt(VITAL_2025.netMigration)}</td></tr>
        <tr><th>Marriages</th><td>${fmtInt(VITAL_2025.marriages)}</td></tr>
        <tr><th>Divorces</th><td>${fmtInt(VITAL_2025.divorces)}</td></tr>
      </tbody></table>
      <p class="src">Source: ${esc(SOURCE.health)}</p>
      <p>Migration, not births, drives Solara's growth: net migration added ${fmtInt(VITAL_2025.netMigration)} people in 2025, against a natural increase of ${fmtInt(VITAL_2025.naturalIncrease)}.</p></section>
  </div>`;
}

export function economy(state) {
  const { year } = state;
  const i = yearIndex(year);
  const partnerRows = TRADE_2025.partners.map((p) => `<tr><td>${esc(p.partner)}</td><td>$${fmt(p.exports)}bn</td><td>$${fmt(p.imports)}bn</td></tr>`).join('');
  return `<section class="hero"><h1>Economy of Solara</h1>
  <p class="lede">GDP of $${fmt(SERIES.gdp[i])} billion in ${year} — $${fmtInt(SERIES.gdpPerCapita[i])} per person — with unemployment at ${fmt(SERIES.unemployment[i])}% and inflation at ${fmt(SERIES.inflation[i])}%.</p>
  ${yearScrubber(year)}</section>
  ${kpiStrip(year)}
  <div class="two-col">
    <section class="card"><h2>GDP, 2016–${year} ($ billion)</h2>
      ${barChart({ values: SERIES.gdp.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), highlight: i, unit: ' $bn', decimals: 1 })}
      <p class="src">Source: ${esc(SOURCE.nationalAccounts)} · 2020 dipped as the pandemic closed the resorts; 2021–2022 is the recovery.</p></section>
    <section class="card"><h2>What Solara makes, 2025</h2>
      ${donut({ parts: SECTORS_2025 })}
      <p class="src">Source: ${esc(SOURCE.nationalAccounts)} · Share of gross value added.</p></section>
  </div>
  <div class="two-col">
    <section class="card"><h2>Unemployment, 2016–${year}</h2>
      ${lineChart({ values: SERIES.unemployment.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), unit: '%', decimals: 1, color: '#e4572e' })}
      <p class="src">Source: ${esc(SOURCE.labour)} · The 2020 spike to 7.1% is the pandemic year.</p></section>
    <section class="card"><h2>Trade in goods, 2025</h2>
      <p class="big-stat">Exports <strong>$${fmt(TRADE_2025.exports)}bn</strong> · Imports <strong>$${fmt(TRADE_2025.imports)}bn</strong> · Surplus <strong>$${fmt(TRADE_2025.balance)}bn</strong></p>
      <table class="data-table"><thead><tr><th>Partner</th><th>Exports</th><th>Imports</th></tr></thead><tbody>${partnerRows}</tbody></table>
      <p class="src">Source: ${esc(SOURCE.nationalAccounts)} · Solar panels and citrus lead exports.</p></section>
  </div>`;
}

export function regions(state) {
  const { year, indicator } = state;
  const i = yearIndex(year);
  const selected = REGIONS.find((r) => r.id === state.regionId) || REGIONS[0];
  const buttons = REGIONS.map((r) => `<button data-region="${r.id}" class="${r.id === selected.id ? 'on' : ''}">${esc(r.name)}</button>`).join('');
  const rows = REGIONS.map((r) => `<tr class="${r.id === selected.id ? 'picked' : ''}"><td><a href="#/regions/${r.id}">${esc(r.name)}</a></td><td>${fmt(r.population[i])}m</td><td>$${fmtInt(r.gdpPerCapita)}</td><td>${fmt(r.unemployment)}%</td></tr>`).join('');
  return `<section class="hero"><h1>Regions of Solara</h1>
  <p class="lede">Six regions, one country. Pick a region on the map or below — its people, income and jobs for ${year} appear here.</p>
  ${yearScrubber(year)}</section>
  <div class="two-col">
    <section class="card"><h2>Map, ${year}</h2>
      <div class="indicator-btns" role="group" aria-label="Map indicator">
        <button data-indicator="population" class="${indicator === 'population' ? 'on' : ''}">Population</button>
        <button data-indicator="gdp" class="${indicator === 'gdp' ? 'on' : ''}">GDP per person</button>
        <button data-indicator="unemployment" class="${indicator === 'unemployment' ? 'on' : ''}">Unemployment</button>
      </div>
      ${atlasMap({ regions: REGIONS, yearIndex: i, indicator, selectedId: selected.id })}
      <p class="src">Source: ${esc(SOURCE.regions)} · ${year}</p></section>
    <section class="card"><h2>${esc(selected.name)} <span class="tag">${esc(selected.kind)}</span></h2>
      <p>${esc(selected.note)}</p>
      <div class="region-btns">${buttons}</div>
      <table class="data-table"><tbody>
        <tr><th>Population, ${year}</th><td>${fmt(selected.population[i])} million</td></tr>
        <tr><th>Population, 2016</th><td>${fmt(selected.population[0])} million</td></tr>
        <tr><th>Growth since 2016</th><td>+${fmt(((selected.population[i] / selected.population[0] - 1) * 100))}%</td></tr>
        <tr><th>GDP per person, 2025</th><td>$${fmtInt(selected.gdpPerCapita)}</td></tr>
        <tr><th>Unemployment, 2025</th><td>${fmt(selected.unemployment)}%</td></tr>
        <tr><th>Share of Solara</th><td>${fmt((selected.population[i] / SERIES.population[i]) * 100)}% of the population</td></tr>
      </tbody></table>
      <h3>Population, 2016–${year}</h3>
      ${barChart({ values: selected.population.slice(0, i + 1), labels: YEARS.slice(0, i + 1).map(String), highlight: i, unit: 'm', decimals: 2 })}
      <p class="src">Source: ${esc(SOURCE.regions)}</p></section>
  </div>
  <section class="card"><h2>All regions, ${year}</h2>
    <table class="data-table"><thead><tr><th>Region</th><th>Population</th><th>GDP / person</th><th>Unemployment</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="src">Source: ${esc(SOURCE.regions)} · GDP per person and unemployment are 2025 values.</p></section>`;
}

export function dataPage(state) {
  const { year } = state;
  const i = yearIndex(year);
  const defs = [
    { key: 'population', label: 'Population (millions)', src: SOURCE.population },
    { key: 'gdp', label: 'GDP ($ billion)', src: SOURCE.nationalAccounts },
    { key: 'unemployment', label: 'Unemployment (%)', src: SOURCE.labour },
    { key: 'inflation', label: 'Inflation (% per year)', src: SOURCE.prices },
    { key: 'lifeExpectancy', label: 'Life expectancy (years)', src: SOURCE.health },
    { key: 'medianAge', label: 'Median age (years)', src: SOURCE.population },
  ];
  const decimals = { population: 2, gdp: 1, unemployment: 1, inflation: 1, lifeExpectancy: 1, medianAge: 1 };
  const tables = defs.map((d) => `<details class="data-details" data-indicator-name="${esc(d.label.toLowerCase())}">
    <summary><strong>${esc(d.label)}</strong> — ${year}: <strong>${fmt(SERIES[d.key][i], decimals[d.key])}</strong></summary>
    <table class="data-table"><thead><tr>${YEARS.map((y) => `<th>${y}</th>`).join('')}</tr></thead>
    <tbody><tr>${SERIES[d.key].map((v) => `<td>${fmt(v, decimals[d.key])}</td>`).join('')}</tr></tbody></table>
    <p class="src">Source: ${esc(d.src)}</p></details>`).join('');
  const cal = CALENDAR.map((c) => `<li><span class="rel-date">${esc(c.date)}</span><strong>${esc(c.title)}</strong></li>`).join('');
  return `<section class="hero"><h1>Data &amp; methods</h1>
  <p class="lede">Every number on this site, in full, with its source. Open a table to see the whole 2016–${year} series; type in the filter to find an indicator.</p></section>
  <section class="card"><h2>Find an indicator</h2>
    <input type="search" id="filter" placeholder="Type to filter — try “unemployment” or “population”" aria-label="Filter indicators">
    <p class="hint" id="filter-count">${defs.length} indicators shown.</p>
    <div id="tables">${tables}</div></section>
  <div class="two-col">
    <section class="card"><h2>Release calendar</h2><ul class="releases">${cal}</ul>
      <p>Releases appear here at 09:30 Solara time on the day. <a href="#/">Latest releases →</a></p></section>
    <section class="card"><h2>Sources &amp; methods</h2>
      <ul class="methods">
        <li><strong>Population</strong> — mid-year estimates from the civil register, adjusted by the 2021 census. ${esc(SOURCE.population)}.</li>
        <li><strong>National accounts</strong> — GDP by the production approach, current prices. ${esc(SOURCE.nationalAccounts)}.</li>
        <li><strong>Labour</strong> — quarterly Labour Force Survey, 12,000 households. ${esc(SOURCE.labour)}.</li>
        <li><strong>Prices</strong> — consumer price index, 640 items in 38 towns. ${esc(SOURCE.prices)}.</li>
        <li><strong>Health</strong> — civil registration of births and deaths. ${esc(SOURCE.health)}.</li>
        <li><strong>Regions</strong> — regional accounts and population, six regions. ${esc(SOURCE.regions)}.</li>
      </ul>
      <h3>How to cite</h3>
      <p><em>Solara Statistics Office (2025), Statistical Yearbook 2025, Solara City.</em> Figures are free to reuse with citation; do not present them as another agency's work.</p>
      <h3>Revisions</h3>
      <p>National accounts are revised each March; the 2025 revision is due 25 March 2026. Revised figures replace the earlier release on this page.</p></section>
  </div>`;
}

export function missing() {
  return `<section class="hero"><h1>Not found</h1><p class="lede">There is no page at this address. <a href="#/">Back to the Overview</a>.</p></section>`;
}
