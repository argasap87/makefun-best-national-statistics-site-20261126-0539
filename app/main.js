// The router and the controls. Hash routes only, so every page is a link:
//   #/                Overview — the Living Atlas
//   #/people          People
//   #/economy         Economy
//   #/regions         Regions (and #/regions/<id> for one region)
//   #/data            Data & methods
// The year scrubber, the map indicator buttons and the region buttons all
// re-render the current page from the same state object.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { overview, people, economy, regions, dataPage, missing } from './views.js';

const app = document.getElementById('app');

const state = { year: 2025, indicator: 'population', regionId: 'solara-city' };

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  if (parts[0] === '' || parts[0] === undefined) return { page: 'overview' };
  if (parts[0] === 'people') return { page: 'people' };
  if (parts[0] === 'economy') return { page: 'economy' };
  if (parts[0] === 'regions') return { page: 'regions', regionId: parts[1] };
  if (parts[0] === 'data') return { page: 'data' };
  return { page: 'missing' };
}

function render() {
  window.__shotReady = false;
  const r = route();
  if (r.regionId) state.regionId = r.regionId;
  let html;
  let title;
  if (r.page === 'overview') { html = overview(state); title = 'Solara Statistics — Republic of Solara'; }
  else if (r.page === 'people') { html = people(state); title = 'People — Solara Statistics'; }
  else if (r.page === 'economy') { html = economy(state); title = 'Economy — Solara Statistics'; }
  else if (r.page === 'regions') { html = regions(state); title = 'Regions — Solara Statistics'; }
  else if (r.page === 'data') { html = dataPage(state); title = 'Data & methods — Solara Statistics'; }
  else { html = missing(); title = 'Not found — Solara Statistics'; }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('on', a.getAttribute('data-nav') === r.page || (r.page === 'overview' && a.getAttribute('data-nav') === 'overview'));
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// The year scrubber: moving it repaints the page for the chosen year.
app.addEventListener('input', (event) => {
  const target = event.target;
  if (target.id === 'year') {
    state.year = Number(target.value);
    const out = document.getElementById('year-out');
    if (out) out.textContent = String(state.year);
    render();
  }
  if (target.id === 'filter') {
    const q = target.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('.data-details').forEach((d) => {
      const hit = q === '' || d.getAttribute('data-indicator-name').includes(q);
      d.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
    });
    const count = document.getElementById('filter-count');
    if (count) count.textContent = `${shown} indicator${shown === 1 ? '' : 's'} shown.`;
  }
});

// Map indicator and region buttons.
app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-indicator],[data-region]');
  if (!target) return;
  if (target.hasAttribute('data-indicator')) {
    state.indicator = target.getAttribute('data-indicator');
    render();
  } else if (target.hasAttribute('data-region')) {
    state.regionId = target.getAttribute('data-region');
    render();
  }
});

window.addEventListener('hashchange', render);
render();
