export default {
  id: "current", title: "Current conditions", blurb: "Output, prices, trade, credit and the rupiah this year",
  render(main, ctx) {
    main.innerHTML = `<h2 class="h">Current conditions</h2>
      <p class="lede">Quarterly and monthly indicators of activity, prices, trade, credit and the rupiah. Growth rates compare with the same period a year earlier.</p><div class="grid" id="g"></div>`;
    const g = main.querySelector("#g"), sa = "Computed from seasonally adjusted data, so it can differ slightly from the official rate.";
    ctx.line(g, { title: "Real GDP growth", ids: ["gdp_yoy_q"], events: true, wide: true, note: sa });
    ctx.line(g, { title: "Inflation", ids: ["cpi_yoy_m"], events: true, from: 2003 });
    ctx.line(g, { title: "Rupiah per US dollar", ids: ["usd_m"], events: true, from: 1995, note: "A rise means a weaker rupiah." });
    ctx.line(g, { title: "Goods exports and imports", ids: ["exports_yoy_q", "imports_yoy_q"], names: ["Exports", "Imports"], from: 2005, note: "In US dollars. " + sa });
    ctx.line(g, { title: "Private credit", ids: ["credit_yoy_q"], events: true, from: 2002, note: sa });
  },
};
