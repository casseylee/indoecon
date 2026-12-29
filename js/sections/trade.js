const LALL = { PP: "Primary products", RB: "Resource-based", LT: "Low technology", MT: "Medium technology", HT: "High technology", OT: "Other" };
const FDI = { USA: "United States", JPN: "Japan", CHN: "China", HKG: "Hong Kong", KOR: "Korea", SGP: "Singapore", MYS: "Malaysia", EU: "European Union", GBR: "United Kingdom", AUS: "Australia", IND: "India", TWN: "Taiwan", ASEAN: "ASEAN" };
export default {
  id: "trade", title: "Trade & investment",
  async render(main, ctx) {
    main.innerHTML = `<h2 class="h">Trade & investment</h2><p class="lede">What Indonesia sells to the world, with whom it trades, and who invests in it.</p><div class="grid" id="g"></div>`;
    const g = main.querySelector("#g");
    const [comp, top, fdi] = await Promise.all(["trade_composition.csv", "trade_top_partners.csv", "ext_fdi.csv"].map(ctx.seasc));
    const c = ctx.card(g, { title: "Exports by technology content", subtitle: "% of merchandise exports (Lall classification)", note: "Source: UN Comtrade; computed by SEASC.", wide: true });
    ctx.lineChart(c, Object.entries(LALL).map(([k, name]) => ({ name, points: comp.filter(r => r.country === "IDN" && r.group === k).map(r => ({ x: +r.year, label: r.year, value: +r.share })) })), { unit: "% of exports", events: ctx.eventMarks(), file: "exports_by_technology" });
    ctx.line(g, { title: "Where exports go", ids: ["TRD.X.CHN", "TRD.X.USA", "TRD.X.ASEAN"], names: ["China", "United States", "Rest of ASEAN"] });
    ctx.line(g, { title: "Where imports come from", ids: ["TRD.M.CHN", "TRD.M.USA", "TRD.M.ASEAN"], names: ["China", "United States", "Rest of ASEAN"] });
    const my = top.filter(r => r.country === "IDN");
    if (my.length) {
      const y = Math.max(...my.map(r => +r.year)), t = f => my.filter(r => +r.year === y && r.flow === f).sort((a, b) => a.rank - b.rank), X = t("X"), M = t("M");
      ctx.table(g, { title: `Top trading partners, ${y}`, subtitle: "% of merchandise exports and imports", note: "Source: UN Comtrade; computed by SEASC.", head: ["Export market", "%", "Import source", "%"],
        rows: X.map((r, i) => [r.partner, ctx.fmt(+r.share), M[i]?.partner || "", M[i] ? ctx.fmt(+M[i].share) : ""]) });
    }
    ctx.line(g, { title: "Trade openness", ids: ["NE.TRD.GNFS.ZS"], geos: ["IDN", "THA", "PHL", "IND"] });
    ctx.line(g, { title: "Manufactured exports", ids: ["TX.VAL.MANF.ZS.UN"], geos: ["IDN", "THA", "VNM", "PHL"] });
    ctx.line(g, { title: "Export concentration", ids: ["TRD.HHI"], events: true, note: "Higher means exports are concentrated in fewer products." });
    ctx.line(g, { title: "Foreign direct investment", ids: ["BX.KLT.DINV.WD.GD.ZS"], geos: ["IDN", "THA", "VNM", "PHL"], subtitle: "net inflows, % of GDP", from: 1980 });
    const inv = fdi.filter(r => r.country === "IDN" && FDI[r.source]);
    if (inv.length) {
      const y = Math.max(...inv.map(r => +r.year));
      const f = ctx.card(g, { title: `Who has invested in Indonesia, ${y}`, subtitle: "% of the stock of inward direct investment, selected sources", note: "Source: IMF Direct Investment Positions, via SEASC. Records the immediate investor, so funds routed through a hub count as the hub's." });
      ctx.barChart(f, inv.filter(r => +r.year === y).map(r => ({ name: FDI[r.source], value: +r.share })).sort((a, b) => b.value - a.value), { unit: "% of stock", file: "fdi_sources" });
    }
  },
};
