import { topic } from "../topic.js";
export default {
  id: "climate", title: "Sustainability & climate", blurb: "Emissions, forests, the energy transition and disasters",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "climate", title: "Sustainability and climate change",
      lede: "Indonesia is both a large emitter of greenhouse gases and highly exposed to climate change. Its path depends on coal, on forests, and on whether green industry delivers real cuts in emissions.",
      points: ["<strong>Coal.</strong> It produces most of Indonesia's electricity, and its share has kept rising.",
        "<strong>Forests.</strong> Clearing and burning land for palm oil, timber and mining is a major source of emissions, especially in dry years.",
        "<strong>Green industry.</strong> Nickel feeds electric-car batteries, but processing it with coal power adds to emissions.",
        "<strong>Risks.</strong> Rising seas, floods, drought and fire hurt poorer households most."],
      questions: ["How can Indonesia replace coal without losing affordable power?", "Is nickel processing green industry?", "What limits stronger protection of forests?"],
      sections: [["a", "Emissions and energy"], ["b", "Forests and air"], ["c", "Risk and resilience"]],
      reading: [["Huda, M.S., Seah, S. and Qiu, J. (eds) (2025). Energy and Decarbonization in Southeast Asia, volume 2. ISEAS.", "https://bookshop.iseas.edu.sg/publication/7962"], ["Hill, H., Khan, M.E. and Zhuang, J. (eds) (2012). Diagnosing the Indonesian Economy: Towards Inclusive and Green Growth. Anthem Press."], ["Breuer, L., Guajardo, J. and Kinda, T. (eds) (2018). Realizing Indonesia's Economic Potential. IMF."]] });
    const P = ["IDN", "THA", "VNM", "PHL"];
    ctx.line(s.a, { title: "Greenhouse gas emissions, including land use", ids: ["EN.GHG.ALL.LU.MT.CE.AR5"], wide: true, zero: true, note: "Peaks follow years of severe forest and peat fires, such as 2015 and 2019." });
    ctx.line(s.a, { title: "Carbon dioxide emissions per person", ids: ["EN.GHG.CO2.PC.CE.AR5"], geos: P, note: "Excludes land use and forests." });
    ctx.line(s.a, { title: "Electricity from coal", ids: ["EG.ELC.COAL.ZS"], geos: P });
    ctx.line(s.a, { title: "Electricity from renewable sources", ids: ["EG.ELC.RNEW.ZS"], geos: P });
    ctx.line(s.a, { title: "Renewables in total energy use", ids: ["EG.FEC.RNEW.ZS"], geos: P, note: "Includes firewood, so a fall can reflect cleaner cooking fuels." });
    ctx.line(s.b, { title: "Forest area", ids: ["AG.LND.FRST.ZS"], geos: P });
    ctx.line(s.b, { title: "Fine-particle air pollution", ids: ["EN.ATM.PM25.MC.M3"], geos: P });
    ctx.line(s.c, { title: "Readiness for climate change", ids: ["CLM.NDGAIN"], geos: P, zero: false });
    ctx.line(s.c, { title: "Risk of disasters and crises", ids: ["CLM.INFORM"], geos: P, zero: false });
    const d = await ctx.seasc("disasters.json"), rows = (d?.catalogue || []).filter(x => x.country === "IDN").sort((a, b) => b.start.localeCompare(a.start));
    if (rows.length) ctx.table(s.c, { title: "Major disasters since 1990", note: "Compiled by SEASC with AI assistance and awaiting review. Not a complete list. Earthquakes and eruptions are not caused by climate change.", wide: true, head: ["Date", "Event", "Impact", "Source"], rows: rows.map(x => [x.start, x.name, x.note || "", x.source]) });
  },
};
