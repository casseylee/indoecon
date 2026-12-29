import { topic, link } from "../topic.js";
export default {
  id: "macro", title: "Macro & fiscal policy", blurb: "Inflation, the rupiah, budgets and debt since the crisis",
  render(main, ctx) {
    const s = topic(main, ctx, { id: "macro", title: "Macroeconomic management and fiscal policy",
      lede: "After 1998 Indonesia built three anchors for its economy: legal limits on deficits and debt, an independent central bank, and a floating rupiah backed by reserves. New spending plans, weak tax revenue and pressure on the rupiah are now testing them.",
      points: ["<strong>Budget rules.</strong> The deficit may not exceed 3% of GDP, nor public debt 60%. The deficit limit was suspended only for the pandemic, from 2020 to 2022.",
        "<strong>Monetary policy.</strong> Bank Indonesia became independent in 1999 and has targeted inflation since 2005. A 2026 law added jobs and growth to its mandate.",
        "<strong>Weak revenue.</strong> Tax revenue was about 9.3% of GDP in 2025, so each new programme competes for limited money.",
        "<strong>State enterprises.</strong> They financed much of the infrastructure built under President Widodo. Since 2025 they sit under Danantara, which now receives dividends that used to go to the budget."],
      questions: ["Are the rules made after 1998 strong enough for today's pressures?", "How can Indonesia raise more tax?", "Are state enterprises a tool for development or a way to spend outside the budget?"],
      sections: [["a", "Prices and the rupiah"], ["b", "The budget and public debt"], ["c", "External position and credit"]],
      reading: [["Breuer, L., Guajardo, J. and Kinda, T. (eds) (2018). Realizing Indonesia's Economic Potential. IMF."], ["Sri Mulyani et al. (eds) (2022). Keeping Indonesia Safe from the COVID-19 Pandemic. ISEAS."], ["World Bank (2020). Indonesia Public Expenditure Review: Spending for Better Results.", "https://www.worldbank.org/en/country/indonesia/publication/indonesia-public-expenditure-review"], ["World Bank (2025). Indonesia Economic Prospects: People-First Housing.", "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099062225104041830"], ["Negara, S.D. and Prasetyantoko, A. (2023). Managing the Debts of State-Owned Enterprises. ISEAS Perspective 2023/100.", "https://www.iseas.edu.sg/wp-content/uploads/2024/01/ISEAS_Perspective_2023_100.pdf"]] });
    ctx.line(s.a, { title: "Inflation since 1975", ids: ["FP.CPI.TOTL.ZG"], from: 1975, bands: true, events: true, wide: true, note: "For the much higher inflation of the 1960s, see the page on the guided economy." });
    ctx.line(s.a, { title: "Inflation since 2000, monthly", ids: ["cpi_yoy_m"], from: 2000, events: true });
    ctx.line(s.a, { title: "Rupiah per US dollar", ids: ["usd_m"], from: 1995, events: true, note: "A rise means a weaker rupiah." });
    const A = "https://databoks.katadata.co.id/en/economics-macro/statistics/6960968c30069/indonesias-state-budget-deficit-hits-rp695-trillion-in-2025-reaching-292-of-gdp", B = "https://www.thejakartapost.com/business/2025/09/23/house-passes-higher-spending-2026-state-budget-into-law", C = "https://katadata.co.id/amp/finansial/makro/6abb44215f653/ruu-apbn-2027-resmi-jadi-undang-undang-penerimaan-pajak-dipatok-rp2912-triliun";
    ctx.table(s.b, { title: "Three budgets at a glance", subtitle: "trillion rupiah unless stated", note: "Copied by hand from press reports and checked in December 2026. The legal limit for the deficit is 3% of GDP.", wide: true, head: ["Budget", "Revenue", "Spending", "Deficit", "Deficit, % of GDP", "Source"],
      rows: [["2025, outcome", "2,756.3", "3,451.4", "695.1", "2.92", link(A, "Databoks")], ["2026, budget", "3,153.6", "3,842.7", "689.1", "2.68", link(B, "The Jakarta Post")], ["2027, budget", "3,435.1", "4,106.3", "671.2", "2.40", link(C, "Katadata")]] });
    ctx.line(s.b, { title: "Government debt", ids: ["IMF.GGXWDG_NGDP"], geos: ["IDN", "THA", "PHL", "MYS"] });
    ctx.line(s.b, { title: "Government consumption", ids: ["NE.CON.GOVT.ZS"], events: true, note: "Day-to-day public spending on goods, services and staff." });
    ctx.line(s.c, { title: "Current account balance", ids: ["BN.CAB.XOKA.GD.ZS"], events: true });
    ctx.line(s.c, { title: "Foreign exchange reserves", ids: ["FI.RES.TOTL.MO"], events: true });
    ctx.line(s.c, { title: "External debt", ids: ["DT.DOD.DECT.GN.ZS"], bands: true, events: true });
    ctx.line(s.c, { title: "Credit to the private sector", ids: ["FS.AST.PRVT.GD.ZS"], geos: ["IDN", "THA", "VNM", "PHL"] });
  },
};
