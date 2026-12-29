import { topic } from "../topic.js";
export default {
  id: "crisis", title: "Crisis & reform", blurb: "The 1997–98 collapse, the fall of Suharto and the reforms that followed",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "crisis", title: "Crisis and reform: 1997–98 and after",
      lede: "A currency crisis that began in Thailand became a banking crisis, then a social and political one. Indonesia was hit harder than its neighbours, and the crisis ended Suharto's 32-year rule.",
      points: ["<strong>Before the crisis.</strong> Companies had borrowed heavily in dollars, often short term and without protection against a weaker rupiah, and bank supervision was weak.",
        "<strong>From currency to banks.</strong> The rupiah was floated in August 1997. Closing 16 banks in November without a full deposit guarantee set off runs on others.",
        "<strong>From economy to politics.</strong> Output fell by 13% in 1998, prices soared and protest spread. Suharto resigned on 21 May 1998.",
        "<strong>The reforms.</strong> Free elections, constitutional change, an independent central bank, decentralisation, an anti-corruption commission and limits on public debt."],
      questions: ["Why did the same shock bring down the government in Indonesia but not in Malaysia?", "Did the IMF programme calm the panic or deepen it?", "Did the reforms change who holds power, or only reorganise it?"],
      sections: [["a", "The shock"], ["b", "The damage"], ["c", "The recovery"]],
      reading: [["Hill, H. (1999). The Indonesian Economy in Crisis: Causes, Consequences and Lessons. ISEAS."], ["Radelet, S. and Sachs, J. (1998). The East Asian financial crisis. Brookings Papers on Economic Activity, 1998(1)."], ["IMF Independent Evaluation Office (2003). The IMF and Recent Capital Account Crises: Indonesia, Korea, Brazil."], ["Pepinsky, T. (2009). Economic Crises and the Breakdown of Authoritarian Regimes. Cambridge University Press."], ["Aspinall, E. (2005). Opposing Suharto: Compromise, Resistance, and Regime Change in Indonesia. Stanford University Press."], ["Robison, R. and Hadiz, V. (2004). Reorganising Power in Indonesia. RoutledgeCurzon."]] });
    const fx = (await ctx.seasc("fx_monthly.csv")).filter(r => r.series === "usd" && r.period >= "1997-01" && r.period <= "2000-12");
    const c = ctx.card(s.a, { title: "Four currencies against the US dollar", subtitle: "value in US dollars, June 1997 = 100; a fall means a weaker currency", note: "Monthly averages. Source: BIS, via SEASC.", wide: true });
    ctx.lineChart(c, ["IDN", "THA", "MYS", "PHL"].map(g => { const a = fx.filter(r => r.country === g), b = a.find(r => r.period === "1997-06"); return { name: ctx.NAMES[g], points: b ? a.map(r => ({ x: +r.period.slice(0, 4) + (+r.period.slice(5) - 1) / 12, label: r.period, value: 100 * b.value / r.value })) : [] }; }), { unit: "June 1997 = 100", zero: true, file: "asian_crisis_currencies" });
    ctx.line(s.a, { title: "Inflation, month by month", ids: ["cpi_yoy_m"], from: 1996, to: 2000 });
    ctx.line(s.a, { title: "External debt", ids: ["DT.DOD.DECT.GN.ZS"], from: 1990, to: 2005, note: "The weaker rupiah raised the value of dollar debts." });
    ctx.line(s.b, { title: "Economic growth in four economies", ids: ["NY.GDP.MKTP.KD.ZG"], geos: ["IDN", "THA", "MYS", "PHL"], from: 1993, to: 2004, wide: true });
    ctx.line(s.b, { title: "Poverty, national line", ids: ["SI.POV.NAHC"], from: 1996, to: 2010, note: "The poverty line was revised in 1998, so 1996 is not fully comparable." });
    ctx.line(s.b, { title: "Investment", ids: ["NE.GDI.TOTL.ZS"], from: 1990, to: 2010 });
    ctx.line(s.c, { title: "Government debt", ids: ["IMF.GGXWDG_NGDP"], from: 2000, to: 2019, note: "The state took on the cost of rescuing the banks, then reduced its debt over a decade." });
    ctx.line(s.c, { title: "GDP per person", ids: ["NY.GDP.PCAP.KD"], geos: ["IDN", "THA", "MYS", "PHL"], from: 1990, to: 2010 });
  },
};
