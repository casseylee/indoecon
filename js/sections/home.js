// Home: headline numbers, findings computed from the data, and anchor charts.
export default {
  id: "home", title: "Home",
  render(main, ctx) {
    const f = ctx.fmt, tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
    const pulse = [["gdp_yoy_q", "real GDP growth, year on year", "%"], ["cpi_yoy_m", "inflation, year on year", "%"], ["usd_m", "rupiah per US dollar", ""], ["exports_yoy_q", "goods exports in US$, year on year", "%"]]
      .map(([id, l, u]) => { const p = ctx.latest(id); return p ? tile(f(p.value) + u, `${l}<br><small>${p.label}</small>`) : ""; }).join("");
    main.innerHTML = `
      <section class="hero"><div>
        <h2>How Indonesia's economy is changing</h2>
        <p class="lede">Long-run and current data on Southeast Asia's largest economy: its history, its institutions and policies, its main sectors, and the challenges ahead. Data are updated automatically from international sources.</p>
        <p class="chips">${[["current", "Current conditions"], ["longrun", "Long-run change"], ["growth", "Growth"], ["resources", "Resources"], ["people", "Inequality"]].map(([s, l]) => `<a class="chip" href="#${s}">${l}</a>`).join("")}</p>
      </div><div id="hero"></div></section>
      <h2 class="h">The economy now</h2><div class="tiles">${pulse}</div>
      <h2 class="h">Explore by topic</h2><div class="parts">${ctx.PARTS.filter(p => p.pages.some(s => s.blurb)).map(p => `<div class="card"><h3>${p.title}</h3>${p.pages.map(s => `<a href="#${s.id}">${s.title}<small>${s.blurb}</small></a>`).join("")}</div>`).join("")}</div>
      <h2 class="h">Key findings <small>computed from the latest data</small></h2><div class="findings" id="findings"></div>
      <h2 class="h">Long-run picture</h2><div class="grid" id="anchor"></div>`;
    ctx.line(main.querySelector("#hero"), { title: "Real GDP growth since 1961", ids: ["NY.GDP.MKTP.KD.ZG"], bands: true, events: true, subtitle: "% a year; shading marks political eras, lines mark major events" });

    const F = [], g = ctx.get("NY.GDP.MKTP.KD.ZG"), last = a => a[a.length - 1];
    const avg = (a, b) => { const v = g.filter(p => p.x >= a && p.x <= b).map(p => p.value); return v.reduce((s, x) => s + x, 0) / v.length; };
    if (g.length > 30) F.push(["Growth", `Growth averaged ${f(avg(1970, 1996))}% in 1970–96 and ${f(avg(2000, 2019))}% in 2000–19`, "Real GDP growth, averages excluding the 1997–99 crisis years and the pandemic.", "growth"]);
    const mf = ctx.get("NV.IND.MANF.ZS");
    if (mf.length > 10) { const pk = mf.reduce((a, b) => b.value > a.value ? b : a); F.push(["Structural change", `Manufacturing peaked at ${f(pk.value)}% of GDP in ${pk.label}`, `It was ${f(last(mf).value)}% in ${last(mf).label}.`, "industry"]); }
    const ag = ctx.get("SL.AGR.EMPL.ZS");
    if (ag.length > 5) F.push(["Jobs", `Agriculture's share of jobs went from ${f(ag[0].value)}% to ${f(last(ag).value)}%`, `Between ${ag[0].label} and ${last(ag).label} (ILO modelled estimates).`, "agriculture"]);
    const pov = ctx.get("SI.POV.NAHC");
    if (pov.length > 3) F.push(["Poverty", `${f(last(pov).value)}% of people were below the national poverty line in ${last(pov).label}`, `The rate was ${f(pov[0].value)}% in ${pov[0].label}. The line has been revised over time.`, "people"]);
    main.querySelector("#findings").innerHTML = F.map(([k, h, b, s]) => `<a class="card finding" href="#${s}"><span class="kicker">${k}</span><h3>${h}</h3><p>${b}</p></a>`).join("");

    const a = main.querySelector("#anchor");
    ctx.line(a, { title: "What the economy produces", ids: ["NV.AGR.TOTL.ZS", "NV.IND.MANF.ZS", "NV.SRV.TOTL.ZS"], names: ["Agriculture", "Manufacturing", "Services"], bands: true });
    ctx.line(a, { title: "GDP per capita: Indonesia and peers", ids: ["NY.GDP.PCAP.KD"], geos: ["IDN", "THA", "VNM", "PHL"] });
  },
};
