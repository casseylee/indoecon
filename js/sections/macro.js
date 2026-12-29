export default {
  id: "macro", title: "Macro & policy",
  render(main, ctx) {
    main.innerHTML = `<h2 class="h">Macro & policy</h2><p class="lede">Prices, the external balance, credit, the public finances and governance, with a timeline of major events.</p>
      <div class="grid" id="g"></div><h2 class="h">Governance</h2><div class="grid" id="gov"></div><h2 class="h">Timeline</h2><div id="tl"></div>`;
    const g = main.querySelector("#g"), gov = main.querySelector("#gov");
    ctx.line(g, { title: "Inflation since 1975", ids: ["FP.CPI.TOTL.ZG"], from: 1975, bands: true, events: true, note: "Starts in 1975: the hyperinflation of the 1960s would hide later movements." });
    ctx.line(g, { title: "Current account balance", ids: ["BN.CAB.XOKA.GD.ZS"], events: true });
    ctx.line(g, { title: "General government debt", ids: ["IMF.GGXWDG_NGDP"], geos: ["IDN", "THA", "PHL", "MYS"] });
    ctx.line(g, { title: "External debt", ids: ["DT.DOD.DECT.GN.ZS"], bands: true, events: true });
    ctx.line(g, { title: "Foreign exchange reserves", ids: ["FI.RES.TOTL.MO"], events: true });
    ctx.line(g, { title: "Credit to the private sector", ids: ["FS.AST.PRVT.GD.ZS"], geos: ["IDN", "THA", "VNM", "PHL"] });
    ctx.line(gov, { title: "Worldwide Governance Indicators", ids: ["WGI.VA", "WGI.PV", "WGI.GE", "WGI.RQ", "WGI.RL", "WGI.CC"], zero: false, wide: true });
    ctx.line(gov, { title: "Corruption Perceptions Index", ids: ["CPI.SCORE"], geos: ["IDN", "THA", "VNM", "PHL"], zero: false });
    main.querySelector("#tl").innerHTML = `<ol class="timeline">${ctx.events.events.map(e => `<li class="${e.type}"><time>${e.date.slice(0, 7)}</time><span>${e.title}</span></li>`).join("")}</ol>`;
  },
};
