export default {
  id: "people", title: "People",
  async render(main, ctx) {
    main.innerHTML = `<h2 class="h">People: poverty, inequality, work and demography</h2>
      <p class="lede">Who shares in growth, how people work and learn, and how the population is ageing.</p><div class="grid" id="g"></div>`;
    const g = main.querySelector("#g"), P4 = ["IDN", "THA", "VNM", "PHL"];
    ctx.line(g, { title: "Poverty", ids: ["SI.POV.NAHC"], events: true, note: "National poverty line, which has been revised over time." });
    ctx.line(g, { title: "Inequality", ids: ["SI.POV.GINI"], geos: P4, note: "Based on household spending or income surveys, so levels are not fully comparable across economies." });
    ctx.line(g, { title: "Unemployment", ids: ["SL.UEM.TOTL.ZS"], geos: P4 });
    ctx.line(g, { title: "Women in the labour force", ids: ["SL.TLF.CACT.FE.ZS"], geos: P4 });
    ctx.line(g, { title: "School enrolment", ids: ["SE.SEC.ENRR", "SE.TER.ENRR"], names: ["Secondary", "Tertiary"] });
    ctx.line(g, { title: "Child stunting", ids: ["SH.STA.STNT.ME.ZS"], geos: P4 });
    const proj = await ctx.seasc("wpp_projections.csv");
    for (const [id, title] of [["WPP.POP.1564.ZS", "Working-age share of the population"], ["WPP.TFR", "Births per woman"]]) {
      const c = ctx.card(g, { title, subtitle: ctx.ind[id].unit, note: "Source: UN World Population Prospects (medium variant), via SEASC." });
      ctx.lineChart(c, [{ name: "Estimate", points: ctx.get(id) }, { name: "Projection", points: proj.filter(r => r.country === "IDN" && r.indicator === id).map(r => ({ x: +r.year, label: r.year, value: +r.value })) }], { unit: ctx.ind[id].unit, zero: false, file: id });
    }
  },
};
