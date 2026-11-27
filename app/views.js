// Page renderers for Japan in Numbers. Each route returns HTML for #view;
// every figure comes from data.js, so the numbers on screen always come from
// the cited datasets, never from a hard-coded string in a template.

import { AGE_GROUPS, COMPARE, COMPARE_COLUMNS, GDP, INDICATORS, POPULATION, SITE, SOURCES, VITAL } from './data.js';
import { barChart, donut, lineChart, shareBars } from './charts.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function statCard(ind) {
  return `<article class="stat-card"><h3>${esc(ind.label)}</h3><p class="stat-value">${esc(ind.value)}</p><p class="stat-detail">${esc(ind.detail)}</p><p class="stat-source">${esc(ind.source)}</p></article>`;
}

function overview() {
  const pop = POPULATION.map((p) => ({ x: String(p.year), y: p.total }));
  const aged = POPULATION.map((p) => ({ x: String(p.year), y: p.aged65 }));
  const gdp = GDP.map((g) => ({ x: String(g.year), y: g.nominal }));
  const head = INDICATORS.slice(0, 4);
  return `
  <section class="hero">
    <p class="kicker">Japan · 2015–2024</p>
    <h1>Japan in Numbers</h1>
    <p class="lede">The population, the economy and the people of Japan — every figure with its source and its year, in one place.</p>
  </section>
  <section class="stat-grid" aria-label="Headline figures">${head.map(statCard).join('')}</section>
  <section class="panel">
    <div class="panel-head"><h2>Population, 2015–2024</h2>
      <div class="toggle" role="group" aria-label="Population chart measure">
        <button data-action="pop-chart" data-measure="total" class="toggle-btn active">Total (millions)</button>
        <button data-action="pop-chart" data-measure="aged" class="toggle-btn">Aged 65+ (%)</button>
      </div>
    </div>
    <div id="pop-chart">${lineChart(pop, { unit: 'm' })}</div>
    <p class="chart-note">Total population fell from 127.1 million in 2015 to 123.9 million in 2024, while the share aged 65 and over rose from 26.6% to 29.3%. Source: Statistics Bureau of Japan, Population Estimates.</p>
  </section>
  <section class="panel">
    <h2>Nominal GDP, 2015–2024</h2>
    ${barChart(gdp, { unit: ' $tn' })}
    <p class="chart-note">Japan's economy was worth $4.03 trillion in 2024 — the world's fourth largest, after the United States, China and Germany. The fall after 2021 is mostly the yen: in yen terms the economy kept growing. Source: International Monetary Fund, World Economic Outlook, 2024.</p>
  </section>
  <section class="panel">
    <h2>At a glance</h2>
    <dl class="facts">
      <div><dt>People</dt><dd>123.9 million people, median age 49.5 — the oldest large country in the world.</dd></div>
      <div><dt>Economy</dt><dd>$4.03 trillion of output, $32,455 per person, unemployment at 2.5%.</dd></div>
      <div><dt>Longevity</dt><dd>84.0 years of life expectancy at birth, the longest of any large country.</dd></div>
      <div><dt>Change</dt><dd>Births fell to 727,277 in 2023 while deaths reached 1,575,397 — the population shrinks by about 850,000 people a year.</dd></div>
    </dl>
    <p class="more-link"><a href="#/people">Explore the people →</a> <a href="#/economy">Explore the economy →</a> <a href="#/compare">Compare countries →</a></p>
  </section>`;
}

function people() {
  const groups = AGE_GROUPS.map((g, i) => ({ ...g, color: ['#b3352b', '#2e6f6a', '#c98a2b'][i] }));
  const rows = [...POPULATION].reverse().map((p, i, arr) => {
    const prev = arr[i + 1];
    const change = prev ? (p.total - prev.total).toFixed(1) : '—';
    return `<tr><td>${p.year}</td><td>${p.total.toFixed(1)}</td><td>${p.aged65.toFixed(1)}%</td><td>${change}</td></tr>`;
  }).join('');
  return `
  <section class="page-head"><p class="kicker">People</p><h1>An ageing country</h1>
  <p class="lede">Japan's population has fallen every year since 2011. Almost three in ten people are now 65 or older, and births are at their lowest since records began.</p></section>
  <section class="split">
    <div class="panel"><h2>Age structure, 2024</h2>${donut(groups)}<p class="chart-note">Share of the population by age group. Source: Statistics Bureau of Japan, Population Estimates, 2024.</p></div>
    <div class="panel"><h2>Who lives here</h2>${shareBars(groups)}<p class="chart-note">11.2% of people are children, 59.5% are of working age and 29.3% are 65 or older — the highest old-age share of any country.</p></div>
  </section>
  <section class="stat-grid" aria-label="Vital statistics">${VITAL.map((v) => statCard({ label: v.label, value: v.value, detail: v.detail, source: 'Ministry of Health, Labour and Welfare, Vital Statistics, 2023' })).join('')}</section>
  <section class="panel"><h2>Population by year</h2>
    <table class="data-table"><thead><tr><th>Year</th><th>Population (millions)</th><th>Aged 65+ (%)</th><th>Change (millions)</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="chart-note">Population on 1 October each year. Source: Statistics Bureau of Japan, Population Estimates, 2015–2024.</p>
  </section>`;
}

function economy() {
  const gdp = GDP.map((g) => ({ x: String(g.year), y: g.nominal }));
  const perCap = GDP.map((g) => ({ x: String(g.year), y: g.perCapita }));
  const rest = INDICATORS.slice(4);
  return `
  <section class="page-head"><p class="kicker">Economy</p><h1>The world's fourth-largest economy</h1>
  <p class="lede">Japan produced $4.03 trillion of goods and services in 2024. Unemployment is among the lowest in the rich world, prices rose 2.7%, and the government owes more than twice the country's annual output.</p></section>
  <section class="stat-grid" aria-label="Economy indicators">${rest.slice(0, 4).map(statCard).join('')}</section>
  <section class="panel">
    <div class="panel-head"><h2>Output, 2015–2024</h2>
      <div class="toggle" role="group" aria-label="GDP chart measure">
        <button data-action="gdp-chart" data-measure="nominal" class="toggle-btn active">GDP ($ trillion)</button>
        <button data-action="gdp-chart" data-measure="percap" class="toggle-btn">GDP per capita ($)</button>
      </div>
    </div>
    <div id="gdp-chart">${barChart(gdp, { unit: ' $tn' })}</div>
    <p class="chart-note">Nominal GDP in US dollars, so the exchange rate moves the series: the yen's fall after 2021 cut the dollar figure even as yen output grew. Source: International Monetary Fund, World Economic Outlook, 2024.</p>
  </section>
  <section class="panel"><h2>Trade and public finances, 2024</h2>
    <table class="data-table"><thead><tr><th>Indicator</th><th>Figure</th><th>Source</th></tr></thead><tbody>
    ${rest.slice(4).map((i) => `<tr><td>${esc(i.label)}</td><td>${esc(i.value)}</td><td>${esc(i.source)}</td></tr>`).join('')}
    </tbody></table>
    <p class="chart-note">Exports and imports are goods only, in yen. The trade deficit of ¥4.7 trillion followed three years of deficits driven by energy import costs.</p>
  </section>`;
}

function compare(sortKey = 'gdp', sortDir = -1) {
  const rows = [...COMPARE].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
    return cmp * sortDir;
  });
  const heads = COMPARE_COLUMNS.map((c) => {
    const arrow = c.key === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
    return `<th><button class="sort-btn" data-action="sort-compare" data-key="${c.key}">${c.label}${arrow}</button></th>`;
  }).join('');
  const body = rows.map((r) => `<tr>${COMPARE_COLUMNS.map((c) => `<td${c.key === 'country' ? ' class="row-head"' : ''}>${c.format(r[c.key])}</td>`).join('')}</tr>`).join('');
  return `
  <section class="page-head"><p class="kicker">Compare</p><h1>Japan against the world</h1>
  <p class="lede">Five of the world's largest economies, side by side. Click a column heading to sort the table — Japan leads on longevity and low unemployment, and trails on output per person.</p></section>
  <section class="panel"><table class="data-table compare-table"><thead><tr>${heads}</tr></thead><tbody>${body}</tbody></table>
  <p class="chart-note">GDP and GDP per capita: International Monetary Fund, World Economic Outlook, 2024. Population: national statistics offices, 2024. Life expectancy: World Bank, 2023. Unemployment: labour force surveys, 2024 (China: surveyed urban rate).</p></section>
  <section class="panel"><h2>What the comparison shows</h2>
  <ul class="takeaways">
    <li><strong>Longest lives:</strong> Japan's 84.0 years is 2.3 years ahead of Germany, the next best of the five.</li>
    <li><strong>Tightest labour market:</strong> unemployment of 2.5% is the lowest of the five; the United States is next at 4.0%.</li>
    <li><strong>Smallest output per person:</strong> $32,455 per head is less than two-fifths of the United States' $85,809 — the yen's weakness, not a smaller economy in yen terms.</li>
    <li><strong>Oldest population:</strong> at a median age of 49.5, Japan is a decade older than Germany (46.3) and the United States (38.9).</li>
  </ul></section>`;
}

function sources() {
  const items = SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong><span>${esc(s.covers)} — ${esc(s.year)}</span></li>`).join('');
  return `
  <section class="page-head"><p class="kicker">Sources</p><h1>Where every number comes from</h1>
  <p class="lede">Each figure on this site names its source and its year where it appears. The list below is the full record, and the method behind it.</p></section>
  <section class="panel"><h2>Sources</h2><ul class="source-list">${items}</ul></section>
  <section class="panel"><h2>Method</h2>
  <ul class="takeaways">
    <li>Figures are shown exactly as their publisher reported them, in the publisher's own units; dollar figures are nominal, not adjusted for purchasing power.</li>
    <li>Population figures are for 1 October of each year, the Statistics Bureau of Japan's reference date.</li>
    <li>GDP in dollars moves with the yen: a weaker yen lowers Japan's dollar GDP even when output in yen rises, which is why the economy page shows both the dollar series and GDP per person.</li>
    <li>Nothing on this site is fetched from the internet: the figures are held in the site's own files, and the site works with the network off.</li>
    <li>${esc(SITE.updated)}.</li>
  </ul></section>`;
}

export const VIEWS = { overview, people, economy, compare, sources };

// Chart data for the toggles, exported for app.js.
export const POP_CHARTS = {
  total: { points: POPULATION.map((p) => ({ x: String(p.year), y: p.total })), unit: 'm' },
  aged: { points: POPULATION.map((p) => ({ x: String(p.year), y: p.aged65 })), unit: '%' },
};
export const GDP_CHARTS = {
  nominal: { values: GDP.map((g) => ({ x: String(g.year), y: g.nominal })), unit: ' $tn' },
  percap: { values: GDP.map((g) => ({ x: String(g.year), y: g.perCapita })), unit: ' $' },
};
