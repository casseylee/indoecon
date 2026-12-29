"""Build data/series.csv, the file the site reads, and data/meta.json.

Inputs (any may be missing): data/wdi_series.csv, the SEASC files in data/seasc/, and
data/manual_series.csv (hand-entered series, kept on every rebuild)."""
import json
import math
from datetime import datetime, timezone
from pathlib import Path

import pandas as pd

DATA = Path(__file__).resolve().parent.parent / "data"
COLS = ["geo", "indicator", "freq", "period", "value"]


def yoy_from_logs(q):
    """hf_q.csv levels are 100 x log, seasonally adjusted: convert to % change on a year earlier."""
    lv = dict(zip(q["quarter"], q["level"]))
    out = []
    for p, v in lv.items():
        prev = lv.get(f"{int(p[:4]) - 1}{p[4:]}")
        if prev is not None and pd.notna(prev) and pd.notna(v):
            out.append((p, round(100 * (math.exp((v - prev) / 100) - 1), 3)))
    return out


def yoy_monthly(m):
    lv = dict(zip(m["period"], m["value"]))
    return [(p, round(100 * (v / lv[k] - 1), 3)) for p, v in lv.items()
            if (k := f"{int(p[:4]) - 1}{p[4:]}") in lv]


def seasc_series(cat):
    d = DATA / "seasc"
    if not (d / "series.csv").exists():
        return pd.DataFrame(columns=COLS)
    rows = []
    annual = pd.read_csv(d / "series.csv", dtype={"year": str})
    hf = pd.read_csv(d / "hf_q.csv")
    fx = pd.read_csv(d / "fx_monthly.csv", dtype={"period": str})
    for s in (s for s in cat["indicators"] if s["source"] == "SEASC"):
        if "series" not in s:
            a = annual[annual["indicator"] == s["id"]]
            rows += [(r.country, s["id"], "A", r.year, r.value) for r in a.itertuples()]
        elif s["freq"] == "Q":
            q = hf[(hf["country"] == "IDN") & (hf["series"] == s["series"])]
            rows += [("IDN", s["id"], "Q", p, v) for p, v in yoy_from_logs(q)]
        else:
            m = fx[(fx["country"] == "IDN") & (fx["series"] == s["series"])]
            pts = yoy_monthly(m) if s["id"].endswith("yoy_m") else list(zip(m["period"], m["value"]))
            rows += [("IDN", s["id"], "M", p, v) for p, v in pts]
    return pd.DataFrame(rows, columns=COLS)


def main():
    cat = json.loads((DATA / "indicators.json").read_text())
    parts = [seasc_series(cat)]
    for name in ["wdi_series.csv", "manual_series.csv"]:
        if (DATA / name).exists():
            parts.append(pd.read_csv(DATA / name, dtype={"period": str})[COLS])
    df = pd.concat([p for p in parts if not p.empty], ignore_index=True).dropna(subset=["value"])
    df = df.drop_duplicates(["geo", "indicator", "period"], keep="last").sort_values(["indicator", "geo", "period"])
    df.to_csv(DATA / "series.csv", index=False)
    missing = [s["id"] for s in cat["indicators"] if not ((df["indicator"] == s["id"]) & (df["geo"] == "IDN")).any()]
    (DATA / "meta.json").write_text(json.dumps({
        "last_refresh": datetime.now(timezone.utc).strftime("%Y-%m-%d"), "rows": len(df), "no_indonesian_data": missing,
        "latest_period": df[df["geo"] == "IDN"].groupby("indicator")["period"].max().to_dict()}, indent=1))
    print(f"series.csv: {len(df)} rows; no Indonesian data for {missing}")


if __name__ == "__main__":
    main()
