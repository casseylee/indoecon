export default {
  id: "data", title: "Data",
  render(main, ctx) {
    const FREQ = { A: "Annual", Q: "Quarterly", M: "Monthly" };
    main.innerHTML = `<h2 class="h">Data & download</h2>
      <p class="lede">Every catalogued series, in long format: <code>geo, indicator, freq, period, value</code>. Charts also have their own CSV button.</p>
      <p><a class="btn" href="data/series.csv" download>All series (CSV)</a> <a class="btn ghost" href="data/indicators.json" download>Indicator catalogue (JSON)</a> <a class="btn ghost" href="data/provinces.csv" download>Provinces (CSV)</a> <a class="btn ghost" href="data/regional_finance.csv" download>Local finance (CSV)</a></p>
      <input class="search" placeholder="Filter indicators…" aria-label="Filter indicators">
      <div class="card scroll"><table id="t"><thead><tr><th>Indicator</th><th>Unit</th><th>Frequency</th><th>Indonesia</th><th>Source</th><th></th></tr></thead><tbody>${ctx.cat.indicators.map(s => {
        const p = ctx.get(s.id);
        return `<tr data-q="${`${s.label} ${s.id} ${s.section}`.toLowerCase()}"><td>${s.label}</td><td>${s.unit}</td><td>${FREQ[s.freq]}</td><td>${p.length ? `${p[0].label} to ${p.at(-1).label}` : "–"}</td><td>${s.source === "WDI" ? "World Bank WDI" : (s.origin || s.source)}</td><td><button data-id="${s.id}">CSV</button></td></tr>`;
      }).join("")}</tbody></table></div>`;
    main.querySelector(".search").oninput = e => { const q = e.target.value.toLowerCase(); main.querySelectorAll("tbody tr").forEach(tr => tr.hidden = !tr.dataset.q.includes(q)); };
    main.querySelectorAll("button[data-id]").forEach(b => b.onclick = () => {
      const id = b.dataset.id, out = ["geo,indicator,freq,period,value"];
      for (const [k, pts] of ctx.byKey) if (k.startsWith(id + "|")) pts.forEach(p => out.push([k.split("|")[1], id, ctx.ind[id].freq, p.label, p.value].join(",")));
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([out.join("\n")], { type: "text/csv" })); a.download = id + ".csv"; a.click();
    });
  },
};
