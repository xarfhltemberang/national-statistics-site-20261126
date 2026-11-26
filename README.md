[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xarfhltemberang/national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xarfhltemberang/national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# NusaData — Statistik Indonesia

An original national statistics site for Indonesia, built from the published
releases of Statistics Indonesia (BPS) and the World Bank. It covers the
country's people, economy, jobs, poverty, schooling and health for 2020–2024,
with hand-drawn SVG charts, a year selector, indicator tabs, sortable tables
and bar/line chart toggles — every control works, and every figure names its
source and year.

## Pages

- **Overview** — headline figures for a chosen year, plus population and GDP charts
- **Population** — total population 2020–2024 and the ten largest provinces, sortable
- **Economy** — GDP growth, the size of the economy, and inflation, switchable by tabs
- **Employment** — unemployment rate 2021–2024 and the August 2024 breakdown
- **Poverty** — poverty rate, the number of poor people, and the poverty line
- **Education** — Human Development Index and years of schooling
- **Health** — life expectancy and child mortality, with sources named

## Headline figures (all verified against BPS releases)

| Figure | Value | Source |
| --- | --- | --- |
| Population, 2024 | 281.6 million | BPS |
| GDP growth, 2024 | 5.03% | BPS |
| GDP, 2024 | IDR 22,139 trillion | BPS |
| Inflation, Dec 2024 | 1.57% year on year | BPS |
| Unemployment, Aug 2024 | 4.91% | BPS |
| Poverty rate, Sep 2024 | 8.57% (24.06 million people) | BPS |
| HDI, 2024 | 75.02 | BPS |
| Life expectancy, 2024 | 74.15 years | BPS |

## How to run it

The site is plain static files under `app/` with no build step and no network
requests. Serve it from the `app/` directory, for example:

```sh
cd app
python3 -m http.server 8080
```

then open http://localhost:8080. Or with Node:

```sh
npx serve app
```

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored
`buildDossier` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — page shell and navigation
- `app/style.css` — the site's own design (system fonts only)
- `app/data.js` — every figure, with its source
- `app/charts.js` — hand-drawn SVG bar and line charts
- `app/views.js` — one render function per page
- `app/main.js` — hash router and control wiring
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — renders of the site taken in headless Chrome

## License

MIT — see `LICENSE`.

---

Built for the make.fun bounty "Make the best national statistics site":
https://make.fun/r/1v11vwvw
