# NusaStat — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ryk07/best-national-statistics-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ryk07/best-national-statistics-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site about Indonesia, built for the [make.fun “Make the best national statistics site” competition](https://make.fun/c/best-national-statistics-site-20261126-0539). It runs entirely offline from static files: open `app/index.html` in a browser, or serve `app/` with `node serve.ts` and visit http://localhost:8080.

## What it covers

- **28 indicators** across 6 topics — population, economy, education, work and regions — every figure with its source and year (BPS, Bank Indonesia, Ministry of Finance, APJII and others).
- **All 38 provinces**, ranked by population with a capital for each, a page per province, and a compare tool for any two provinces.
- **Charts drawn in code**: GDP growth and inflation 2019–2024, population 2020–2024, poverty 2019–2024, age structure, GDP by sector and export destinations.
- **Searchable indicator list** with topic filters, and a sources & method page explaining how figures are shown.
- **Phone layout** — the whole site reflows to a single column under 760 px.

## Layout

- `app/` — the site (plain HTML, CSS and ES modules; no build step, no network)
  - `index.html`, `style.css`, `main.js` (router), `views.js` (pages), `charts.js` (SVG charts), `data.js` (figures)
- `main.ts` — the entry program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — four screenshots of the site running (home, economy, regions, phone)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Verify locally

```sh
node serve.ts            # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

NusaStat is independent and not affiliated with Statistics Indonesia (BPS) or any government body. Figures are as published by their sources; see the site's Sources page for the publication behind every number.

## License

MIT — see [LICENSE](LICENSE).
