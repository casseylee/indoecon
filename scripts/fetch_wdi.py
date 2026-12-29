"""Fetch every indicator whose source is WDI from the World Bank API, for Indonesia and the
comparator economies listed in data/indicators.json. Writes data/wdi_series.csv
(long format geo,indicator,freq,period,value). Failed or empty indicators keep their old values."""
import json
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pandas as pd

DATA = Path(__file__).resolve().parent.parent / "data"
COLS = ["geo", "indicator", "freq", "period", "value"]
URL = "https://api.worldbank.org/v2/country/{c}/indicator/{i}?format=json&per_page=20000&date=1950:2030"


def fetch(code, countries):
    """Rows for one indicator, or None if the API gave no data."""
    url, why = URL.format(c=";".join(countries), i=code), ""
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                js = json.load(r)
            if len(js) < 2:  # the API's own error message, e.g. a retired code: no point retrying
                why = str(js[0])[:150]
                break
            rows = [(x["countryiso3code"], code, "A", x["date"], x["value"]) for x in js[1] or [] if x["value"] is not None]
            if rows:
                return rows
            why = "no values"
            break
        except Exception as e:  # noqa: BLE001
            why = str(e)
            time.sleep(2 * (attempt + 1))
    print(f"{code}: kept old values ({why})")
    return None


def main():
    cfg = json.loads((DATA / "indicators.json").read_text())
    path = DATA / "wdi_series.csv"
    old = pd.read_csv(path, dtype={"period": str}) if path.exists() else pd.DataFrame(columns=COLS)
    codes = [s["id"] for s in cfg["indicators"] if s["source"] == "WDI"]
    with ThreadPoolExecutor(4) as pool:
        got = dict(zip(codes, pool.map(lambda c: fetch(c, cfg["comparators"]), codes)))
    parts = [old[old["indicator"] == c] if rows is None else pd.DataFrame(rows, columns=COLS) for c, rows in got.items()]
    out = pd.concat([p for p in parts if not p.empty], ignore_index=True)
    out.to_csv(path, index=False)
    print(f"Wrote {len(out)} rows for {out['indicator'].nunique()} of {len(codes)} indicators")
    if all(r is None for r in got.values()):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
