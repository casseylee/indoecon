export default {
  id: "longrun", title: "Long-run change",
  async render(main, ctx) {
    main.innerHTML = `<h2 class="h">Long-run change</h2>
      <p class="lede">How the structure of the Indonesian economy has shifted. Shading marks political eras; vertical lines mark major events (hover for details).</p>
      <div class="grid" id="g"></div>
      <h2 class="h">Structural breaks <small>where the trend of each series changed</small></h2><div id="hm"></div><div class="panel" id="ex"></div>
      <h2 class="h">Speed of change <small>Indonesia against its region</small></h2><div class="grid" id="sp"></div>`;
    const g = main.querySelector("#g");
    ctx.line(g, { title: "Output by sector", ids: ["NV.AGR.TOTL.ZS", "NV.IND.TOTL.ZS", "NV.IND.MANF.ZS", "NV.SRV.TOTL.ZS"], names: ["Agriculture", "Industry", "Manufacturing", "Services"], bands: true, events: true, wide: true, note: "Industry includes mining, manufacturing, utilities and construction; manufacturing is also shown separately." });
    ctx.line(g, { title: "Jobs by sector", ids: ["SL.AGR.EMPL.ZS", "SL.IND.EMPL.ZS", "SL.SRV.EMPL.ZS"], names: ["Agriculture", "Industry", "Services"], bands: true });
    ctx.line(g, { title: "Manufacturing: Indonesia and peers", ids: ["NV.IND.MANF.ZS"], geos: ["IDN", "THA", "VNM", "MYS"] });
    ctx.line(g, { title: "Urbanisation", ids: ["SP.URB.TOTL.IN.ZS"], geos: ["IDN", "THA", "VNM", "PHL"] });
    ctx.line(g, { title: "Output per worker", ids: ["SL.GDP.PCAP.EM.KD"], geos: ["IDN", "THA", "VNM", "PHL"] });

    const [br, cat, tp, all] = await Promise.all(["breaks.json", "indicators.json", "turning_points.json", "series.csv"].map(ctx.seasc));
    const hm = main.querySelector("#hm");
    if (!br || !cat) { hm.innerHTML = `<p class="empty">Break tests are not available.</p>`; return; }
    const info = Object.fromEntries(cat.indicators.map(i => [i.id, i]));
    const tested = br.results.filter(r => r.country === "IDN" && r.bp?.breaks?.length && info[r.indicator]);
    const res = tested.filter(r => r.bp.significant).sort((a, b) => info[a.indicator].name.localeCompare(info[b.indicator].name));
    const cells = Object.fromEntries(res.map(r => [r.indicator, Object.fromEntries(r.bp.breaks.map(y => [y, 2]))]));
    const y0 = Math.min(...res.map(r => r.first)), y1 = Math.max(...res.map(r => r.last));
    const show = id => {
      const r = res.find(x => x.indicator === id), ex = main.querySelector("#ex");
      ex.innerHTML = "";
      const c = ctx.card(ex, { title: info[id].name, subtitle: `${info[id].unit}; dashed lines mark breaks`, note: `Source: ${info[id].source}; break tests by SEASC.`, wide: true });
      const pts = all.filter(s => s.country === "IDN" && s.indicator === id).map(s => ({ x: +s.year, label: s.year, value: +s.value }));
      ctx.lineChart(c, [{ name: "Indonesia", points: pts }], { unit: info[id].unit, events: r.bp.breaks.map(y => ({ x: y, title: `${y} · trend break` })), eventTol: 0.6, file: id });
    };
    const c = ctx.card(hm, { title: "Structural breaks in Indonesian indicators", subtitle: `${res.length} of ${tested.length} indicators with a candidate break have a significant one (Bai–Perron test, 5% level). Click a row to see the series.`, note: "Break tests are automated flags, not findings. Analysis: SEASC.", wide: true });
    ctx.heatmap(c, res.map(r => ({ id: r.indicator, name: info[r.indicator].name, first: r.first, last: r.last })), Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i), cells,
      { marks: Object.entries(br.known_dates).map(([y, t]) => ({ year: +y, title: `${y} · ${t}` })), onClick: r => show(r.id), file: "indonesia_structural_breaks" });
    if (res.length) show(cells["NV.IND.MANF.ZS"] ? "NV.IND.MANF.ZS" : res[0].indicator);

    const sc = tp?.speed_country?.IDN;
    if (sc) {
      const sp = main.querySelector("#sp");
      const c1 = ctx.card(sp, { title: "How fast Indonesia changes, by area", subtitle: "time taken relative to the regional median; below 1 = faster than the region", note: "Analysis: SEASC." });
      ctx.barChart(c1, Object.entries(sc.groups).map(([name, value]) => ({ name, value })).sort((a, b) => a.value - b.value), { unit: "× regional time", file: "speed_by_area" });
      ctx.table(sp, { title: "Fastest and slowest movers", subtitle: "years to move one regional standard deviation", note: "Analysis: SEASC.", head: ["", "Indicator", "Indonesia", "Region"],
        rows: [["Faster", sc.faster], ["Slower", sc.slower]].flatMap(([l, a]) => a.map(x => [l, info[x[0]]?.name || x[0], x[1], x[2]])) });
    }
  },
};
