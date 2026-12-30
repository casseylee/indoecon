const SPANS = [[1961, 1969], [1970, 1979], [1980, 1989], [1990, 1996], [1997, 1999], [2000, 2008], [2009, 2019], [2020, 2025]];
const lab = ([a, b]) => `${a}–${String(b).slice(2)}`;
const mean = v => v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
const avg = (rows, col, [a, b]) => mean(rows.filter(r => +r.year >= a && +r.year <= b && r[col] !== "").map(r => +r[col]));

export default {
  id: "growth", title: "Growth", blurb: "Where growth comes from and how fast it could be",
  async render(main, ctx) {
    main.innerHTML = `<h2 class="h">Growth & productivity</h2>
      <p class="lede">Where Indonesia's growth has come from, how it compares with its neighbours, and how fast it could grow over the next decade.</p><div class="grid" id="g"></div>
      <h2 class="h">Sources of growth</h2><div class="grid" id="ga"></div>
      <h2 class="h">Potential growth to 2035 <small>illustrative scenarios, not forecasts</small></h2><div class="grid" id="pg"></div>`;
    const g = main.querySelector("#g"), ga = main.querySelector("#ga"), pg = main.querySelector("#pg");
    const [tp, acc, sec, dem, pot] = await Promise.all(["turning_points.json", "growth_accounting.csv", "sector_growth.csv", "demand_contrib.csv", "potential.csv"].map(ctx.seasc));
    const idn = a => a.filter(r => r.country === "IDN");
    const turns = (tp?.turning || []).filter(t => t.country === "IDN");
    const c1 = ctx.card(g, { title: "Real GDP growth and its turning points", subtitle: "% a year; dashed lines mark lasting shifts in average growth (hover)", note: "Source: World Bank WDI. Turning points identified by SEASC.", wide: true });
    ctx.lineChart(c1, [{ name: "Indonesia", points: ctx.get("NY.GDP.MKTP.KD.ZG") }], { unit: "%", bands: ctx.bands(), events: turns.map(t => ({ x: t.year, title: `${t.year} · average growth moved from ${t.pre}% to ${t.post}%` })), eventTol: 0.6, file: "gdp_turning_points" });
    ctx.line(g, { title: "GDP per capita", ids: ["NY.GDP.PCAP.KD"], geos: ["IDN", "THA", "VNM", "IND"] });
    ctx.line(g, { title: "Investment and saving", ids: ["NE.GDI.TOTL.ZS", "NY.GNS.ICTR.ZS"], names: ["Investment", "National saving"], bands: true });

    const stack = (rows, title, cols, note, wide) => {
      const spans = SPANS.filter(s => rows.some(r => +r.year >= s[0] && +r.year <= s[1]));
      const ys = rows.map(r => +r.year), lo = Math.min(...ys), hi = Math.max(...ys);
      const names = spans.map(([a, b]) => lab([Math.max(a, lo), Math.min(b, hi)]));
      const c = ctx.card(ga, { title, subtitle: "contributions to real GDP growth, percentage points a year, period averages", note, wide });
      if (!rows.length) return ctx.empty(c);
      ctx.stackedBars(c, names, cols.map(([k, name]) => ({ name, values: spans.map(s => avg(rows, k, s)) })), { total: { name: "GDP growth", values: spans.map(s => avg(rows, "gdp_growth", s)) }, unit: "percentage points", file: title.replace(/\W+/g, "_") });
    };
    stack(idn(sec), "By sector", [["agriculture", "Agriculture"], ["manufacturing", "Manufacturing"], ["other_industry", "Other industry"], ["services", "Services"]], "Source: World Bank WDI; computed by SEASC. A small residual is not shown.", true);
    stack(idn(acc), "By input: capital, labour and productivity", [["capital", "Capital"], ["labour_hours", "Labour"], ["human_capital", "Human capital"], ["tfp", "Productivity (TFP)"]], "Source: Penn World Table 11.0; computed by SEASC. Labour is persons employed.");
    // Before 2011 the World Bank's constant-price investment series for Indonesia is erratic (residuals of up to 140 points; 93 as late as 2003).
    stack(idn(dem).filter(r => +r.year >= 2011), "By demand: who bought the extra output", [["consumption", "Household consumption"], ["government", "Government consumption"], ["investment", "Investment"], ["net_exports", "Net exports"]], "Source: World Bank WDI; computed by SEASC. Residual not shown. Starts in 2011 because the real investment series before then is unreliable.");

    const p = idn(pot), names = { baseline: "Baseline", reform: "Reform", targeted: "Targeted reform", downside: "Downside" };
    const c = ctx.card(pg, { title: "Potential growth by scenario", subtitle: "% a year", note: "Supply-side scenarios computed by SEASC. They show what follows from stated assumptions and are not forecasts.", wide: true });
    ctx.lineChart(c, [{ name: "Actual growth", color: "var(--text2)", points: ctx.get("NY.GDP.MKTP.KD.ZG").filter(q => q.x >= 2000) },
      ...Object.entries(names).map(([s, name], i) => ({ name, color: `var(--s${[1, 3, 7, 2][i]})`, points: p.filter(r => r.scenario === s).map(r => ({ x: +r.year, label: r.year, value: +r.potential_growth })) }))], { unit: "%", file: "potential_growth_indonesia" });
  },
};
