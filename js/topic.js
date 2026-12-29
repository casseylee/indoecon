// The shared layout of a topic page: introduction, questions, key points, charts, timeline and reading.
// sections: [[id, heading, small text]]; each gets an empty chart grid returned under its id.
const safe = u => /^https:\/\//.test(u || "") ? u.replace(/"/g, "%22") : "";
export const link = (url, text) => safe(url) ? `<a href="${safe(url)}" target="_blank" rel="noopener">${text}</a>` : text;

const when = d => /^\d{4}-\d{2}/.test(d) ? new Date(d.slice(0, 7) + "-15T00:00:00Z").toLocaleString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }) : d;

export function timeline(events) {
  return `<ol class="timeline">${events.map(e => `<li class="${e.type}"><time>${when(e.date)}</time><span>${e.title}${e.source ? ` <small class="muted">${link(e.url, e.source)}</small>` : ""}</span></li>`).join("")}</ol>`;
}

export function topic(main, ctx, { id, title, lede, questions = [], points = [], sections, reading = [] }) {
  const ev = ctx.events.events.filter(e => e.pages.includes(id));
  main.innerHTML = `<h2 class="h title">${title}</h2><p class="lede">${lede}</p>
    ${questions.length || points.length ? `<div class="intro">
      ${points.length ? `<div class="card"><h3>In brief</h3><ul>${points.map(p => `<li>${p}</li>`).join("")}</ul></div>` : ""}
      ${questions.length ? `<div class="card"><h3>Questions to explore</h3><ul>${questions.map(q => `<li>${q}</li>`).join("")}</ul></div>` : ""}</div>` : ""}
    ${sections.map(([k, h, s]) => `<h2 class="h">${h}${s ? ` <small>${s}</small>` : ""}</h2><div class="grid" id="s-${k}"></div>`).join("")}
    ${ev.length ? `<h2 class="h">Timeline</h2><div class="card">${timeline(ev)}</div>` : ""}
    ${reading.length ? `<h2 class="h">Further reading</h2><div class="card"><ul class="reading">${reading.map(([t, u]) => `<li>${link(u, t)}</li>`).join("")}</ul></div>` : ""}`;
  return Object.fromEntries(sections.map(([k]) => [k, main.querySelector("#s-" + k)]));
}

// Rows of a synced CSV as chart points.
export const pts = (rows, col, x = "year") => rows.filter(r => r[col] !== "" && r[col] != null).map(r => ({ x: +r[x], label: r[x], value: +r[col] })).filter(p => Number.isFinite(p.value)).sort((a, b) => a.x - b.x);
