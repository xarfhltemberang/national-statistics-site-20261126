// NusaData — router and controls. Hash routes, one page per section.
// State lives here; views render from it; every control below re-renders.

import { renderOverview, renderPopulation, renderEconomy, renderEmployment, renderPoverty, renderEducation, renderHealth } from "./views.js";

const PAGES = {
  "": { title: "Overview", render: renderOverview },
  "population": { title: "Population", render: renderPopulation },
  "economy": { title: "Economy", render: renderEconomy },
  "employment": { title: "Employment", render: renderEmployment },
  "poverty": { title: "Poverty", render: renderPoverty },
  "education": { title: "Education", render: renderEducation },
  "health": { title: "Health", render: renderHealth },
};

const state = {
  year: 2024,
  charts: { pop: "bar", gdp: "bar", gdpSize: "bar", inflation: "bar", unemp: "bar", poverty: "bar", hdi: "bar" },
  econTab: "growth",
  provSort: "pop",
  provSortDir: "desc",
};

const main = document.getElementById("page");
const navLinks = [...document.querySelectorAll(".nav-link")];

function route() {
  const key = location.hash.replace(/^#\/?/, "").split("/")[0];
  return PAGES[key] ? key : "";
}

function render() {
  const key = route();
  const page = PAGES[key];
  main.innerHTML = page.render(state);
  document.title = `NusaData — ${page.title} · Statistik Indonesia`;
  navLinks.forEach((a) => {
    const on = a.dataset.route === key;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  syncToggles();
  window.scrollTo(0, 0);
}

// Mark the active chart-type button in each toggle group.
function syncToggles() {
  document.querySelectorAll("[data-chart]").forEach((btn) => {
    const on = state.charts[btn.dataset.chart] === btn.dataset.kind;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

// One delegated listener handles every control on every page.
document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    state.econTab = tab.dataset.tab;
    render();
    return;
  }
  const toggle = event.target.closest("[data-chart]");
  if (toggle) {
    state.charts[toggle.dataset.chart] = toggle.dataset.kind;
    render();
    return;
  }
  const sortBtn = event.target.closest("[data-sort]");
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.provSort === key) {
      state.provSortDir = state.provSortDir === "asc" ? "desc" : "asc";
    } else {
      state.provSort = key;
      state.provSortDir = key === "name" ? "asc" : "desc";
    }
    render();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "year-select") {
    state.year = Number(event.target.value);
    render();
  }
});

window.addEventListener("hashchange", render);
render();
