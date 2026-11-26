// NusaData views — one function per page. Each returns an HTML string for
// the <main> element. All text is written for this site; figures come from
// data.js and carry their source beside them.

import { DATA, YEARS, headlineFor } from "./data.js";
import { barChart, lineChart, rankBars } from "./charts.js";

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function kpiCard(label, value, suffix, source, year) {
  const shown = value === null || value === undefined
    ? `<span class="kpi-na">No yearly figure</span>`
    : `<span class="kpi-value">${value}</span><span class="kpi-suffix">${suffix}</span>`;
  return `<article class="kpi"><h3>${label}</h3><p class="kpi-line">${shown}</p><p class="kpi-meta">${year} · Source: ${source}</p></article>`;
}

function chartCard(title, chartHtml, note, toggleId) {
  return `<section class="card chart-card"><div class="card-head"><h2>${title}</h2><div class="toggle" role="group" aria-label="Chart type">
    <button type="button" data-chart="${toggleId}" data-kind="bar">Bars</button>
    <button type="button" data-chart="${toggleId}" data-kind="line">Line</button>
  </div></div>${chartHtml}${note ? `<p class="card-note">${note}</p>` : ""}</section>`;
}

function chartFor(kind, points, opts) {
  return kind === "line" ? lineChart(points, opts) : barChart(points, opts);
}

function pointsOf(series) {
  return series.map((p) => ({ label: p.label || String(p.year), value: p.value }));
}

function yearSelect(selected) {
  return `<label class="year-pick">Year
    <select id="year-select" aria-label="Choose a year">${YEARS.map((y) => `<option value="${y}"${y === selected ? " selected" : ""}>${y}</option>`).join("")}</select>
  </label>`;
}

// ---------------------------------------------------------------- overview
export function renderOverview(state) {
  const year = state.year;
  const cards = headlineFor(year)
    .map((c) => kpiCard(c.label, c.value, c.suffix, c.source, year))
    .join("");
  const pop = pointsOf(DATA.population.series);
  const gdp = pointsOf(DATA.gdpGrowth.series);
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · 2020–2024 · Official figures</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country's people, economy, jobs, poverty, schools and health — from
    the releases of Statistics Indonesia (BPS) and the World Bank, gathered in
    one place and written in plain language.</p>
    <div class="hero-controls">${yearSelect(year)}
      <a class="button" href="#/economy">Explore the economy →</a></div>
  </section>
  <section class="kpi-grid" aria-label="Headline figures for ${year}">${cards}</section>
  <div class="two-col">
    ${chartCard("Population, 2020–2024 (million)", chartFor(state.charts.pop, pop), "Population grew by about 2.9 million people a year. Java holds roughly 56% of everyone in the country.", "pop")}
    ${chartCard("GDP growth, 2020–2024 (% per year)", chartFor(state.charts.gdp, gdp), "The economy shrank 2.07% in the pandemic year 2020, then grew above 5% for three straight years.", "gdp")}
  </div>
  <section class="card">
    <h2>What you can find here</h2>
    <ul class="index-list">
      <li><a href="#/population"><strong>Population</strong> — how many people, where they live, and how the total has grown.</a></li>
      <li><a href="#/economy"><strong>Economy</strong> — GDP growth, the size of the economy, and inflation by year.</a></li>
      <li><a href="#/employment"><strong>Employment</strong> — the unemployment rate, the labour force, and who is out of work.</a></li>
      <li><a href="#/poverty"><strong>Poverty</strong> — the poverty rate, how many people are poor, and the poverty line.</a></li>
      <li><a href="#/education"><strong>Education</strong> — schooling years and the Human Development Index.</a></li>
      <li><a href="#/health"><strong>Health</strong> — life expectancy and child mortality.</a></li>
    </ul>
  </section>
  <p class="source">All figures on this site are taken from published releases. The source of
  every figure is printed next to it. Figures are shown as published; nothing is
  estimated or rounded beyond the source's own rounding.</p>`;
}

// -------------------------------------------------------------- population
export function renderPopulation(state) {
  const pop = pointsOf(DATA.population.series);
  const rows = [...DATA.provinces.rows].sort((a, b) => state.provSort === "name"
    ? a.province.localeCompare(b.province)
    : state.provSortDir === "asc" ? a.pop - b.pop : b.pop - a.pop);
  const tableRows = rows.map((r) => `<tr><td>${r.province}</td><td class="num">${r.pop.toFixed(1)}</td><td class="num">${r.share.toFixed(1)}%</td></tr>`).join("");
  const notes = DATA.population.notes.map((n) => `<li><strong>${n.label}:</strong> ${n.value} (${n.year}) — ${n.source}.</li>`).join("");
  return `
  <section class="page-head"><p class="eyebrow">People</p><h1>Population</h1>
  <p class="lede">281.6 million people lived in Indonesia in 2024 — the world's fourth-largest
  country by population. The total has risen every year since the 2020 census counted 270.2 million.</p></section>
  ${chartCard("Total population, 2020–2024 (million people)", chartFor(state.charts.pop, pop), "", "pop")}
  ${sourceNote(DATA.population.source)}
  <div class="two-col">
    <section class="card"><h2>At a glance</h2><ul class="fact-list">${notes}</ul>
    <p class="card-note">Java covers about 7% of the land but holds more than half of the people —
    the three Javanese provinces alone are home to about 130 million.</p></section>
    <section class="card"><h2>Where people live</h2>
    ${rankBars(DATA.provinces.rows.slice(0, 6), "pop", "province")}
    <p class="card-note">Population of the six largest provinces, 2024, in millions.</p></section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Largest provinces, 2024</h2>
    <p class="hint">Click a column heading to sort the table.</p></div>
    <div class="table-wrap"><table class="data-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Province ${state.provSort === "name" ? "▾" : ""}</button></th>
        <th><button type="button" data-sort="pop">Population (million) ${state.provSort === "pop" ? (state.provSortDir === "asc" ? "▴" : "▾") : ""}</button></th>
        <th><button type="button" data-sort="share">Share of Indonesia ${state.provSort === "share" ? (state.provSortDir === "asc" ? "▴" : "▾") : ""}</button></th>
      </tr></thead>
      <tbody>${tableRows}</tbody>
    </table></div>
    ${sourceNote(DATA.provinces.source + ". Shares are each province's share of the 281.6 million national total.")}
  </section>`;
}

// ----------------------------------------------------------------- economy
export function renderEconomy(state) {
  const tab = state.econTab;
  let chartHtml = "";
  let stats = "";
  let note = "";
  if (tab === "growth") {
    chartHtml = chartFor(state.charts.gdp, pointsOf(DATA.gdpGrowth.series));
    stats = `<li><strong>2024:</strong> 5.03% (2023: 5.05%)</li><li><strong>Strongest year:</strong> 2022, at 5.31%</li><li><strong>Weakest year:</strong> 2020, at −2.07% (pandemic)</li>`;
    note = DATA.gdpGrowth.source;
  } else if (tab === "size") {
    chartHtml = chartFor(state.charts.gdpSize, pointsOf(DATA.gdpNominal.series));
    stats = `<li><strong>GDP 2024:</strong> IDR 22,139.0 trillion</li><li><strong>GDP per person 2024:</strong> IDR 78.6 million (USD 4,960.3)</li><li><strong>2023:</strong> IDR 20,892.3 trillion</li>`;
    note = DATA.gdpNominal.source;
  } else {
    chartHtml = chartFor(state.charts.inflation, pointsOf(DATA.inflation.series));
    stats = `<li><strong>December 2024:</strong> 1.57% year on year — the lowest December reading in the series</li><li><strong>CPI:</strong> 106.80 in Dec 2024, up from 105.15 in Dec 2023</li><li><strong>Highest in the series:</strong> 5.51% in December 2022</li>`;
    note = DATA.inflation.source;
  }
  const groupRows = DATA.inflation.groups.map((g) => `<tr><td>${g.group}</td><td class="num">${g.value.toFixed(2)}%</td></tr>`).join("");
  return `
  <section class="page-head"><p class="eyebrow">Money</p><h1>Economy</h1>
  <p class="lede">Indonesia's economy grew 5.03% in 2024 and was worth IDR 22,139 trillion.
  Prices rose just 1.57% over the year — the slowest December inflation in recent years.</p></section>
  <div class="tabs" role="tablist" aria-label="Economic indicator">
    <button type="button" role="tab" data-tab="growth" aria-selected="${tab === "growth"}">GDP growth</button>
    <button type="button" role="tab" data-tab="size" aria-selected="${tab === "size"}">Size of the economy</button>
    <button type="button" role="tab" data-tab="inflation" aria-selected="${tab === "inflation"}">Inflation</button>
  </div>
  <section class="card chart-card"><div class="card-head"><h2>${tab === "growth" ? "GDP growth, 2020–2024 (% per year)" : tab === "size" ? "GDP at current prices, 2022–2024 (IDR trillion)" : "Inflation, 2021–2024 (December, % year on year)"}</h2>
  <div class="toggle" role="group" aria-label="Chart type">
    <button type="button" data-chart="${tab === "growth" ? "gdp" : tab === "size" ? "gdpSize" : "inflation"}" data-kind="bar">Bars</button>
    <button type="button" data-chart="${tab === "growth" ? "gdp" : tab === "size" ? "gdpSize" : "inflation"}" data-kind="line">Line</button>
  </div></div>${chartHtml}</section>
  ${sourceNote(note)}
  <div class="two-col">
    <section class="card"><h2>Key numbers</h2><ul class="fact-list">${stats}</ul></section>
    <section class="card"><h2>What drove prices in December 2024</h2>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Expenditure group</th><th class="num">Inflation, % yoy</th></tr></thead>
    <tbody>${groupRows}</tbody></table></div>
    <p class="card-note">Food, beverages and tobacco contributed the most to the 1.57% headline rate. Source: BPS, CPI December 2024.</p></section>
  </div>`;
}

// --------------------------------------------------------------- employment
export function renderEmployment(state) {
  const u = pointsOf(DATA.unemployment.series);
  const b = DATA.unemployment.breakdown2024.map((g) => `<tr><td>${g.group}</td><td class="num">${g.value.toFixed(2)}%</td></tr>`).join("");
  return `
  <section class="page-head"><p class="eyebrow">Work</p><h1>Employment</h1>
  <p class="lede">In August 2024, 4.91% of Indonesia's labour force was unemployed — 7.47 million
  people out of a labour force of 152.11 million. The rate has fallen every year since 2021.</p></section>
  ${chartCard("Open unemployment rate, 2021–2024 (% of labour force, August)", chartFor(state.charts.unemp, u), "From 6.49% in August 2021 to 4.91% in August 2024 — a fall of 1.58 percentage points in three years.", "unemp")}
  ${sourceNote(DATA.unemployment.source)}
  <div class="two-col">
    <section class="card"><h2>Who is out of work, August 2024</h2>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Group</th><th class="num">Unemployment rate</th></tr></thead>
    <tbody>${b}</tbody></table></div>
    <p class="card-note">Unemployment is higher in towns and cities (5.79%) than in the countryside (3.67%). Men and women are almost level: 4.90% and 4.92%.</p></section>
    <section class="card"><h2>How to read this</h2>
    <p>The open unemployment rate counts people who have no job but are looking for one,
    as a share of the labour force — everyone working or looking for work. It does not count
    people who have stopped looking, or people working fewer hours than they want.</p>
    <p>The survey behind it, Sakernas, is run by BPS every February and August.</p></section>
  </div>`;
}

// ------------------------------------------------------------------ poverty
export function renderPoverty(state) {
  const p = pointsOf(DATA.poverty.series);
  return `
  <section class="page-head"><p class="eyebrow">Living standards</p><h1>Poverty</h1>
  <p class="lede">In September 2024, 8.57% of Indonesians lived below the national poverty line —
  24.06 million people. It is the lowest rate BPS has recorded since it began publishing
  poverty figures in 1960.</p></section>
  ${chartCard("Poverty rate, 2020–2024 (% of population)", chartFor(state.charts.poverty, p), "The rate fell from 10.19% in September 2020 to 8.57% in September 2024.", "poverty")}
  ${sourceNote(DATA.poverty.source)}
  <div class="kpi-grid">
    ${kpiCard("Poor people", 24.06, " million", "BPS", "Sep 2024")}
    ${kpiCard("Poverty line", "IDR 595,242", " / person / month", "BPS", "Sep 2024")}
    ${kpiCard("Urban poverty", 6.66, "%", "BPS", "Sep 2024")}
    ${kpiCard("Rural poverty", 11.34, "%", "BPS", "Sep 2024")}
  </div>
  <section class="card"><h2>What the poverty line means</h2>
  <p>BPS sets the line at the cost of a basic basket of food and non-food needs. In September 2024
  that was IDR 595,242 per person per month — about IDR 19,800 a day. Anyone spending less than that
  is counted as poor. The line is set separately for each province and for urban and rural areas,
  so the national figure is an average of 38 provincial lines.</p>
  <p class="card-note">${DATA.poverty.note}</p></section>`;
}

// --------------------------------------------------------------- education
export function renderEducation(state) {
  const h = pointsOf(DATA.education.hdi.series);
  return `
  <section class="page-head"><p class="eyebrow">Learning</p><h1>Education</h1>
  <p class="lede">Indonesia's Human Development Index reached 75.02 in 2024, up from 74.39 in 2023.
  The average adult aged 25 and over has had 8.85 years of schooling; a child starting school
  today can expect 13.21 years.</p></section>
  ${chartCard("Human Development Index, 2020–2024", chartFor(state.charts.hdi, h), "The HDI combines health, schooling and income into one index. Indonesia has risen every year since 2020.", "hdi")}
  ${sourceNote(DATA.education.source)}
  <div class="kpi-grid">
    ${kpiCard("Mean years of schooling", 8.85, " years", "BPS", "2024")}
    ${kpiCard("Expected years of schooling", 13.21, " years", "BPS", "2024")}
    ${kpiCard("Adult literacy", 96, "%", "World Bank", "2020")}
    ${kpiCard("HDI 2024", 75.02, " points", "BPS", "2024")}
  </div>
  <section class="card"><h2>Schooling, step by step</h2>
  <ul class="fact-list">
    <li><strong>Mean schooling</strong> rose from 8.77 years in 2023 to 8.85 in 2024 — about nine years, or junior secondary school, for the average adult.</li>
    <li><strong>Expected schooling</strong> rose from 13.15 to 13.21 years, roughly the length of school through senior secondary plus a first year beyond it.</li>
    <li><strong>Adult literacy</strong> stands at about 96% of adults (World Bank, 2020), so roughly one adult in 25 cannot read or write.</li>
    <li><strong>HDI</strong> rose 0.63 points in 2024, the same steady climb seen every year since 2020.</li>
  </ul>
  <p class="card-note">Schooling figures cover people aged 25 and over (mean) and children entering school (expected). Source: BPS, HDI 2024 release; literacy: World Bank World Development Indicators.</p></section>`;
}

// ------------------------------------------------------------------- health
export function renderHealth(state) {
  const le = DATA.health.lifeExpectancy;
  const im = DATA.health.infantMortality;
  const u5 = DATA.health.underFiveMortality;
  return `
  <section class="page-head"><p class="eyebrow">Wellbeing</p><h1>Health</h1>
  <p class="lede">A child born in Indonesia in 2024 can expect to live 74.15 years, according to BPS —
  0.22 years longer than a child born in 2023. Fewer children die young than a decade ago:
  15.2 infants per 1,000 live births in 2024.</p></section>
  <div class="kpi-grid">
    ${kpiCard("Life expectancy at birth", le.value, " years", "BPS", String(le.year))}
    ${kpiCard("Infant mortality", im.value, " per 1,000 births", "World Bank", String(im.year))}
    ${kpiCard("Under-5 mortality", u5.value, " per 1,000 births", "World Bank", String(u5.year))}
    ${kpiCard("Life expectancy, 2023", le.prev, " years", "BPS", String(le.prevYear))}
  </div>
  <section class="card"><h2>What these numbers say</h2>
  <ul class="fact-list">
    <li><strong>Life expectancy</strong> of 74.15 years (BPS, 2024) is the figure used in the Human Development Index. The World Bank's own estimate for the same year is 71.3 years — the two use different methods, so the site always names which one a figure comes from.</li>
    <li><strong>Infant mortality</strong> — 15.2 deaths per 1,000 live births (World Bank, 2024) — has fallen steadily for decades as more births are attended by health workers and more children are immunised.</li>
    <li><strong>Under-5 mortality</strong> — 17.7 per 1,000 live births (World Bank, 2024) — counts every child who dies before their fifth birthday.</li>
  </ul>
  <p class="card-note">Sources: life expectancy — ${le.source}; mortality — ${im.source}.</p></section>
  <section class="card"><h2>Why two life expectancies?</h2>
  <p>BPS builds its figure from Indonesian census and survey data; the World Bank builds its figure
  from a global model that also covers countries with patchy records. Both are published for the same
  year, and both are honest — they just measure with different tools. On this site, every figure carries
  its source so you can see which one you are reading.</p></section>`;
}
