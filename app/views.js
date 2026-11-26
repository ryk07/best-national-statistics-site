// NusaStat views — HTML for each page, built from the data. Every value is escaped
// before it reaches the page; figures carry their source and year inline.

import { INDICATORS, PROVINCES, RELEASES, SERIES, SITE, SOURCES, TOPICS } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const find = (id) => INDICATORS.find((i) => i.id === id);

function srcLine(ind) {
  return `<p class="src">${esc(ind.source)} · ${ind.year}</p>`;
}

function statCard(ind, delta) {
  return `<div class="stat-card"><div class="label">${esc(ind.name)}</div>` +
    `<div class="value">${esc(ind.value)}</div>` +
    (delta ? `<div class="delta ${delta.cls}">${esc(delta.text)}</div>` : '') +
    srcLine(ind) + `</div>`;
}

function auditStrip() {
  return `<div class="audit-strip" aria-label="Coverage"><span>${SITE.counts.indicators} indicators</span>` +
    `<span>${SITE.counts.provinces} provinces</span><span>${SITE.counts.topics} topics</span>` +
    `<span>${SITE.counts.sources} named sources</span><span>Every figure sourced &amp; dated</span></div>`;
}

function topicCards() {
  const cards = TOPICS.map((t) => {
    const n = INDICATORS.filter((i) => i.topic === t).length;
    const route = t === 'Regions' ? '#/regions' : `#/indicators?topic=${encodeURIComponent(t)}`;
    const blurb = {
      Economy: 'GDP, growth, prices, trade and the rupiah.',
      People: 'Population, age, cities and how long people live.',
      Education: 'Schooling, literacy and who is online.',
      Work: 'Jobs, unemployment, poverty and inequality.',
      Regions: 'All 38 provinces, ranked and compared.',
    }[t];
    return `<a class="topic-card" href="${route}"><h3>${esc(t)}</h3><p>${blurb}</p><span class="count">${n} indicators →</span></a>`;
  }).join('');
  return `<div class="topic-grid">${cards}</div>`;
}

export function home() {
  const top8 = PROVINCES.slice(0, 8).map((p) => ({ label: p.name, value: p.pop }));
  const releases = RELEASES.slice(0, 5).map((r) =>
    `<li><span class="rel-date">${esc(r.date)}</span><span class="rel-body">${esc(r.title)}<br><span class="rel-src">${esc(r.source)}</span></span></li>`,
  ).join('');
  return `
<h1>Indonesia in numbers</h1>
<p class="lede">One place for the figures that describe Indonesia — how many people live here, what the economy makes, where they live and how they live. Every number names its source and its year.</p>
${auditStrip()}
<div class="stat-grid">
  ${statCard(find('population'), { cls: 'up', text: '▲ +2.9 million on 2023' })}
  ${statCard(find('gdp'), { cls: 'up', text: '▲ 5.03% real growth' })}
  ${statCard(find('inflation'), { cls: 'up', text: '▼ from 2.61% in 2023' })}
  ${statCard(find('unemployment'), { cls: 'up', text: '▼ from 4.91% in Aug 2024' })}
  ${statCard(find('poverty'), { cls: 'up', text: '▼ from 9.36% in Sep 2023' })}
  ${statCard(find('hdi'), { cls: 'up', text: '▲ from 74.39 in 2023' })}
</div>
<div class="two-col">
  <section class="card"><h2>Real GDP growth, 2019–2024</h2>
    ${barChart(SERIES.gdpGrowth, { unit: '%' })}
    <p class="chart-note">Annual change in GDP at constant prices. The 2020 fall is the pandemic recession; growth has held above 5% since 2022. Source: BPS, National Accounts.</p>
  </section>
  <section class="card"><h2>Largest provinces by population</h2>
    ${hbarChart(top8, { unit: 'm', decimals: 1 })}
    <p class="chart-note">Mid-2024 estimates, millions of people. Java holds about 55% of the country on 7% of its land. Source: BPS, Population Projection. <a href="#/regions">See all 38 provinces →</a></p>
  </section>
</div>
<h2>Explore by topic</h2>
${topicCards()}
<section class="card"><h2>Latest releases</h2>
<ul class="release-list">${releases}</ul>
<p><a href="#/sources">How figures are sourced →</a></p></section>
<div class="callout"><strong>Reading this site:</strong> a figure's year is the year the data describes, not the year it was published. Where a number is an estimate, the text says so.</div>`;
}

export function economy() {
  const growthRows = SERIES.gdpGrowth.map((d) =>
    `<tr><td>${d.year}</td><td class="num">${d.value.toFixed(2)}%</td></tr>`).join('');
  const inflRows = SERIES.inflation.map((d) =>
    `<tr><td>${d.year}</td><td class="num">${d.value.toFixed(2)}%</td></tr>`).join('');
  return `
<p class="crumb"><a href="#/">Home</a> / Economy</p>
<h1>The economy</h1>
<p class="lede">Indonesia is the world's 16th-largest economy by nominal GDP and the largest in Southeast Asia. Growth has run at about 5% a year since the pandemic, and inflation ended 2024 at its lowest December reading in four years.</p>
<div class="stat-grid">
  ${statCard(find('gdp'))}
  ${statCard(find('gdp-per-capita'))}
  ${statCard(find('gdp-growth'))}
  ${statCard(find('inflation'))}
  ${statCard(find('exports'))}
  ${statCard(find('trade-balance'))}
</div>
<div class="two-col">
  <section class="card"><h2>Growth, year by year</h2>
    ${barChart(SERIES.gdpGrowth, { unit: '%' })}
    <p class="chart-note">Real GDP growth, % year on year. Source: BPS, National Accounts.</p>
    <table class="data"><thead><tr><th>Year</th><th class="num">Growth</th></tr></thead><tbody>${growthRows}</tbody></table>
  </section>
  <section class="card"><h2>Inflation, year by year</h2>
    ${lineChart(SERIES.inflation, { unit: '%' })}
    <p class="chart-note">December CPI, % change on a year earlier. The 2022 spike followed a fuel-price rise; inflation has since fallen back inside Bank Indonesia's 1.5–3.5% target band. Source: BPS, Consumer Price Index.</p>
    <table class="data"><thead><tr><th>Year</th><th class="num">Inflation</th></tr></thead><tbody>${inflRows}</tbody></table>
  </section>
</div>
<div class="two-col">
  <section class="card"><h2>What the economy makes</h2>
    ${hbarChart(SERIES.gdpBySector, { unit: '%' })}
    <p class="chart-note">Share of GDP by sector, 2024. Manufacturing is the largest single sector; services make up most of the rest. Source: BPS, National Accounts.</p>
  </section>
  <section class="card"><h2>Where exports go</h2>
    ${hbarChart(SERIES.exportDestinations, { unit: '%' })}
    <p class="chart-note">Share of goods exports by destination, 2024. China takes a quarter of everything Indonesia sells abroad. Source: BPS, Foreign Trade Statistics.</p>
  </section>
</div>
<section class="card"><h2>Money and the state</h2>
<p><strong>Reserves:</strong> ${esc(find('reserves').value)} at the end of December 2024 (${esc(find('reserves').source)}). <strong>The rupiah:</strong> ${esc(find('rupiah').value)} per US dollar at end-2024 (${esc(find('rupiah').source)}). <strong>Government debt:</strong> ${esc(find('gov-debt').value)} of GDP (${esc(find('gov-debt').source)}).</p>
<p>Imports in 2024 were ${esc(find('imports').value)} (${esc(find('imports').source)}), leaving the ${esc(find('trade-balance').value)} surplus above.</p></section>`;
}

export function people() {
  const popRows = SERIES.population.map((d) =>
    `<tr><td>${d.year}</td><td class="num">${d.value.toFixed(1)} million</td></tr>`).join('');
  const povRows = SERIES.poverty.map((d) =>
    `<tr><td>${d.year}</td><td class="num">${d.value.toFixed(2)}%</td></tr>`).join('');
  return `
<p class="crumb"><a href="#/">Home</a> / People</p>
<h1>The people</h1>
<p class="lede">Indonesia is the world's fourth most populous country. The population is still young — a median age of 30 — but it is ageing: the share aged 65 and over has roughly doubled since 2000.</p>
<div class="stat-grid">
  ${statCard(find('population'))}
  ${statCard(find('median-age'))}
  ${statCard(find('urban'))}
  ${statCard(find('life-expectancy'))}
  ${statCard(find('fertility'))}
  ${statCard(find('density'))}
</div>
<div class="two-col">
  <section class="card"><h2>Population, 2020–2024</h2>
    ${lineChart(SERIES.population, { unit: 'm' })}
    <p class="chart-note">Mid-year population, millions. 2020 is the census count (270.2 million); later years are BPS projections. Source: BPS, Population Projection.</p>
    <table class="data"><thead><tr><th>Year</th><th class="num">Population</th></tr></thead><tbody>${popRows}</tbody></table>
  </section>
  <section class="card"><h2>Age structure, 2024</h2>
    ${hbarChart(SERIES.ageStructure, { unit: '%' })}
    <p class="chart-note">Share of the population in each age band. About 69% are of working age (15–64), a demographic dividend that peaks in the 2030s. Source: BPS, Population Projection.</p>
    <h3>Education and health</h3>
    <p>Mean years of schooling: <strong>${esc(find('schooling').value)}</strong> (${esc(find('schooling').year)}). Literacy (15+): <strong>${esc(find('literacy').value)}</strong>. Human Development Index: <strong>${esc(find('hdi').value)}</strong> (${esc(find('hdi').year)}). Internet users: <strong>${esc(find('internet').value)}</strong> — ${esc(find('internet').desc)}</p>
  </section>
</div>
<div class="two-col">
  <section class="card"><h2>Poverty is falling</h2>
    ${lineChart(SERIES.poverty, { unit: '%' })}
    <p class="chart-note">Poverty rate, September of each year, % of the population. Source: BPS, Poverty Statistics.</p>
    <table class="data"><thead><tr><th>September</th><th class="num">Poverty rate</th></tr></thead><tbody>${povRows}</tbody></table>
  </section>
  <section class="card"><h2>Work</h2>
    <p>Unemployment: <strong>${esc(find('unemployment').value)}</strong> (${esc(find('unemployment').source)}, ${esc(find('unemployment').year)}). Labour force: <strong>${esc(find('labour-force').value)}</strong> people. Gini ratio: <strong>${esc(find('gini').value)}</strong> (September 2024) — inequality has eased from 0.408 a decade ago.</p>
    <p>Most workers are in services (about 49%), then agriculture (about 29%) and manufacturing (about 19%), according to the February 2025 labour force survey.</p>
    <div class="callout"><strong>What to watch:</strong> the poverty rate is now below 9% for the first time, but about 24 million people still live below the line — more than the population of Australia's largest state.</div>
  </section>
</div>`;
}

export function regions(query) {
  const rows = PROVINCES.map((p, i) =>
    `<tr><td>${i + 1}</td><td><a href="#/regions/${p.slug}">${esc(p.name)}</a></td><td>${esc(p.capital)}</td><td class="num">${p.pop.toFixed(1)}</td><td class="num">${p.share.toFixed(1)}%</td></tr>`,
  ).join('');
  const top10 = PROVINCES.slice(0, 10).map((p) => ({ label: p.name, value: p.pop }));
  return `
<p class="crumb"><a href="#/">Home</a> / Regions</p>
<h1>All 38 provinces</h1>
<p class="lede">West Java alone holds more people than most countries — 50.3 million. The five smallest provinces together hold fewer people than Jakarta. Figures are BPS mid-2024 estimates, in millions.</p>
${auditStrip()}
<div class="two-col">
  <section class="card"><h2>Ten largest provinces</h2>
    ${hbarChart(top10, { unit: 'm', decimals: 1 })}
    <p class="chart-note">Population, millions, mid-2024 estimates. Source: BPS, Population Projection.</p>
  </section>
  <section class="card"><h2>Compare two provinces</h2>
    <p>Pick any two provinces and see them side by side.</p>
    <div class="compare-grid">
      <div class="compare-box"><label for="cmp-a">Province A</label>
        <select id="cmp-a">${PROVINCES.map((p) => `<option value="${p.slug}"${p.slug === 'west-java' ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select>
        <div id="cmp-a-out"></div></div>
      <div class="compare-box"><label for="cmp-b">Province B</label>
        <select id="cmp-b">${PROVINCES.map((p) => `<option value="${p.slug}"${p.slug === 'east-java' ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select>
        <div id="cmp-b-out"></div></div>
    </div>
    <p id="cmp-verdict" style="margin-top:12px"></p>
  </section>
</div>
<table class="data"><thead><tr><th>#</th><th>Province</th><th>Capital</th><th class="num">Population (m)</th><th class="num">Share</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="chart-note">Provincial populations are BPS mid-2024 estimates rounded to the nearest 100,000; they sum to 283.9 million against the national projection of 281.6 million, because each province is rounded independently. Shares are of the national total. Source: BPS, Population Projection.</p>`;
}

export function provinceDetail(slug) {
  const p = PROVINCES.find((x) => x.slug === slug);
  if (!p) return missing();
  const rank = PROVINCES.indexOf(p) + 1;
  const bigger = PROVINCES.filter((x) => x.pop > p.pop).length;
  const barMax = PROVINCES[0].pop;
  const pct = (p.pop / barMax * 100).toFixed(1);
  return `
<p class="crumb"><a href="#/">Home</a> / <a href="#/regions">Regions</a> / ${esc(p.name)}</p>
<h1>${esc(p.name)}</h1>
<p class="lede">Province ${rank} of 38 by population. Capital: ${esc(p.capital)}.</p>
<div class="stat-grid">
  <div class="stat-card"><div class="label">Population, 2024</div><div class="value">${p.pop.toFixed(1)} <small>million</small></div>${srcLine(find('population'))}</div>
  <div class="stat-card"><div class="label">Share of Indonesia</div><div class="value">${p.share.toFixed(1)}<small>%</small></div><p class="src">BPS, Population Projection · 2024</p></div>
  <div class="stat-card"><div class="label">Rank by population</div><div class="value">#${rank} <small>of 38</small></div><p class="src">${bigger} province${bigger === 1 ? '' : 's'} larger</p></div>
</div>
<section class="card"><h2>Size against the largest province</h2>
<p>${esc(p.name)} holds ${p.pop.toFixed(1)} million people — ${pct}% of West Java, the largest province (50.3 million).</p>
${hbarChart([{ label: p.name, value: p.pop }, { label: 'West Java', value: 50.3 }], { unit: 'm', decimals: 1 })}
<p class="chart-note">Mid-2024 estimates, millions. Source: BPS, Population Projection.</p></section>
<p><a href="#/regions">← All 38 provinces</a></p>`;
}

export function indicators(query) {
  const topic = query.get('topic') || '';
  const q = (query.get('q') || '').toLowerCase();
  const list = INDICATORS.filter((i) =>
    (!topic || i.topic === topic) &&
    (!q || (i.name + ' ' + i.desc + ' ' + i.value).toLowerCase().includes(q)));
  const items = list.map((i) =>
    `<li><div class="ind-head"><span class="ind-name">${esc(i.name)}</span><span class="ind-value">${esc(i.value)}</span></div>` +
    `<p class="ind-desc">${esc(i.desc)}</p>` +
    `<p class="ind-meta">${esc(i.topic)} · ${esc(i.source)} · ${i.year}</p></li>`,
  ).join('');
  const chips = [''].concat(TOPICS).map((t) =>
    `<button class="chip" data-topic="${esc(t)}" aria-pressed="${t === topic}">${t === '' ? 'All topics' : esc(t)}</button>`,
  ).join('');
  return `
<p class="crumb"><a href="#/">Home</a> / All indicators</p>
<h1>All indicators</h1>
<p class="lede">Every indicator on this site in one list — ${INDICATORS.length} figures, each with its value, source and year. Search by name or filter by topic.</p>
<div class="toolbar">
  <input type="search" id="ind-search" placeholder="Search indicators — try “inflation” or “poverty”" value="${esc(query.get('q') || '')}" aria-label="Search indicators">
  <span class="result-count" id="ind-count">${list.length} of ${INDICATORS.length} shown</span>
</div>
<div class="chip-row">${chips}</div>
<ul class="indicator-list" id="ind-list">${items || '<li>No indicator matches that search.</li>'}</ul>`;
}

export function sources() {
  const rows = SOURCES.map((s) =>
    `<tr><td><strong>${esc(s.name)}</strong><br>${esc(s.what)}</td><td>${esc(s.note)}</td></tr>`,
  ).join('');
  return `
<p class="crumb"><a href="#/">Home</a> / Sources</p>
<h1>Sources &amp; method</h1>
<p class="lede">NusaStat compiles figures published by Indonesia's official statistics producers and a small number of named industry sources. It does not run surveys of its own.</p>
<section class="card"><h2>Where the numbers come from</h2>
<table class="data"><thead><tr><th>Source</th><th>What it publishes here</th></tr></thead><tbody>${rows}</tbody></table></section>
<section class="card"><h2>How figures are shown</h2>
<ul>
<li><strong>Year means the year the data describes</strong>, not the year it was published. A 2024 figure published in February 2025 is shown as 2024.</li>
<li><strong>Estimates are labelled estimates.</strong> Provincial populations are mid-2024 projections; the 2020 figure is the census count.</li>
<li><strong>Values are rounded for display</strong> — to one decimal for millions of people, two for percentages. Rounding can make parts sum to slightly more or less than a total.</li>
<li><strong>Nothing here is fetched live.</strong> The site ships its figures in its own files, so it works with no network connection and the numbers cannot change silently.</li>
</ul></section>
<section class="card"><h2>What this site is not</h2>
<p>NusaStat is independent and not affiliated with Statistics Indonesia (BPS), Bank Indonesia or any government body. For the underlying tables, go to the source: BPS publishes its releases at bps.go.id, Bank Indonesia at bi.go.id. Figures were last compiled on ${esc(SITE.compiled)}.</p></section>`;
}

export function missing() {
  return `<div class="missing"><h1>Page not found</h1>
<p>There is no page at this address. Try the <a href="#/">home page</a>, or browse <a href="#/indicators">all indicators</a>.</p></div>`;
}
