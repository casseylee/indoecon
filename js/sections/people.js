import { topic, pts } from "../topic.js";
export default {
  id: "people", title: "Inequality & human capital", blurb: "Poverty, inequality, jobs, education, health and ageing",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "people", title: "Inequality, poverty and human capital",
      lede: "Growth has lifted most Indonesians out of extreme poverty, but many households remain only just above the line. Better schooling, health and jobs will decide how far the young population can carry growth.",
      points: ["<strong>Poverty.</strong> It fell fast before 1997 and more slowly since the commodity boom ended. Many people who have left poverty could easily fall back.",
        "<strong>Inequality.</strong> It rose during the commodity boom, peaked around 2013 and has eased since. Survey-based measures probably miss much of the income at the very top.",
        "<strong>The middle class.</strong> Secure jobs are growing too slowly for the many households that hope to join it.",
        "<strong>Skills and health.</strong> Most children now attend secondary school, but learning lags behind and about one young child in five is stunted.",
        "<strong>Social protection.</strong> Cash and food programmes have expanded, though many poor households are still missed."],
      questions: ["Why did inequality rise while poverty fell?", "Is the middle class growing or shrinking?", "Can Indonesia raise skills before its population starts to age?"],
      sections: [["a", "Poverty and inequality"], ["b", "Work"], ["c", "Education and health"], ["d", "Population"]],
      reading: [["Hill, H. (2021). What's happened to poverty and inequality in Indonesia over half a century? Asian Development Review, 38(1).", "https://doi.org/10.1162/adev_a_00158"], ["Hill, H. and Negara, S.D. (eds) (2019). The Indonesian Economy in Transition. ISEAS."], ["World Bank (2019). Aspiring Indonesia: Expanding the Middle Class.", "https://www.worldbank.org/en/country/indonesia/publication/aspiring-indonesia-expanding-the-middle-class"], ["World Bank (2021). Pathways to Middle-Class Jobs in Indonesia.", "https://www.worldbank.org/en/country/indonesia/publication/pathways-to-middle-class-jobs-in-indonesia"], ["World Bank (2023). Indonesia Poverty Assessment: Pathways Towards Economic Security."]] });
    const P = ["IDN", "THA", "VNM", "PHL"];
    ctx.line(s.a, { title: "Poverty at three international lines", ids: ["SI.POV.DDAY", "SI.POV.LMIC", "SI.POV.UMIC"], names: ["US$3.00 a day", "US$4.20 a day", "US$8.30 a day"], wide: true, bands: true, note: "The gap between the lines shows how many people live just above extreme poverty." });
    ctx.line(s.a, { title: "Poverty, national line", ids: ["SI.POV.NAHC"], events: true, note: "The line has been revised over time." });
    ctx.line(s.a, { title: "Inequality", ids: ["SI.POV.GINI"], geos: P, note: "Based on surveys of spending or income, so levels are not fully comparable across economies." });
    ctx.line(s.a, { title: "Shares of the richest and poorest", ids: ["SI.DST.10TH.10", "SI.DST.FRST.20"], names: ["Richest 10%", "Poorest 20%"], bands: true });
    ctx.line(s.b, { title: "Unemployment", ids: ["SL.UEM.TOTL.ZS", "SL.UEM.1524.ZS"], names: ["All ages", "Aged 15 to 24"], subtitle: "% of the labour force (modelled ILO)", note: "Modelled estimates can differ from the official BPS rate." });
    ctx.line(s.b, { title: "Vulnerable employment", ids: ["SL.EMP.VULN.ZS"], geos: P, note: "People working for themselves or for their family without pay." });
    ctx.line(s.b, { title: "Women in the labour force", ids: ["SL.TLF.CACT.FE.ZS"], geos: P });
    ctx.line(s.c, { title: "School enrolment", ids: ["SE.SEC.ENRR", "SE.TER.ENRR"], names: ["Secondary", "Tertiary"] });
    ctx.line(s.c, { title: "Health spending, public and private", ids: ["SH.XPD.CHEX.GD.ZS"], geos: P });
    ctx.line(s.c, { title: "Child stunting", ids: ["SH.STA.STNT.ME.ZS"], geos: P });
    ctx.line(s.c, { title: "Life expectancy", ids: ["SP.DYN.LE00.IN"], geos: P });
    const proj = await ctx.seasc("wpp_projections.csv");
    for (const [id, title] of [["WPP.POP.1564.ZS", "Working-age share of the population"], ["WPP.TFR", "Births per woman"]]) {
      const c = ctx.card(s.d, { title, subtitle: ctx.ind[id].unit, note: "Source: UN World Population Prospects (medium variant), via SEASC." });
      ctx.lineChart(c, [{ name: "Estimate", points: ctx.get(id) }, { name: "Projection", points: pts(proj.filter(r => r.country === "IDN" && r.indicator === id), "value") }], { unit: ctx.ind[id].unit, zero: false, file: id });
    }
  },
};
