import { topic } from "../topic.js";
const JAVA = ["Jakarta", "Banten", "West Java", "Central Java", "Yogyakarta", "East Java"];
const ISLES = { Sumatra: ["Aceh", "North Sumatra", "West Sumatra", "Riau", "Riau Islands", "Jambi", "South Sumatra", "Bangka Belitung Islands", "Bengkulu", "Lampung"], Kalimantan: ["West Kalimantan", "Central Kalimantan", "South Kalimantan", "East Kalimantan", "North Kalimantan"], Sulawesi: ["North Sulawesi", "Gorontalo", "Central Sulawesi", "West Sulawesi", "South Sulawesi", "Southeast Sulawesi"], "Bali and Nusa Tenggara": ["Bali", "West Nusa Tenggara", "East Nusa Tenggara"], "Maluku and Papua": ["Maluku", "North Maluku", "West Papua", "Papua"] };
export default {
  id: "colonial", title: "Colonial legacy", blurb: "Trade monopolies, plantations and the economy inherited in 1949",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "colonial", title: "Colonial legacy and the foundations of the economy",
      lede: "Dutch rule tied the archipelago to world markets for spices, sugar, coffee, rubber, tin and oil. It left behind an export economy, a centralised administration and wide gaps between Java and the other islands.",
      points: ["<strong>Company rule, 1602 to 1799.</strong> The Dutch East India Company (VOC) built a trading monopoly around Batavia and the spice islands.",
        "<strong>Cultivation System, 1830 to 1870.</strong> Villages on Java had to give land and labour to export crops, and the profits went to the Dutch treasury.",
        "<strong>Private enterprise, from 1870.</strong> Plantations, mines and oil fields grew as export enclaves beside small-scale farming.",
        "<strong>Late reforms, from 1901.</strong> The Ethical Policy brought irrigation and some schools, but few Indonesians could read by 1930.",
        "<strong>What lasted.</strong> Dutch companies taken over after independence became the core of today's state enterprises, and the colonial central bank became Bank Indonesia."],
      questions: ["How did colonial rule shape what Indonesia produced and for whom?", "Which institutions from that period survive?", "Do they still affect inequality between regions?"],
      sections: [["g", "Two centuries of income"], ["j", "A lasting pattern: the weight of Java"]],
      reading: [["Booth, A. (1998). The Indonesian Economy in the Nineteenth and Twentieth Centuries: A History of Missed Opportunities. Macmillan."], ["Booth, A. (2016). Economic Change in Modern Indonesia: Colonial and Post-Colonial Comparisons. Cambridge University Press."], ["Dick, H. et al. (2002). The Emergence of a National Economy: An Economic History of Indonesia, 1800–2000."], ["Lindblad, J.T. (2008). Bridges to New Business: The Economic Decolonization of Indonesia."], ["Thee, K.W. (2012). Indonesia's Economy since Independence. ISEAS."], ["Vickers, A. (2013). A History of Modern Indonesia. Cambridge University Press."]] });
    ctx.line(s.g, { title: "Income per person, 1815 to 1965", ids: ["MPD.GDPPC"], to: 1965, bands: true, wide: true, note: "Historical estimates with wide margins of error. Gaps are years without an estimate." });
    ctx.line(s.g, { title: "Indonesia and other Asian economies", ids: ["MPD.GDPPC"], geos: ["IDN", "THA", "PHL", "JPN"], from: 1870, to: 1965 });
    const nl = new Map(ctx.get("MPD.GDPPC", "NLD").map(p => [p.x, p.value]));
    const c = ctx.card(s.g, { title: "Income compared with the Netherlands", subtitle: "Indonesian income per person, % of the Dutch level", note: ctx.source(["MPD.GDPPC"]) });
    ctx.lineChart(c, [{ name: "Indonesia", points: ctx.get("MPD.GDPPC").filter(p => nl.has(p.x)).map(p => ({ ...p, value: 100 * p.value / nl.get(p.x) })) }], { unit: "% of the Dutch level", bands: ctx.bands(), file: "income_vs_netherlands" });
    const pv = await ctx.csv("provinces.csv"), y = String(Math.max(...pv.filter(r => r.indicator === "gdp_m_rp").map(r => +r.year)));
    for (const [ind, title] of [["gdp_m_rp", "Share of output"], ["population", "Share of population"]]) {
      const rows = pv.filter(r => r.indicator === ind && r.year === y), tot = rows.reduce((a, r) => a + +r.value, 0);
      const b = ctx.card(s.j, { title: `${title} by island group, ${y}`, subtitle: "% of the national total", note: "Source: BPS, via World Bank INDO-DAPOER. Latest year in that database." });
      ctx.barChart(b, Object.entries({ Java: JAVA, ...ISLES }).map(([name, l]) => ({ name, highlight: name === "Java", value: 100 * rows.filter(r => l.includes(r.province)).reduce((a, r) => a + +r.value, 0) / tot })), { unit: "%", file: "islands_" + ind });
    }
  },
};
