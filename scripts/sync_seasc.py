"""Copy the Indonesian (and ASEAN-peer) results of the SEASC observatory into data/seasc/.

SEASC (seasc.org, repo casseylee/scsea-dashboard) already computes break tests, turning points,
growth accounting, potential growth and trade structure for Southeast Asia. This site takes the
published outputs it uses and keeps Indonesia plus five peers, rather than recomputing them.

Source: raw files on GitHub, or a local checkout if SEASC_SRC is set (for testing).
A file that fails to download keeps its previous copy. Add a name to FILES to sync another file."""
import csv
import io
import json
import os
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "seasc"
RAW = "https://raw.githubusercontent.com/casseylee/scsea-dashboard/main/data/{f}"
KEEP = ["IDN", "MYS", "THA", "PHL", "VNM", "SGP"]
DROP = {"BRN", "KHM", "LAO", "MMR", "TLS"}
FILES = ["series.csv", "indicators.json", "breaks.json", "turning_points.json", "growth_accounting.csv",
         "sector_growth.csv", "demand_contrib.csv", "potential.csv", "trade_composition.csv",
         "trade_top_partners.csv", "ext_fdi.csv", "min_trade.csv", "min_production.json", "min_policy.json",
         "min_plants.json", "ev_plants.json", "wpp_projections.csv", "hf_q.csv", "fx_monthly.csv", "tp_external.csv", "disasters.json", "vdem_sea.csv"]


def read(f):
    src = os.environ.get("SEASC_SRC")
    if src:
        return (Path(src) / "data" / f).read_bytes()
    req = urllib.request.Request(RAW.format(f=f), headers={"User-Agent": "observatory-sync"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def filter_csv(raw):
    rows = list(csv.reader(io.StringIO(raw.decode("utf-8"))))
    head, body = rows[0], [r for r in rows[1:] if r]
    if "country" in head:
        i = head.index("country")
        body = [r for r in body if r[i] not in DROP]
    if not body:
        raise ValueError("no rows")
    return [head] + body


def keep(obj):
    """Drop dict entries keyed by, and list items about, economies outside KEEP."""
    if isinstance(obj, dict):
        return {k: keep(v) for k, v in obj.items() if k not in DROP}
    if isinstance(obj, list):
        return [keep(x) for x in obj if not (isinstance(x, dict) and x.get("country") in DROP)]
    return obj


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    done, failed = [], []
    for f in FILES:
        try:
            if f.endswith(".csv"):
                buf = io.StringIO()
                csv.writer(buf, lineterminator="\n").writerows(filter_csv(read(f)))
                text = buf.getvalue()
            else:
                text = json.dumps(keep(json.loads(read(f))), separators=(",", ":"), ensure_ascii=False, allow_nan=False)
            (OUT / f).write_text(text, encoding="utf-8")
            done.append(f)
        except Exception as e:  # noqa: BLE001
            failed.append(f"{f}: {e}")
    if done:
        (OUT / "meta.json").write_text(json.dumps({"synced": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                                                   "economies": KEEP, "files": done, "failed": failed}, indent=1))
    print(f"synced {len(done)} files; failed: {failed}")
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
