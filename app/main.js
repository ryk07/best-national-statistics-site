// NusaStat router — hash routes, one page per route, and the two interactive
// controls (province compare, indicator search). No network: everything renders
// from data.js in this same folder.
//
//   #/                     home
//   #/economy              economy
//   #/people               people
//   #/regions              all provinces + compare
//   #/regions/<slug>       one province
//   #/indicators           searchable indicator list (?topic=, ?q=)
//   #/sources              sources & method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { INDICATORS, PROVINCES } from './data.js';
import { economy, home, indicators, missing, people, provinceDetail, regions, sources } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  return { path: pathPart, query: new URLSearchParams(queryPart || '') };
}

function setActiveNav(section) {
  for (const a of navLinks) a.classList.toggle('active', a.dataset.nav === section);
}

function provinceCard(p) {
  if (!p) return '<p>No province selected.</p>';
  return `<p><strong>${esc(p.name)}</strong> — capital ${esc(p.capital)}</p>` +
    `<p>Population: <strong>${p.pop.toFixed(1)} million</strong> (${p.share.toFixed(1)}% of Indonesia)</p>` +
    `<p>Rank: <strong>#${PROVINCES.indexOf(p) + 1}</strong> of 38 by population</p>` +
    `<p><a href="#/regions/${p.slug}">Open ${esc(p.name)} →</a></p>`;
}

function wireCompare() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  const outA = document.getElementById('cmp-a-out');
  const outB = document.getElementById('cmp-b-out');
  const verdict = document.getElementById('cmp-verdict');
  if (!a || !b) return;
  const update = () => {
    const pa = PROVINCES.find((p) => p.slug === a.value);
    const pb = PROVINCES.find((p) => p.slug === b.value);
    outA.innerHTML = provinceCard(pa);
    outB.innerHTML = provinceCard(pb);
    if (pa && pb && verdict) {
      if (pa.slug === pb.slug) {
        verdict.innerHTML = 'Pick two different provinces to compare them.';
      } else {
        const big = pa.pop >= pb.pop ? pa : pb;
        const small = pa.pop >= pb.pop ? pb : pa;
        const ratio = (big.pop / small.pop).toFixed(1);
        verdict.innerHTML = `<span class="vs-badge">Compared</span> <strong>${esc(big.name)}</strong> has ${ratio}× the population of <strong>${esc(small.name)}</strong> (${big.pop.toFixed(1)}m vs ${small.pop.toFixed(1)}m).`;
      }
    }
  };
  a.addEventListener('change', update);
  b.addEventListener('change', update);
  update();
}

function wireIndicators(query) {
  const input = document.getElementById('ind-search');
  const list = document.getElementById('ind-list');
  const count = document.getElementById('ind-count');
  if (!input || !list) return;
  const chips = [...document.querySelectorAll('.chip')];
  let topic = query.get('topic') || '';
  const renderList = () => {
    const q = input.value.trim().toLowerCase();
    const shown = INDICATORS.filter((i) =>
      (!topic || i.topic === topic) &&
      (!q || (i.name + ' ' + i.desc + ' ' + i.value).toLowerCase().includes(q)));
    list.innerHTML = shown.map((i) =>
      `<li><div class="ind-head"><span class="ind-name">${esc(i.name)}</span><span class="ind-value">${esc(i.value)}</span></div>` +
      `<p class="ind-desc">${esc(i.desc)}</p>` +
      `<p class="ind-meta">${esc(i.topic)} · ${esc(i.source)} · ${i.year}</p></li>`,
    ).join('') || '<li>No indicator matches that search.</li>';
    if (count) count.textContent = `${shown.length} of ${INDICATORS.length} shown`;
  };
  input.addEventListener('input', renderList);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      topic = chip.dataset.topic || '';
      for (const c of chips) c.setAttribute('aria-pressed', String(c === chip));
      renderList();
    });
  }
}

function render() {
  window.__shotReady = false;
  const { path, query } = parseHash();
  const parts = path.split('/').filter(Boolean);
  let html;
  let section = 'home';
  if (parts.length === 0) {
    html = home();
  } else if (parts[0] === 'economy') {
    html = economy(); section = 'economy';
  } else if (parts[0] === 'people') {
    html = people(); section = 'people';
  } else if (parts[0] === 'regions' && parts[1]) {
    html = provinceDetail(parts[1]); section = 'regions';
  } else if (parts[0] === 'regions') {
    html = regions(query); section = 'regions';
  } else if (parts[0] === 'indicators') {
    html = indicators(query); section = 'indicators';
  } else if (parts[0] === 'sources') {
    html = sources(); section = 'sources';
  } else {
    html = missing();
  }
  app.innerHTML = html;
  setActiveNav(section);
  document.title = section === 'home'
    ? 'NusaStat — Indonesia in Numbers'
    : `${section[0].toUpperCase()}${section.slice(1)} | NusaStat — Indonesia in Numbers`;
  if (parts[0] === 'regions' && !parts[1]) wireCompare();
  if (parts[0] === 'indicators') wireIndicators(query);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
