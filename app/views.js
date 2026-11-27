// NationLens views: hash router and the five pages of the site.
// Routes: #/ (home), #/country/XXX, #/rankings, #/compare, #/about.
// All content comes from data.js; nothing is fetched from the network.
import { COUNTRIES, GDP_DECADE, SOURCES, WORLD, countryByCode, density, sortedBy } from "./data.js";
import { barChart, groupedBarChart, scaleStrip, esc } from "./charts.js";

const app = document.getElementById("app");

export function fmtUsdB(b) {
  if (b >= 1000) return "$" + (b / 1000).toFixed(2) + "T";
  return "$" + b + "B";
}
export function fmtPop(m) {
  if (m >= 1000) return (m / 1000).toFixed(2) + "B";
  return m.toFixed(1) + "M";
}
export function fmtInt(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}
export function pct(n, digits = 1) {
  return (n > 0 ? "+" : "") + n.toFixed(digits) + "%";
}

function nav(active) {
  const link = (href, label, key) =>
    `<a href="${href}"${active === key ? ' aria-current="page" class="active"' : ""}>${label}</a>`;
  return `<nav class="topnav" aria-label="Main navigation">`
    + link("#/", "Home", "home") + link("#/rankings", "Rankings", "rankings")
    + link("#/compare", "Compare", "compare") + link("#/about", "Method &amp; Sources", "about")
    + `</nav>`;
}

function statCard(label, value, note) {
  return `<div class="card"><div class="card-label">${label}</div><div class="card-value">${value}</div><div class="card-note">${note}</div></div>`;
}

function countryTable(rows, opts = {}) {
  const body = rows.map((c, i) => `<tr>
    <td>${i + 1}</td>
    <td><a href="#/country/${c.code}"><strong>${esc(c.name)}</strong></a></td>
    <td>${esc(c.region)}</td>
    <td class="num">${fmtPop(c.popM)}</td>
    <td class="num">${fmtUsdB(c.gdpB)}</td>
    <td class="num">${fmtInt(c.gdppc)}</td>
    <td class="num">${pct(c.growth)}</td>
    <td class="num">${c.life.toFixed(1)} yrs</td></tr>`).join("");
  return `<div class="table-wrap"><table>
    <thead><tr><th scope="col">#</th><th scope="col">Country</th><th scope="col">Region</th><th scope="col" class="num">Population</th>
    <th scope="col" class="num">GDP</th><th scope="col" class="num">GDP / person</th><th scope="col" class="num">Growth</th>
    <th scope="col" class="num">Life expectancy</th></tr></thead><tbody>${body}</tbody></table></div>
    <p class="fine">Figures: World Bank WDI, ${opts.year || "2024"}. Click a country name for its full profile.</p>`;
}

function renderHome() {
  const byGdp = sortedBy("gdpB").slice(0, 8);
  const byPop = sortedBy("popM").slice(0, 8);
  const byLife = sortedBy("life").slice(0, 5);
  const decadeRows = GDP_DECADE.map((d) => ({
    label: d.name, a: d.gdp2010, b: d.gdp2024,
    aDisplay: fmtUsdB(d.gdp2010), bDisplay: fmtUsdB(d.gdp2024),
  }));
  app.innerHTML = nav("home") + `
  <section class="hero">
    <p class="eyebrow">National statistics, in one place</p>
    <h1>How big is a country, really?</h1>
    <p class="lede">NationLens gathers the headline numbers for 16 countries — population, GDP,
    income per person, growth, prices, jobs and how long people live — from the World Bank's
    World Development Indicators, reference year 2024, and turns them into charts you can read
    at a glance. Pick a country below, or compare two head to head.</p>
    <form class="search" id="home-search" action="#/rankings">
      <label for="q">Find a country</label>
      <input id="q" name="q" type="search" placeholder="Type a country name, e.g. Indonesia…" autocomplete="off">
      <button type="submit">Search</button>
    </form>
    <div id="search-results" class="search-results" aria-live="polite"></div>
  </section>
  <section class="stats-grid" aria-label="World totals">
    ${statCard("World GDP, 2024", "$" + WORLD.gdpTrillionUsd + "T", "Trillion, current US$ · World Bank WDI")}
    ${statCard("World population", WORLD.populationBillion + " billion", "UN World Population Prospects 2024")}
    ${statCard("World life expectancy", WORLD.lifeExpectancy + " years", "World Bank WDI, 2024")}
    ${statCard("Countries covered", String(WORLD.countriesInDataset), WORLD.coveredPopulationBillion + "B people — about 60% of humanity")}
  </section>
  <section>
    <h2>Largest economies, 2024</h2>
    <p class="section-note">Nominal GDP in current US dollars. The United States alone is about 26% of world output.</p>
    ${barChart(byGdp.map((c) => ({ label: c.name, value: c.gdpB, display: fmtUsdB(c.gdpB), href: "#/country/" + c.code, highlight: c.code === "USA" })), { aria: "Largest economies by GDP, 2024" })}
    <p class="fine">Source: World Bank WDI, NY.GDP.MKTP.CD, 2024.</p>
  </section>
  <section>
    <h2>Most populous countries, 2024</h2>
    <p class="section-note">India passed China as the world's most populous country in 2023; together they hold over a third of humanity.</p>
    ${barChart(byPop.map((c) => ({ label: c.name, value: c.popM, display: fmtPop(c.popM), href: "#/country/" + c.code, highlight: c.code === "IND" })), { aria: "Most populous countries, 2024" })}
    <p class="fine">Source: World Bank WDI, SP.POP.TOTL, 2024.</p>
  </section>
  <section>
    <h2>A decade of growth: GDP 2010 vs 2024</h2>
    <p class="section-note">China's economy roughly tripled in fourteen years; India's more than doubled; Japan's shrank in dollar terms as the yen weakened.</p>
    ${groupedBarChart(decadeRows, { aria: "GDP in 2010 versus 2024 for six economies" })}
    <p class="fine">Source: World Bank WDI, NY.GDP.MKTP.CD, 2010 and 2024.</p>
  </section>
  <section>
    <h2>Where people live longest</h2>
    <p class="section-note">Life expectancy at birth, 2024 (or latest available year). Japan leads the countries in this dataset at 84.0 years; Nigeria is lowest at 54.6.</p>
    ${barChart(byLife.map((c) => ({ label: c.name, value: c.life, display: c.life.toFixed(1) + " yrs", href: "#/country/" + c.code, highlight: c.code === "JPN" })), { aria: "Longest life expectancy" })}
    <p class="fine">Source: World Bank WDI, SP.DYN.LE00.IN.</p>
  </section>
  <section>
    <h2>All 16 countries</h2>
    ${countryTable(sortedBy("gdpB"))}
    <p><a class="btn" href="#/rankings">See every ranking →</a> <a class="btn" href="#/compare">Compare two countries →</a></p>
  </section>`;
  const input = document.getElementById("q");
  const results = document.getElementById("search-results");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { results.innerHTML = ""; return; }
    const hits = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q);
    results.innerHTML = hits.length
      ? "<ul>" + hits.map((c) => `<li><a href="#/country/${c.code}">${esc(c.name)}</a> — ${fmtPop(c.popM)} people, GDP ${fmtUsdB(c.gdpB)}</li>`).join("") + "</ul>"
      : "<p>No country in this dataset matches “" + esc(input.value.trim()) + "”. Try the rankings page.</p>";
  });
  document.getElementById("home-search").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim().toLowerCase();
    const hit = COUNTRIES.find((c) => c.name.toLowerCase() === q || c.code.toLowerCase() === q)
      || COUNTRIES.find((c) => c.name.toLowerCase().includes(q));
    if (hit) location.hash = "#/country/" + hit.code;
    else location.hash = "#/rankings";
  });
}

function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) {
    app.innerHTML = nav("") + `<section><h1>Country not found</h1><p>“${esc(code)}” is not in this dataset. <a href="#/">Back to Home</a> or see the <a href="#/rankings">rankings</a>.</p></section>`;
    return;
  }
  const rankGdp = sortedBy("gdpB").findIndex((x) => x.code === c.code) + 1;
  const rankPop = sortedBy("popM").findIndex((x) => x.code === c.code) + 1;
  const rankLife = sortedBy("life").findIndex((x) => x.code === c.code) + 1;
  const rankGdppc = sortedBy("gdppc").findIndex((x) => x.code === c.code) + 1;
  const peers = COUNTRIES.filter((x) => x.region === c.region && x.code !== c.code);
  app.innerHTML = nav("") + `
  <section>
    <p class="breadcrumb"><a href="#/">Home</a> › ${esc(c.region)} › <strong>${esc(c.name)}</strong></p>
    <h1>${esc(c.name)}</h1>
    <p class="lede">Capital ${esc(c.capital)} · ${esc(c.income)} · ${esc(c.region)} · ${density(c).toLocaleString("en-US")} people per km²</p>
  </section>
  <section class="stats-grid" aria-label="Key figures for ${esc(c.name)}">
    ${statCard("Population, 2024", fmtPop(c.popM), "Rank #" + rankPop + " of 16 in this dataset")}
    ${statCard("GDP, 2024", fmtUsdB(c.gdpB), "Rank #" + rankGdp + " of 16 · " + pct(c.growth) + " growth")}
    ${statCard("GDP per person, 2024", fmtInt(c.gdppc), "Rank #" + rankGdppc + " of 16")}
    ${statCard("Life expectancy", c.life.toFixed(1) + " years", "Rank #" + rankLife + " of 16 · " + c.lifeYear)}
  </section>
  <section>
    <h2>Economy</h2>
    <div class="two-col">
      <div>${scaleStrip(c.gdppc, 85810, fmtInt(c.gdppc), "GDP per person vs the richest in this dataset (USA)")}
      ${scaleStrip(c.growth, 7, pct(c.growth), "Real GDP growth, 2024")}</div>
      <div>${scaleStrip(c.inflation, 35, c.inflation.toFixed(1) + "%", "Consumer price inflation, 2024")}
      ${scaleStrip(c.unemployment, 10, c.unemployment.toFixed(1) + "%", "Unemployment, modelled ILO estimate")}</div>
    </div>
    <dl class="facts">
      <div><dt>GDP growth, 2024</dt><dd>${pct(c.growth)} — ${c.growth >= 5 ? "among the fastest growers in this dataset" : c.growth >= 2 ? "solid growth" : c.growth >= 0 ? "slow growth" : "the economy shrank"}</dd></div>
      <div><dt>Inflation, 2024</dt><dd>${c.inflation.toFixed(1)}% consumer prices — ${c.inflation > 10 ? "very high; prices are rising fast" : c.inflation > 5 ? "elevated" : "near most central banks' targets"}</dd></div>
      <div><dt>Unemployment</dt><dd>${c.unemployment.toFixed(1)}% of the labour force (modelled ILO estimate)</dd></div>
      <div><dt>Land area</dt><dd>${c.areaKm2.toLocaleString("en-US")} km²</dd></div>
    </dl>
  </section>
  <section>
    <h2>People</h2>
    <p class="section-note">${fmtPop(c.popM)} people live in ${esc(c.name)}. Life expectancy at birth is ${c.life.toFixed(1)} years (${c.lifeYear}), versus a world average of ${WORLD.lifeExpectancy} years in 2024.</p>
    ${barChart(sortedBy("life").slice(0, 6).map((x) => ({ label: x.name, value: x.life, display: x.life.toFixed(1) + " yrs", href: "#/country/" + x.code, highlight: x.code === c.code })), { aria: "Life expectancy leaders" })}
    <p class="fine">Source: World Bank WDI, SP.DYN.LE00.IN. The highlighted bar is ${esc(c.name)} where it appears in the top six.</p>
  </section>
  ${peers.length ? `<section><h2>Also in ${esc(c.region)}</h2>
    <p>${peers.map((p) => `<a href="#/country/${p.code}">${esc(p.name)}</a>`).join(" · ")}</p></section>` : ""}
  <section>
    <h2>Compare</h2>
    <p><a class="btn" href="#/compare?a=${c.code}&b=USA">Compare ${esc(c.name)} with the United States →</a></p>
    <p class="fine">Sources: World Bank, World Development Indicators, 2024 (life expectancy ${c.lifeYear}). Full source list on the <a href="#/about">Method &amp; Sources</a> page.</p>
  </section>`;
}

const METRICS = [
  { key: "gdpB", label: "GDP (nominal, US$)", fmt: fmtUsdB },
  { key: "popM", label: "Population", fmt: fmtPop },
  { key: "gdppc", label: "GDP per person (US$)", fmt: fmtInt },
  { key: "life", label: "Life expectancy (years)", fmt: (v) => v.toFixed(1) + " yrs" },
  { key: "growth", label: "GDP growth (%)", fmt: (v) => pct(v) },
  { key: "inflation", label: "Inflation (%, lower is calmer)", fmt: (v) => v.toFixed(1) + "%" },
];

function renderRankings() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const metric = METRICS.find((m) => m.key === params.get("metric")) || METRICS[0];
  const asc = metric.key === "inflation";
  const rows = sortedBy(metric.key, !asc);
  const max = Math.max(...rows.map((r) => r[metric.key]));
  app.innerHTML = nav("rankings") + `
  <section>
    <h1>Rankings</h1>
    <p class="lede">Every country in the dataset, ranked by the indicator you choose. Figures are World Bank WDI, 2024.</p>
    <div class="metric-picker" role="group" aria-label="Choose indicator">
      ${METRICS.map((m) => `<a href="#/rankings?metric=${m.key}" class="chip${m.key === metric.key ? " active" : ""}">${m.label}</a>`).join("")}
    </div>
  </section>
  <section>
    <h2>Ranked by ${metric.label}</h2>
    ${barChart(rows.map((c) => ({ label: c.name, value: c[metric.key], display: metric.fmt(c[metric.key]), href: "#/country/" + c.code, highlight: c.code === rows[0].code })), { aria: "Ranking by " + metric.label })}
    <p class="fine">Bars are drawn to scale against the largest value (${metric.fmt(max)}). Click a bar's country name to open its profile.</p>
    ${countryTable(rows)}
  </section>`;
}

function compareTable(a, b) {
  const row = (label, va, vb) => `<tr><th scope="row">${label}</th><td class="num">${va}</td><td class="num">${vb}</td></tr>`;
  return `<div class="table-wrap"><table class="compare-table">
    <thead><tr><th></th><th class="num"><a href="#/country/${a.code}">${esc(a.name)}</a></th><th class="num"><a href="#/country/${b.code}">${esc(b.name)}</a></th></tr></thead>
    <tbody>
    ${row("Population, 2024", fmtPop(a.popM), fmtPop(b.popM))}
    ${row("GDP, 2024", fmtUsdB(a.gdpB), fmtUsdB(b.gdpB))}
    ${row("GDP per person, 2024", fmtInt(a.gdppc), fmtInt(b.gdppc))}
    ${row("GDP growth, 2024", pct(a.growth), pct(b.growth))}
    ${row("Inflation, 2024", a.inflation.toFixed(1) + "%", b.inflation.toFixed(1) + "%")}
    ${row("Unemployment", a.unemployment.toFixed(1) + "%", b.unemployment.toFixed(1) + "%")}
    ${row("Life expectancy", a.life.toFixed(1) + " yrs (" + a.lifeYear + ")", b.life.toFixed(1) + " yrs (" + b.lifeYear + ")")}
    ${row("Land area", a.areaKm2.toLocaleString("en-US") + " km²", b.areaKm2.toLocaleString("en-US") + " km²")}
    ${row("Density", density(a).toLocaleString("en-US") + " /km²", density(b).toLocaleString("en-US") + " /km²")}
    </tbody></table></div>`;
}

function renderCompare() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const a = countryByCode(params.get("a") || "IDN") || countryByCode("IDN");
  const b = countryByCode(params.get("b") || "USA") || countryByCode("USA");
  const options = (sel) => COUNTRIES.map((c) => `<option value="${c.code}"${c.code === sel ? " selected" : ""}>${esc(c.name)}</option>`).join("");
  const bigger = (key, fmt) => {
    if (a[key] === b[key]) return "Both are equal on this measure.";
    const win = a[key] > b[key] ? a : b;
    return `${esc(win.name)} is higher: ${fmt(win[key])} vs ${fmt((win === a ? b : a)[key])}.`;
  };
  app.innerHTML = nav("compare") + `
  <section>
    <h1>Compare countries</h1>
    <p class="lede">Pick any two countries and see their headline statistics side by side. All figures World Bank WDI, 2024.</p>
    <form class="compare-form" id="compare-form">
      <label>Country A <select id="sel-a" name="a">${options(a.code)}</select></label>
      <label>Country B <select id="sel-b" name="b">${options(b.code)}</select></label>
      <button type="submit">Compare</button>
    </form>
  </section>
  <section>
    <h2>${esc(a.name)} vs ${esc(b.name)}</h2>
    ${compareTable(a, b)}
    <h3>What stands out</h3>
    <ul class="takeaways">
      <li><strong>Size:</strong> ${bigger("gdpB", fmtUsdB)}</li>
      <li><strong>Income per person:</strong> ${bigger("gdppc", fmtInt)}</li>
      <li><strong>People:</strong> ${bigger("popM", fmtPop)}</li>
      <li><strong>Longevity:</strong> ${bigger("life", (v) => v.toFixed(1) + " years")}</li>
    </ul>
    <p><a class="btn" href="#/country/${a.code}">Full profile: ${esc(a.name)} →</a> <a class="btn" href="#/country/${b.code}">Full profile: ${esc(b.name)} →</a></p>
  </section>`;
  document.getElementById("compare-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const na = document.getElementById("sel-a").value;
    const nb = document.getElementById("sel-b").value;
    location.hash = "#/compare?a=" + na + "&b=" + nb;
  });
}

function renderAbout() {
  app.innerHTML = nav("about") + `
  <section>
    <h1>Method &amp; Sources</h1>
    <p class="lede">NationLens is an original statistics atlas. It does not copy any national statistics office's
    design, text or branding. Every figure on this site comes from the public sources below, is labelled with its
    reference year, and is stored in the site's own files — the site works with no network connection.</p>
  </section>
  <section>
    <h2>Sources</h2>
    ${SOURCES.map((s) => `<article class="source"><h3>${esc(s.label)}</h3><p>${esc(s.detail)}</p><p class="fine">Reference year: ${esc(s.year)}</p></article>`).join("")}
  </section>
  <section>
    <h2>How to read the figures</h2>
    <ul class="takeaways">
      <li><strong>GDP</strong> is nominal, in current US dollars — it measures the size of the economy at market exchange rates, not what money buys locally. For living standards, look at GDP per person, and for price-adjusted comparisons, PPP figures (not shown here) would be the next step.</li>
      <li><strong>Life expectancy</strong> is the average number of years a newborn would live if current mortality rates stayed the same. Where the World Bank has not yet published a 2024 value, the site shows 2023 and says so on the profile.</li>
      <li><strong>Unemployment</strong> is the modelled ILO estimate share of the labour force; methods differ between countries, so small gaps are not meaningful.</li>
      <li><strong>Rounding:</strong> figures are rounded for display (GDP to the nearest billion, population to 0.1 million). Ranks are computed from the stored values.</li>
    </ul>
  </section>
  <section>
    <h2>About this site</h2>
    <p>NationLens was built as an entry for make.fun's “Make the best national statistics site” bounty. It is a static
    site: one HTML page, three JavaScript modules and one stylesheet, with all data in its own files and no network
    requests. Charts are hand-drawn SVG. The dataset covers 16 countries and about 60% of the world's people.</p>
    <p class="fine">Data retrieved 27 November 2026. Figures may be revised by their publishers after that date.</p>
  </section>`;
}

export function route() {
  const hash = location.hash || "#/";
  const [path] = hash.slice(2).split("?");
  const parts = path.split("/").filter(Boolean);
  window.scrollTo(0, 0);
  if (parts.length === 0) renderHome();
  else if (parts[0] === "country" && parts[1]) renderCountry(parts[1]);
  else if (parts[0] === "rankings") renderRankings();
  else if (parts[0] === "compare") renderCompare();
  else if (parts[0] === "about") renderAbout();
  else renderHome();
  document.title = "NationLens — National Statistics Atlas";
}
