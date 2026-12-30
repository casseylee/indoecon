# Indonesia Economic Observatory

Public site at [indoecon.org](https://indoecon.org). A live observatory on the Indonesian economy, built like
[seasc.org](https://seasc.org) and [myecons.com](https://myecons.com): a static site served by GitHub Pages, with no
server, no database and no build step, refreshed by GitHub Actions. The domain is registered at Bluehost.

| Path | Role |
|---|---|
| `index.html`, `css/site.css` | Page shell and styles. |
| `js/app.js` | Loads the data, builds the navigation, and gives sections the helpers `ctx.line` and `ctx.table`. |
| `js/charts.js` | Small SVG chart library (tooltips, table view, CSV download). |
| `js/topic.js` | Shared layout of a topic page: key points, questions, charts, timeline, reading. |
| `js/sections/*.js` | One file per page. Add a chart by adding one `ctx.line(...)` call. The menu order is `PARTS` in `js/app.js`. |
| `data/indicators.json` | Catalogue of indicators. **Add a row here to add an indicator.** |
| `data/events.json` | Eras and timeline events, with sources. `pages` lists the pages that show an event; `mark` also draws it on charts. Edit by hand. |
| `data/summaries.json` | The "What the data show" text on each page. Edit by hand; tokens such as `{SI.POV.GINI}` fill in the latest value (see `help` in the file). Reread it when a trend changes. |
| `data/manual_series.csv` | Hand-entered series (`geo,indicator,freq,period,value`). Kept on every rebuild. |
| `data/series.csv`, `data/wdi_series.csv`, `data/meta.json`, `data/seasc/` | Written by the workflow; do not edit. |
| `scripts/fetch_wdi.py` | Fetches the `WDI` rows of the catalogue from the World Bank. |
| `scripts/sync_seasc.py` | Copies Indonesian and peer results from the SEASC repository. |
| `scripts/fetch_provinces.py` | Writes `data/provinces.csv` and `data/regional_finance.csv` from World Bank INDO-DAPOER. Run by hand: that database has stopped updating. |
| `scripts/build_series.py` | Merges the sources into `series.csv`. |
| `.github/workflows/update-data.yml` | Data refresh: every Monday, by hand, or when the catalogue or a script changes. |

## Adding an indicator

* **World Bank:** add a row with the WDI code as `id` and `"source": "WDI"`.
* **Already in SEASC:** add a row with its SEASC `id`, `"source": "SEASC"` and the original source as `"origin"`.
* **Anything else:** add a row with your own `id`, `"source": "Manual"` and the source name as `"origin"`, and put the values in `data/manual_series.csv`.

## Previewing locally

`python3 -m http.server`, then open http://localhost:8000.

GitHub Pages sites are public. Do not commit restricted data, or teaching material such as slides, to this repository.

Budget figures in `js/sections/macro.js` and `js/sections/decentral.js` are typed in by hand; update them after each new budget.
