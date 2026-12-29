import { topic, pts } from "../topic.js";
export default {
  id: "institutions", title: "Institutions & corruption", blurb: "Governance, business and the state since Reformasi",
  async render(main, ctx) {
    const s = topic(main, ctx, { id: "institutions", title: "Institutions, corruption and business–state relations",
      lede: "Democracy after 1998 opened politics to competition, but close ties between business and government adapted rather than disappeared. This page tracks how the quality of institutions has changed and how Indonesia compares.",
      points: ["<strong>Under the New Order,</strong> licences, monopolies and credit were exchanged for political loyalty, with the presidency at the centre.",
        "<strong>After 1998,</strong> elections became the main arena. Expensive campaigns and weak parties made candidates depend on private funding.",
        "<strong>The debate.</strong> Some scholars argue that wealthy elites captured the new democracy. Others stress that voters, civil society and rival elites now limit them.",
        "<strong>Fighting corruption.</strong> The anti-corruption commission (KPK) won major cases after 2003. A 2019 law reduced its independence."],
      questions: ["How did economic elites survive the change of regime?", "When does a stronger state limit private interests, and when does it serve them?", "Does corruption always hold back growth?"],
      sections: [["g", "Quality of governance"], ["d", "Democracy and checks on power"]],
      reading: [["Robison, R. and Hadiz, V. (2004). Reorganising Power in Indonesia: The Politics of Oligarchy in an Age of Markets. Routledge."], ["Basri, M.C. and van der Eng, P. (eds) (2004). Business in Indonesia: New Challenges, Old Problems. ISEAS."], ["Mietzner, M. (2013). Money, Power, and Ideology: Political Parties in Post-Authoritarian Indonesia. NUS Press."], ["Aspinall, E. and Berenschot, W. (2019). Democracy for Sale. Cornell University Press."], ["Warburton, E. (2023). Resource Nationalism in Indonesia: Booms, Big Business, and the State. Cornell University Press."], ["Corruption eradication in Indonesia: one step forward, two steps back. Fulcrum, July 2024.", "https://fulcrum.sg/corruption-eradication-in-indonesia-one-step-forward-two-steps-back/"]] });
    const P = ["IDN", "THA", "VNM", "PHL"];
    ctx.line(s.g, { title: "Six dimensions of governance", ids: ["WGI.VA", "WGI.PV", "WGI.GE", "WGI.RQ", "WGI.RL", "WGI.CC"], zero: false, wide: true, note: "Based on surveys and expert opinion, so small changes mean little." });
    ctx.line(s.g, { title: "Corruption Perceptions Index", ids: ["CPI.SCORE"], geos: P, zero: false });
    ctx.line(s.g, { title: "Control of corruption", ids: ["WGI.CC"], geos: P, zero: false });
    ctx.line(s.g, { title: "Regulatory quality", ids: ["WGI.RQ"], geos: P, zero: false });
    ctx.line(s.g, { title: "Rule of law", ids: ["WGI.RL"], geos: P, zero: false });
    const vd = (await ctx.seasc("vdem_sea.csv")).filter(r => r.country === "IDN");
    const c = ctx.card(s.d, { title: "Democracy and the rule of law", subtitle: "index, 0 to 1 (higher = stronger)", note: "Expert assessments. Source: V-Dem Institute (CC BY-SA 4.0), via SEASC.", wide: true });
    ctx.lineChart(c, [["v2x_libdem", "Liberal democracy"], ["v2x_rule", "Rule of law"], ["v2x_jucon", "Courts as a check on government"]].map(([k, name]) => ({ name, points: pts(vd, k) })), { unit: "index", bands: ctx.bands(), events: ctx.eventMarks(), file: "vdem_indonesia" });
  },
};
