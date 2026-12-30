export default {
  id: "methods", title: "Methods & sources",
  render(main, ctx) {
    const by = {};
    for (const s of ctx.cat.indicators) (by[s.source === "WDI" ? "World Bank, World Development Indicators (CC BY 4.0)" : `${s.origin}${s.source === "SEASC" ? ", via SEASC" : ""}`] ||= []).push(s);
    main.innerHTML = `<h2 class="h">Methods & sources</h2><div class="card prose">
      <h3>How the data are built</h3>
      <p>Scripts on GitHub fetch every series automatically each week. If a source is unavailable, the previous values are kept. World Bank series are fetched directly. Other series and the analytical results come from <a href="https://seasc.org">SEASC, the Southeast Asia Structural Change Observatory</a>, which covers Indonesia alongside its neighbours.</p>
      <h3>Growth rates</h3>
      <p>Year-on-year rates compare a month or quarter with the same period a year earlier. Quarterly rates are computed from seasonally adjusted data and can differ slightly from the rates published by Statistics Indonesia (BPS).</p>
      <h3>Structural breaks, turning points and scenarios</h3>
      <p>Break tests are automated flags for further study, not findings. Growth scenarios show what follows from stated assumptions and are not forecasts. Full methods are on the SEASC site.</p>
      <h3>Provinces and local finance</h3>
      <p>Provincial data and local-government revenue come from the World Bank's Indonesia Database for Policy and Economic Research (INDO-DAPOER), which draws on BPS and the Ministry of Finance. It has not been updated since 2022, and its series end between 2018 and 2020, so these figures do not refresh.</p>
      <h3>Colonial period</h3><p>Income before independence comes from the Maddison Project Database 2020 (Bolt and van Zanden, CC BY 4.0), via Our World in Data. These are historical estimates and are uncertain.</p>
      <h3>Hand-coded material</h3><p>Page summaries, eras, timeline events, budget figures, mineral policies and plant lists are entered by hand. Sources are given beside them where available, and they await expert review.</p>
      <h3>Sources</h3>${Object.entries(by).map(([k, v]) => `<h4>${k}</h4><ul>${v.map(s => `<li>${s.label} <span class="muted">(${s.unit})</span></li>`).join("")}</ul>`).join("")}</div>`;
  },
};
