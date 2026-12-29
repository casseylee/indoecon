import { topic, link, pts } from "../topic.js";
export default {
  id: "resources", title: "Resources & downstreaming", blurb: "Oil, coal and nickel, export bans and industrial policy",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "resources", title: "Natural resources, energy and industrial policy",
      lede: "Indonesia has lived through booms in oil, coal and nickel. Its governments now use export bans to move from selling raw ore to processing it at home, a policy known as downstreaming.",
      points: ["<strong>Oil.</strong> High prices in the 1970s filled the budget. Output later declined and Indonesia now imports more oil than it exports.",
        "<strong>Resource nationalism.</strong> Since 2009 the state has claimed a larger role in mining through ownership rules, home processing and export bans.",
        "<strong>Nickel.</strong> After ore exports were banned in 2020, exports of processed nickel rose sharply, mostly from plants with Chinese investment.",
        "<strong>The trade-offs.</strong> New jobs and exports come with tax breaks, environmental damage, coal power and questions about who gains."],
      questions: ["Does downstreaming create lasting industry or depend on the ban?", "Who receives the gains: the state, local people or investors?", "Can the nickel policy work for other minerals?"],
      sections: [["n", "Nickel and downstreaming"], ["r", "Resources in the economy"], ["p", "Policies and plants", "coded from public sources, awaiting review"]],
      reading: [["Warburton, E. (2023). Resource Nationalism in Indonesia: Booms, Big Business, and the State. Cornell University Press."], ["Warburton, E. (2017). Resource nationalism in post-boom Indonesia: The new normal? Lowy Institute.", "https://www.lowyinstitute.org/publications/resource-nationalism-post-boom-indonesia-new-normal"], ["Camba, A. (2023). Downstream Industries: Indonesia's export ban on nickel. Phenomenal World.", "https://www.phenomenalworld.org/analysis/downstream-industries/"]] });
    const [mt, prod, pol, ev] = await Promise.all(["min_trade.csv", "min_production.json", "min_policy.json", "ev_plants.json"].map(ctx.seasc));
    const { n, r, p } = s, my = mt.filter(x => x.country === "IDN");
    const S = (item, col) => my.filter(x => x.item === item && x[col] !== "").map(x => ({ x: +x.year, label: x.year, value: +x[col] }));
    const mark = [{ x: 2014, title: "2014 · raw ore export ban" }, { x: 2017, title: "2017 · ban partly relaxed" }, { x: 2020, title: "2020 · nickel ore export ban" }];
    const c = ctx.card(n, { title: "From ore to metal: Indonesia's share of world nickel exports", subtitle: "% of world exports of each item, by value; dashed lines mark export rules", note: "Processed nickel is ferronickel, matte, hydroxide and metal; stainless steel is not included. Source: UN Comtrade; computed by SEASC.", wide: true });
    ctx.lineChart(c, [{ name: "Nickel ore", points: S("ni_ore", "xw") }, { name: "Processed nickel", points: S("ni_proc", "xw") }], { unit: "% of world exports", events: mark, eventTol: 0.6, file: "nickel_world_share" });
    const c2 = ctx.card(n, { title: "Processed nickel in Indonesia's exports", subtitle: "% of Indonesia's goods exports", note: "Source: UN Comtrade; computed by SEASC." });
    ctx.lineChart(c2, [{ name: "Processed nickel", points: S("ni_proc", "xs") }], { unit: "% of exports", events: mark, eventTol: 0.6, file: "nickel_export_share" });
    const rows = (prod?.minerals || []).filter(m => m.rows.IDN && m.world?.[1]).map(m => ({ name: m.label, value: 100 * m.rows.IDN[1] / m.world[1] })).sort((a, b) => b.value - a.value);
    const c3 = ctx.card(n, { title: "Indonesia's share of world output, 2025", subtitle: "% of world mine production (alumina: refinery production)", note: "Source: US Geological Survey, Mineral Commodity Summaries 2026 (estimates), via SEASC. Awaiting review." });
    ctx.barChart(c3, rows, { unit: "% of world output", file: "mineral_output_share" });

    ctx.line(r, { title: "Resource rents", ids: ["NY.GDP.PETR.RT.ZS", "NY.GDP.COAL.RT.ZS", "NY.GDP.MINR.RT.ZS"], names: ["Oil", "Coal", "Minerals"], events: true, wide: true, note: "Rent is the value of output minus its cost of extraction." });
    const px = ctx.card(r, { title: "Real commodity prices", subtitle: "index, 2010 = 100, adjusted for inflation", note: "Source: World Bank commodity prices, via SEASC." }), ext = await ctx.seasc("tp_external.csv");
    ctx.lineChart(px, [{ name: "Energy", points: pts(ext, "energy") }, { name: "Other commodities", points: pts(ext, "nonenergy") }], { unit: "index", file: "commodity_prices" });
    ctx.line(r, { title: "Fuel and metal exports", ids: ["TX.VAL.FUEL.ZS.UN", "TX.VAL.MMTL.ZS.UN"], names: ["Fuels", "Ores and metals"], bands: true });
    ctx.line(r, { title: "Electricity from coal", ids: ["EG.ELC.COAL.ZS"], geos: ["IDN", "VNM", "PHL", "THA"] });

    const m = (pol?.measures || []).filter(x => x.economies?.includes("IDN"));
    if (m.length) ctx.table(p, { title: "Recent mineral trade measures", note: `Compiled by SEASC, as of ${pol.asof}. Check the source before relying on a row.`, wide: true, head: ["Date", "Measure", "Status", "Source"], rows: m.map(x => [x.date, `<strong>${x.type}</strong> (${x.by}). ${x.what}`, x.status, link(x.url, x.source)]) });
    const e = (ev?.plants || []).filter(x => x.c === "IDN");
    if (e.length) ctx.table(p, { title: "Battery and electric car plants", note: `Compiled by SEASC, as of ${ev.asof || "its last update"}. Not a complete list; capacity is as announced.`, wide: true, head: ["Type", "Firm", "Place", "Capacity", "Status", "Source"], rows: e.map(x => [x.kind, x.firm, x.place, x.capacity || "", x.status, link(x.url, x.source)]) });
  },
};
