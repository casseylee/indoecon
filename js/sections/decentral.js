import { topic, link } from "../topic.js";
const PARTS = [["dau", "General grant (DAU)"], ["dak", "Earmarked grants (DAK)"], ["sharing", "Shared taxes and resource revenue"], ["own", "Own revenue (PAD)"], ["other", "Other"]];
export default {
  id: "decentral", title: "Decentralisation", blurb: "Power and money move to the districts after 2001, and partly back",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "decentral", title: "Decentralisation and the regions",
      lede: "In 2001 Indonesia moved from one of the most centralised systems of government in the world to one of the most decentralised. Districts now run schools, clinics and local roads, but most of their money still comes from Jakarta.",
      points: ["<strong>Why it happened.</strong> Leaders wanted to hold the country together after 1998, answer complaints about resource revenue and improve local services.",
        "<strong>Who got the power.</strong> Mainly districts and cities, not provinces. There are now 38 provinces and 514 districts and cities.",
        "<strong>Who pays.</strong> Central grants and shared revenue fund most local budgets, and local taxes only a small part outside the big cities.",
        "<strong>Local politics.</strong> Direct elections from 2005 made leaders answerable to voters, while costly campaigns gave money and family networks more influence.",
        "<strong>The swing back.</strong> Mining, forestry and permits have moved up to provinces or Jakarta since 2014, and the 2026 budget cut transfers to the regions."],
      questions: ["Do larger transfers lead to lower poverty?", "Did local democracy spread power, or create new local elites?", "Are recent changes a correction or a return to central control?"],
      sections: [["m", "Following the money"], ["p", "Uneven regions"]],
      reading: [["Hill, H. (ed.) (2014). Regional Dynamics in a Decentralized Indonesia. ISEAS."], ["Hill, H. and Negara, S.D. (eds) (2019). The Indonesian Economy in Transition: Policy Challenges in the Jokowi Era and Beyond. ISEAS."], ["Aspinall, E. and Berenschot, W. (2019). Democracy for Sale: Elections, Clientelism, and the State in Indonesia. Cornell University Press."], ["Hadiz, V. (2011). Localising Power in Post-Authoritarian Indonesia: A Southeast Asia Perspective."], ["Lewis, B. (2017). Local government spending and service delivery in Indonesia: the perverse effects of substantial fiscal resources. Regional Studies, 51(11)."]] });
    const [fin, pv] = await Promise.all([ctx.csv("regional_finance.csv"), ctx.csv("provinces.csv")]);
    const src = "Source: Ministry of Finance and BPS, via World Bank INDO-DAPOER, which ends in 2020.";
    const v = (level, item, y) => +(fin.find(r => r.level === level && r.item === item && +r.year === y)?.value ?? NaN);
    const years = [1994, 1997, 2000, 2001, 2005, 2010, 2015, 2020];
    const c = ctx.card(s.m, { title: "Where district governments get their money", subtitle: "% of district and city revenue", note: `Before 2001 the grants were earlier schemes, grouped here with the closest later one. Items may not add to 100. ${src}`, wide: true });
    ctx.stackedBars(c, years.map(String), PARTS.map(([k, name]) => ({ name, values: years.map(y => 100 * v("district", k, y) / v("district", "total", y)) })), { unit: "% of revenue", file: "district_revenue" });
    const own = level => fin.filter(r => r.level === level && r.item === "own").map(r => ({ x: +r.year, label: r.year, value: 100 * r.value / v(level, "total", +r.year) }));
    const c2 = ctx.card(s.m, { title: "Own revenue: provinces and districts", subtitle: "% of each level's revenue", note: src });
    ctx.lineChart(c2, [{ name: "Provinces", points: own("province") }, { name: "Districts", points: own("district") }], { unit: "% of revenue", events: [{ x: 2001, title: "2001 · decentralisation takes effect" }], eventTol: 0.6, file: "own_revenue" });
    const T = "https://www.cnnindonesia.com/ekonomi/20250918143107-532-1275099/redam-gejolak-purbaya-tambah-pagu-transfer-ke-daerah-jadi-rp693-t/amp", U = "https://katadata.co.id/amp/finansial/makro/6abb44215f653/ruu-apbn-2027-resmi-jadi-undang-undang-penerimaan-pajak-dipatok-rp2912-triliun", D = "https://investortrust.id/macro/76111/fiscal-power-recentralizes-as-regional-transfers-fall-248";
    ctx.table(s.m, { title: "Transfers to regions in recent budgets", subtitle: "budgeted amounts, trillion rupiah", note: "Copied by hand from press reports on each budget.", head: ["Budget", "Transfers", "Source"], rows: [["2026, first draft", "650 (a cut of 24.8%)", link(D, "Investortrust")], ["2026, revised", "693", link(T, "CNN Indonesia")], ["2027", "735", link(U, "Katadata")]] });
    const last = i => String(Math.max(...pv.filter(r => r.indicator === i && r.province !== "(districts)").map(r => +r.year)));
    const bars = (title, sub, y, items, file) => { const b = ctx.card(s.p, { title: `${title}, ${y}`, subtitle: sub, note: "34 provinces, before the 2022 split of Papua. Source: BPS, via World Bank INDO-DAPOER." }); ctx.barChart(b, items.sort((a, z) => z.value - a.value), { file }); };
    const yp = last("poverty"), of = (i, y) => pv.filter(r => r.indicator === i && r.year === y && r.province !== "(districts)");
    bars("Poverty rate by province", "% of population below the national line", yp, of("poverty", yp).map(r => ({ name: r.province, value: +r.value })), "province_poverty");
    const yg = last("gdp_m_rp"), pop = Object.fromEntries(of("population", yg).map(r => [r.province, +r.value]));
    bars("Output per person by province", "million rupiah, current prices", yg, of("gdp_m_rp", yg).filter(r => pop[r.province]).map(r => ({ name: r.province, value: +r.value / pop[r.province] })), "province_gdp_per_person");
    const yh = last("hdi");
    bars("Human Development Index by province", "0 to 100, combining health, schooling and spending", yh, of("hdi", yh).map(r => ({ name: r.province, value: +r.value })), "province_hdi");
    const mm = k => pv.find(r => r.indicator === k), lo = mm("poverty_min"), hi = mm("poverty_max");
    const F = ["Papua", "East Nusa Tenggara", "Aceh", "Central Java", "Jakarta"], b = ctx.card(s.p, { title: "Poverty in five provinces", subtitle: "% of population below the national line", note: `${lo && hi ? `Gaps are wider still between districts: from ${ctx.fmt(+lo.value)}% to ${ctx.fmt(+hi.value)}% in ${hi.year}. ` : ""}Source: BPS, via World Bank INDO-DAPOER.` });
    ctx.lineChart(b, F.map(name => ({ name, points: pv.filter(r => r.indicator === "poverty" && r.province === name).map(r => ({ x: +r.year, label: r.year, value: +r.value })).sort((a, z) => a.x - z.x) })), { unit: "%", file: "poverty_five_provinces" });
  },
};
