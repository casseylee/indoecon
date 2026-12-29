import { topic } from "../topic.js";
export default {
  id: "agriculture", title: "Agriculture & rural change", blurb: "Farming, food security and the move to towns",
  render(main, ctx) {
    const s = topic(main, ctx, { id: "agriculture", title: "Agriculture, rural development and urbanisation",
      lede: "Farming still employs more than a quarter of Indonesian workers but produces a much smaller share of output. Food policy, land and the move to towns remain at the centre of politics.",
      points: ["<strong>The rice revolution.</strong> New seeds, fertiliser, irrigation and state support raised yields sharply from the 1970s and helped reduce rural poverty.",
        "<strong>Self-sufficiency or security.</strong> Growing enough food at home is a political goal. Food security also depends on prices, incomes and nutrition.",
        "<strong>Land.</strong> Plantations, mines and roads compete with smallholders, and unclear land rights lead to conflict.",
        "<strong>Leaving the countryside.</strong> Most Indonesians have lived in towns since about 2011, and fewer young people take up farming."],
      questions: ["Has the drive for food self-sufficiency helped farmers and consumers?", "Who gained from modern farming, and who lost land or work?", "Does moving to town solve rural poverty or shift it?"],
      sections: [["a", "Farming in the economy"], ["b", "Yields and food"], ["c", "From village to town"]],
      reading: [["Timmer, C.P. (2004). Food Security in Indonesia: Current Challenges and the Long-Run Outlook. Center for Global Development.", "https://www.files.ethz.ch/isn/35741/2004_11_12.pdf"], ["Warr, P. (2011). Food Security vs. Food Self-Sufficiency: The Indonesian Case. ANU.", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1910356"], ["McCarthy, J. and Robinson, K. (eds) (2016). Land and Development in Indonesia. ISEAS.", "https://bookshop.iseas.edu.sg/publication/2155"], ["Aspinall, E. and Savirani, A. (eds) (2024). Governing Urban Indonesia. ISEAS.", "https://bookshop.iseas.edu.sg/publication/7925"], ["Habir, M. and Negara, S.D. (2024). Indonesia's perennial rice self-sufficiency problem. Fulcrum.", "https://fulcrum.sg/indonesias-perennial-rice-self-sufficiency-problem/"]] });
    ctx.line(s.a, { title: "Agriculture in output and jobs", ids: ["NV.AGR.TOTL.ZS", "SL.AGR.EMPL.ZS"], names: ["Share of GDP", "Share of jobs"], subtitle: "%", bands: true, wide: true });
    ctx.line(s.a, { title: "Output per farm worker", ids: ["NV.AGR.EMPL.KD"], geos: ["IDN", "THA", "VNM", "PHL"] });
    ctx.line(s.a, { title: "Output per worker by sector", ids: ["NV.AGR.EMPL.KD", "NV.IND.EMPL.KD", "NV.SRV.EMPL.KD"], names: ["Agriculture", "Industry", "Services"] });
    ctx.line(s.b, { title: "Cereal yield", ids: ["AG.YLD.CREL.KG"], geos: ["IDN", "THA", "VNM", "PHL"], note: "Mostly rice and maize." });
    ctx.line(s.b, { title: "Fertiliser use", ids: ["AG.CON.FERT.ZS"], bands: true });
    ctx.line(s.b, { title: "Undernourishment", ids: ["SN.ITK.DEFC.ZS"], geos: ["IDN", "THA", "VNM", "PHL"] });
    ctx.line(s.b, { title: "Food in imports", ids: ["TM.VAL.FOOD.ZS.UN"], events: true });
    ctx.line(s.c, { title: "Urban population", ids: ["SP.URB.TOTL.IN.ZS"], geos: ["IDN", "THA", "VNM", "PHL"] });
    ctx.line(s.c, { title: "Agricultural land", ids: ["AG.LND.AGRI.ZS"], bands: true });
  },
};
