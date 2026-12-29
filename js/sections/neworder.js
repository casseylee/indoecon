import { topic, pts } from "../topic.js";
const PHASES = [{ start: 1966, end: 1973, label: "Stabilisation" }, { start: 1974, end: 1982, label: "Oil boom" }, { start: 1983, end: 1990, label: "Deregulation" }, { start: 1991, end: 1997, label: "Late boom" }];
export default {
  id: "neworder", title: "Guided economy & New Order", blurb: "From Sukarno's state control to Suharto's growth, 1949 to 1997",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "neworder", title: "The guided economy and the New Order",
      lede: "Sukarno put the state in charge of the economy and turned away from foreign capital. After the collapse of the mid-1960s, Suharto combined authoritarian rule with open trade and careful budgets, and the economy grew quickly for three decades.",
      points: ["<strong>Guided Democracy, 1959 to 1966.</strong> Dutch firms were nationalised, budget deficits were covered by printing money, and prices spiralled out of control.",
        "<strong>Stabilisation, 1966 to 1973.</strong> Economic advisers known as technocrats restored budget discipline, rescheduled debt and reopened the door to foreign investors.",
        "<strong>Oil boom, 1974 to 1982.</strong> Oil revenue paid for rural development and schools, and for state-led heavy industry.",
        "<strong>Deregulation, 1983 to 1990.</strong> When oil prices fell, devaluation and trade reform shifted growth to manufactured exports.",
        "<strong>Late boom, 1991 to 1997.</strong> Lightly supervised banks, foreign borrowing and favoured business groups left the economy exposed."],
      questions: ["Why did the guided economy fail?", "How much of New Order growth came from policy, and how much from oil and aid?", "Can growth of this kind be had without authoritarian rule?"],
      sections: [["a", "Collapse and stabilisation"], ["b", "Three decades of growth"], ["c", "What changed for people"]],
      reading: [["Booth, A. (2016). Economic Change in Modern Indonesia: Colonial and Post-Colonial Comparisons. Cambridge University Press."], ["Hill, H. (1996). The Indonesian Economy since 1966: Southeast Asia's Emerging Giant. Cambridge University Press."], ["Hill, H. (2000). The Indonesian Economy. Second edition. Cambridge University Press."], ["Thee, K.W. (2012). Indonesia's Economy since Independence. ISEAS."], ["Pepinsky, T. (2009). Economic Crises and the Breakdown of Authoritarian Regimes. Cambridge University Press."]] });
    const chart = (g, title, id, from, to, o = {}) => {
      const c = ctx.card(g, { title, subtitle: o.subtitle || ctx.ind[id].unit, note: `${o.note || ""} ${ctx.source([id])}`.trim(), wide: o.wide });
      ctx.lineChart(c, [{ name: "Indonesia", points: ctx.get(id).filter(p => p.x >= from && p.x <= to) }], { unit: ctx.ind[id].unit, bands: PHASES, events: ctx.eventMarks(), file: title.replace(/\W+/g, "_") });
    };
    chart(s.a, "Inflation, 1960 to 1975", "FP.CPI.TOTL.ZG", 1960, 1975, { wide: true });
    chart(s.b, "Economic growth in four phases", "NY.GDP.MKTP.KD.ZG", 1961, 1997, { wide: true, subtitle: "real GDP growth, % a year; shading marks phases of the New Order" });
    const oil = pts(await ctx.seasc("tp_external.csv"), "energy").filter(p => p.x <= 2000);
    const c = ctx.card(s.b, { title: "Real energy prices", subtitle: "index, 2010 = 100, adjusted for inflation", note: "Mostly oil. Source: World Bank commodity prices, via SEASC." });
    ctx.lineChart(c, [{ name: "Energy", points: oil }], { unit: "index", bands: PHASES, file: "energy_prices" });
    chart(s.b, "Fuels in exports", "TX.VAL.FUEL.ZS.UN", 1962, 1997);
    chart(s.b, "Manufactures in exports", "TX.VAL.MANF.ZS.UN", 1962, 1997);
    chart(s.b, "Investment", "NE.GDI.TOTL.ZS", 1960, 1997);
    chart(s.c, "Extreme poverty", "SI.POV.DDAY", 1984, 1997);
    chart(s.c, "Life expectancy", "SP.DYN.LE00.IN", 1960, 1997);
    chart(s.c, "Secondary school enrolment", "SE.SEC.ENRR", 1970, 1997);
    chart(s.c, "Cereal yield", "AG.YLD.CREL.KG", 1961, 1997);
  },
};
