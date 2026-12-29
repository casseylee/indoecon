import { topic, pts } from "../topic.js";
export default {
  id: "industry", title: "Manufacturing & digital economy", blurb: "Slower industrialisation, the rise of services and digital business",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "industry", title: "Manufacturing, services and the digital economy",
      lede: "Manufacturing drove growth before 1997. Its share of the economy has fallen since the early 2000s, while services and digital business have expanded. Whether that shift came too early is a central debate about Indonesia's future.",
      points: ["<strong>Slower industry.</strong> Manufacturing grew more slowly after the 1997–98 crisis, a pattern often called premature deindustrialisation.",
        "<strong>A changing mix.</strong> Basic metals have grown with investment in nickel processing, while labour-intensive industries such as textiles have lost ground.",
        "<strong>Services.</strong> They now provide about half of all jobs, but many are informal and low paid.",
        "<strong>Digital business.</strong> Online shopping, payments and ride-hailing have grown quickly, creating flexible work with little protection."],
      questions: ["Can services and digital business replace factories as a source of good jobs?", "Do local-content rules and export bans help industry move up?", "What would it take for more advanced manufacturing to grow?"],
      sections: [["a", "Manufacturing"], ["b", "Services and productivity"], ["c", "The digital economy"]],
      reading: [["Aswicahyono, H. and Hill, H. (2017). Indonesian industrialization and industrial policy: Catching up, slowing down, muddling through."], ["Asian Development Bank and Bappenas (2019). Policies to Support the Development of Indonesia's Manufacturing Sector during 2020–2024.", "https://www.adb.org/publications/policies-manufacturing-sector-indonesia-2020-2024"], ["Tijaja, J. and Faisal, M. (2014). Industrial Policy in Indonesia: A Global Value Chain Perspective. ADB.", "https://www.adb.org/sites/default/files/publication/110982/ewp-411.pdf"], ["Jurriëns, E. and Tapsell, R. (eds) (2017). Digital Indonesia: Connectivity and Divergence. ISEAS."], ["World Bank (2021). Beyond Unicorns: Harnessing Digital Technologies for Inclusion in Indonesia.", "https://www.worldbank.org/en/country/indonesia/publication/beyond-unicorns-harnessing-digital-technologies-for-inclusion-in-indonesia"], ["Google, Temasek and Bain (2024). e-Conomy SEA 2024.", "https://services.google.com/fh/files/misc/e_conomy_sea_2024_report.pdf"]] });
    const P = ["IDN", "THA", "VNM", "MYS"];
    ctx.line(s.a, { title: "Manufacturing in the economy", ids: ["NV.IND.MANF.ZS"], geos: P, wide: true, note: "Part of the drop around 2010 reflects a change of base year in the national accounts." });
    const sec = (await ctx.seasc("sector_growth.csv")).filter(r => r.country === "IDN");
    const span = [[1984, 1989], [1990, 1996], [2000, 2008], [2009, 2019], [2020, 2025]], ys = Math.max(...sec.map(r => +r.year));
    const avg = (k, [a, b]) => { const v = pts(sec, k).filter(p => p.x >= a && p.x <= b).map(p => p.value); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : null; };
    const c = ctx.card(s.a, { title: "What manufacturing added to growth", subtitle: "percentage points of GDP growth a year, period averages", note: "Leaves out the crisis years 1997–99. Source: World Bank WDI; computed by SEASC." });
    ctx.stackedBars(c, span.map(([a, b]) => `${a}–${String(Math.min(b, ys)).slice(2)}`), [["manufacturing", "Manufacturing"], ["services", "Services"]].map(([k, name]) => ({ name, values: span.map(q => avg(k, q)) })), { unit: "percentage points", file: "manufacturing_contribution" });
    ctx.line(s.a, { title: "Medium and high-tech manufacturing", ids: ["NV.MNF.TECH.ZS.UN"], geos: P });
    ctx.line(s.a, { title: "Manufactures in exports", ids: ["TX.VAL.MANF.ZS.UN"], geos: P });
    ctx.line(s.a, { title: "Jobs in industry", ids: ["SL.IND.EMPL.ZS"], geos: P, note: "Includes mining, construction and utilities." });
    ctx.line(s.b, { title: "Services in output and jobs", ids: ["NV.SRV.TOTL.ZS", "SL.SRV.EMPL.ZS"], names: ["Share of GDP", "Share of jobs"], subtitle: "%" });
    ctx.line(s.b, { title: "Relative productivity by sector", ids: ["SCT.RLP.AGR", "SCT.RLP.IND", "SCT.RLP.SRV"], names: ["Agriculture", "Industry", "Services"], note: "Each sector's share of output divided by its share of jobs." });
    ctx.line(s.c, { title: "Internet users", ids: ["IT.NET.USER.ZS"], geos: P, from: 1995 });
    ctx.line(s.c, { title: "Adults with a bank or mobile-money account", ids: ["FX.OWN.TOTL.ZS"], geos: P, note: "From a survey run about every three years." });
    ctx.line(s.c, { title: "ICT in service exports", ids: ["BX.GSR.CCIS.ZS"], geos: ["IDN", "THA", "MYS", "PHL"] });
  },
};
