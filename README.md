[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Humam03/nusa-data-portal/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Humam03/nusa-data-portal/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Nusa Data

Nusa Data is a static national statistics portal for Indonesia. It is an original, official-looking design built around a fixed 2024 statistical release. There is no build step, no runtime network request, no chart library, and no external font.

## Pages

| File | Contents |
| --- | --- |
| `app/index.html` | Front page, headline indicator strip, subject links and release calendar |
| `app/population.html` | 34-province population table, age pyramid, urbanisation and growth |
| `app/economy.html` | Eight-quarter GDP chart, sector shares, trade and rupiah series |
| `app/labour.html` | Unemployment trend, participation by gender, informality and wages |
| `app/prices.html` | Inflation groups, price movers and a working inflation calculator |
| `app/health.html` | Life expectancy, child mortality, immunisation and provincial ranking |
| `app/education.html` | Literacy, schooling, enrolment and school capacity |
| `app/regions.html` | Side-by-side comparison of any two provinces |
| `app/about.html` | Purpose, methodology, source list, calendar and citation note |

Every page is reachable through the primary navigation and the front-page subject directory.

## Data and rendering

- All editorial figures are exported constants in `app/data.js`. Pages and charts import from that module; there is no inline series.
- Shared Indonesian number, decimal, percentage and rupiah formatting lives in `app/format.js`.
- The common navigation, footer, skip link and page masthead are injected by `app/ui.js`.
- Inline SVG charts are generated from data by `app/charts.js`, with accessible titles and chart tooltips.
- `app/pages/*.js` contains one content module per page. `app/main.js` loads the module named by the document's `data-page`.
- The sole stylesheet is `app/style.css`. It defines all colour tokens, light and dark themes, print styles, and a phone layout below 640 px.

The dataset is a demonstration series assembled from publicly reported 2023–2024 Indonesian estimates, with a small number of plausible interpolations. It is not a live Badan Pusat Statistik service.

## Controls

- The **prices** calculator compounds the local annual inflation series across the chosen number of years.
- The **regions** tool compares any two of the 34 provinces, renders every indicator side by side, and can swap the pair.

## Run

From the repository root:

```sh
node serve.ts
```

Then open `http://localhost:8080`.

Build the dossier output with a local destination:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The build copies the complete `app/` site and screenshots to `out/` and writes `out/dossier.json` through the vendored make.fun frontend library.

## Accessibility and responsive behavior

Pages use semantic landmarks, a skip link, visible focus styles, labelled controls and scoped table headers. Charts carry text alternatives. Below 640 px, navigation becomes a horizontal scroll strip, data tables become labelled cards, and charts scroll horizontally without forcing the page wider.

Light and dark themes follow `prefers-color-scheme`. Reduced-motion and print preferences are also supported.

## Files not to change

`main.ts`, `vendor/makefun-frontend.ts` and `serve.ts` are the provided harness. The portal lives entirely in `app/`, with screenshots in `screenshots/` and documentation here.
