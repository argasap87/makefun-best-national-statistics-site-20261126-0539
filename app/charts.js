// Small SVG charts, drawn by hand from the data — no library, no network.
// Every chart is a pure function of its numbers, so the year scrubber can
// redraw the whole page by calling the same functions with a new year.

const TEAL = '#0e6b66';
const CORAL = '#e4572e';
const SAND = '#f4efe4';
const INK = '#14201f';
const GRID = '#d8d2c2';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Vertical bars with a value label on each bar.
export function barChart({ values, labels, highlight = -1, unit = '', decimals = 1, height = 190 }) {
  const width = 560;
  const padL = 8;
  const padB = 26;
  const padT = 24;
  const max = Math.max(...values) * 1.08;
  const slot = (width - padL * 2) / values.length;
  const bw = Math.min(42, slot * 0.62);
  const bars = values
    .map((v, i) => {
      const h = ((height - padT - padB) * v) / max;
      const x = padL + slot * i + (slot - bw) / 2;
      const y = height - padB - h;
      const color = i === highlight ? CORAL : TEAL;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"><title>${esc(labels[i])}: ${v.toFixed(decimals)}${unit}</title></rect>`
        + `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${v.toFixed(decimals)}</text>`
        + `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5a635f">${esc(labels[i])}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">${bars}</svg>`;
}

// A line with dots and end labels, for one series over the years.
export function lineChart({ values, labels, unit = '', decimals = 1, height = 190, color = TEAL }) {
  const width = 560;
  const padL = 44;
  const padR = 46;
  const padT = 22;
  const padB = 26;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.25;
  const hi = max + span * 0.25;
  const x = (i) => padL + ((width - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((height - padT - padB) * (hi - v)) / (hi - lo);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const grid = [0.25, 0.5, 0.75]
    .map((f) => {
      const gv = lo + (hi - lo) * f;
      return `<line x1="${padL}" y1="${y(gv).toFixed(1)}" x2="${width - padR}" y2="${y(gv).toFixed(1)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 6}" y="${(y(gv) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5a635f">${gv.toFixed(decimals)}</text>`;
    })
    .join('');
  const dots = values
    .map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${color}"><title>${esc(labels[i])}: ${v.toFixed(decimals)}${unit}</title></circle>`)
    .join('');
  const xlabels = values
    .map((_, i) => (i % 2 === 0 ? `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5a635f">${esc(labels[i])}</text>` : ''))
    .join('');
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" class="chart">${grid}<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}${xlabels}<text x="${width - padR + 6}" y="${(y(last) + 4).toFixed(1)}" font-size="12" font-weight="700" fill="${color}">${last.toFixed(decimals)}${unit}</text></svg>`;
}

// A donut: shares that add to 100, with a legend.
export function donut({ parts, size = 200 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const circ = 2 * Math.PI * r;
  const colors = [TEAL, CORAL, '#e9a13b'];
  let offset = 0;
  const arcs = parts
    .map((p, i) => {
      const len = (circ * p.share) / 100;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(p.label)}: ${p.share}%</title></circle>`;
      offset += len;
      return el;
    })
    .join('');
  const legend = parts
    .map((p, i) => `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span><strong>${p.share}%</strong> ${esc(p.label)} — ${esc(p.detail)}</li>`)
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="donut">${arcs}<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">100%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5a635f">of value added</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: horizontal bars for each age group, 2025.
export function pyramid({ groups }) {
  const width = 560;
  const rowH = 44;
  const height = groups.length * rowH + 34;
  const max = Math.max(...groups.map((g) => g.share));
  const rows = groups
    .map((g, i) => {
      const w = ((width - 130) * g.share) / max;
      const y = 8 + i * rowH;
      return `<text x="0" y="${y + 17}" font-size="13" font-weight="600" fill="${INK}">${esc(g.label)}</text>`
        + `<rect x="64" y="${y}" width="${w.toFixed(1)}" height="26" rx="4" fill="${i % 2 ? CORAL : TEAL}"><title>${esc(g.label)}: ${g.share}% of the population</title></rect>`
        + `<text x="${(70 + w).toFixed(1)}" y="${y + 17}" font-size="13" font-weight="700" fill="${INK}">${g.share}%</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Age structure chart" class="chart">${rows}<text x="64" y="${height - 6}" font-size="11" fill="#5a635f">Share of the population, 2025</text></svg>`;
}

// The Living Atlas: a stylised map of Solara's six regions. Each region is
// a polygon coloured by the chosen indicator; clicking one opens it.
export function atlasMap({ regions, yearIndex, indicator, selectedId }) {
  // Stylised island shapes, laid out like the real archipelago: capital in
  // the south-east harbour, islands to the west, high plain in the middle.
  const shapes = {
    'solara-city': 'M 350 150 L 430 130 L 470 190 L 440 250 L 370 240 L 340 195 Z',
    'coral-coast': 'M 300 250 L 370 245 L 395 300 L 360 350 L 290 330 L 275 285 Z',
    'riverlands': 'M 180 180 L 300 165 L 330 230 L 290 285 L 190 270 L 165 220 Z',
    'highplain': 'M 200 90 L 300 70 L 345 130 L 300 165 L 185 175 L 165 130 Z',
    'ember-isles': 'M 60 210 L 120 195 L 150 240 L 120 285 L 60 270 L 45 235 Z',
    'northgate': 'M 210 10 L 300 5 L 330 55 L 290 78 L 205 70 L 185 35 Z',
  };
  const centres = {
    'solara-city': [400, 195], 'coral-coast': [335, 295], 'riverlands': [245, 225],
    'highplain': [255, 125], 'ember-isles': [98, 240], 'northgate': [255, 42],
  };
  const values = regions.map((r) =>
    indicator === 'population' ? r.population[yearIndex] : indicator === 'gdp' ? r.gdpPerCapita : r.unemployment,
  );
  const min = Math.min(...values);
  const max = Math.max(...values);
  const shade = (v) => {
    const t = max === min ? 0.5 : (v - min) / (max - min);
    // Light sand -> mid teal as the value rises (unemployment reverses:
    // darker = worse). Kept light enough that the ink labels stay readable.
    const f = indicator === 'unemployment' ? 1 - t : t;
    const mix = (a, b) => Math.round(a + (b - a) * f);
    return `rgb(${mix(244, 52)}, ${mix(239, 143)}, ${mix(228, 133)})`;
  };
  const polys = regions
    .map((r) => {
      const v = indicator === 'population' ? r.population[yearIndex] : indicator === 'gdp' ? r.gdpPerCapita : r.unemployment;
      const [cx, cy] = centres[r.id];
      const sel = r.id === selectedId;
      const label = indicator === 'population' ? `${v.toFixed(2)}m people`
        : indicator === 'gdp' ? `$${v.toLocaleString('en-US')} per person`
        : `${v.toFixed(1)}% unemployed`;
      return `<a href="#/regions/${r.id}"><path d="${shapes[r.id]}" fill="${shade(v)}" stroke="${sel ? CORAL : '#ffffff'}" stroke-width="${sel ? 4 : 2}" class="atlas-region"><title>${esc(r.name)}: ${label}</title></path>`
        + `<text x="${cx}" y="${cy}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}" pointer-events="none">${esc(r.name)}</text>`
        + `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" fill="#3d4a48" pointer-events="none">${esc(label)}</text></a>`;
    })
    .join('');
  return `<svg viewBox="0 0 520 370" role="img" aria-label="Map of Solara's six regions" class="atlas">${polys}<text x="10" y="360" font-size="11" fill="#5a635f">Stylised map — shapes are illustrative, figures are the release values.</text></svg>`;
}
