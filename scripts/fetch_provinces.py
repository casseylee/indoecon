"""Provincial data and local-government finance from the World Bank's Indonesia Database for Policy
and Economic Research (INDO-DAPOER, API source 45). The database stopped being updated in 2022 and most
series end between 2018 and 2020, so this runs by hand, not in the weekly workflow.

Writes data/provinces.csv (province,indicator,year,value) and data/regional_finance.csv
(level,item,year,value,governments), where level is province or district and value is in trillion rupiah."""
import csv
import json
import urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"
URL = "https://api.worldbank.org/v2/country/all/indicator/{i}?source=45&format=json&per_page=30000"
PROV = {"SI.POV.NAPR.ZS": "poverty", "IDX.HDI.REV": "hdi", "SP.POP.TOTL": "population",
        "NA.GDP.INC.OG.SNA08.CR": "gdp_m_rp", "HOU.ELC.ACSN.ZS": "electricity"}
FIN = {"REV.TOTL.CR": "total", "REV.DAU.CR": "dau", "REV.DAK.CR": "dak", "REV.OSRV.CR": "own",
       "REV.RV.SHR.CR": "sharing", "REV.OTHR.CR": "other"}
NAMES = {"Nanggroe Aceh Darussalam": "Aceh", "DI Yogyakarta": "Yogyakarta", "DKI Jakarta": "Jakarta",
         "Kepulauan Bangka-Belitung": "Bangka Belitung Islands", "Kepulauan Riau": "Riau Islands",
         "Nusa Tenggara Barat": "West Nusa Tenggara", "Nusa Tenggara Timur": "East Nusa Tenggara",
         "Papua Barat": "West Papua", "Maluku Utara": "North Maluku"}
SIDE = {"Barat": "West", "Timur": "East", "Tengah": "Central", "Utara": "North", "Selatan": "South", "Tenggara": "Southeast"}
ISLAND = {"Jawa": "Java", "Sumatera": "Sumatra"}


def english(n):
    n = n.replace(", Prop.", "").strip()
    if n in NAMES:
        return NAMES[n]
    a = n.split()
    return f"{SIDE[a[1]]} {ISLAND.get(a[0], a[0])}" if len(a) == 2 and a[1] in SIDE else n


def fetch(code):
    with urllib.request.urlopen(URL.format(i=code), timeout=60) as r:
        js = json.load(r)
    if js[0]["pages"] != 1:
        raise RuntimeError(f"{code}: more than one page")
    return [(x["country"]["value"], int(x["date"]), x["value"]) for x in js[1] if x["value"] is not None]


def main():
    codes = [*PROV, *FIN]
    with ThreadPoolExecutor(4) as pool:
        got = dict(zip(codes, pool.map(fetch, codes)))
    with open(DATA / "provinces.csv", "w", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["province", "indicator", "year", "value"])
        for c, name in PROV.items():
            w.writerows(sorted([english(p), name, y, v] for p, y, v in got[c] if p.endswith("Prop.")))
        # range of poverty rates across districts, latest year
        d = [(p, y, v) for p, y, v in got["SI.POV.NAPR.ZS"] if not p.endswith("Prop.")]
        last = max(y for _, y, _ in d)
        vals = [v for _, y, v in d if y == last]
        w.writerows([["(districts)", "poverty_min", last, min(vals)], ["(districts)", "poverty_max", last, max(vals)]])
    tot, n = defaultdict(float), defaultdict(int)
    for c, item in FIN.items():
        for p, y, v in got[c]:
            k = ("province" if p.endswith("Prop.") else "district", item, y)
            tot[k] += v / 1e12
            n[k] += 1
    with open(DATA / "regional_finance.csv", "w", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["level", "item", "year", "value", "governments"])
        w.writerows([*k, round(tot[k], 3), n[k]] for k in sorted(tot))


if __name__ == "__main__":
    main()
