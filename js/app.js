// App shell: loads the data, builds the navigation and routes between sections.
import { card, lineChart, barChart, stackedBars, heatmap, empty, fmt } from "./charts.js";
import home from "./sections/home.js";
import current from "./sections/current.js";
import growth from "./sections/growth.js";
import longrun from "./sections/longrun.js";
import trade from "./sections/trade.js";
import colonial from "./sections/colonial.js";
import neworder from "./sections/neworder.js";
import crisis from "./sections/crisis.js";
import decentral from "./sections/decentral.js";
import macro from "./sections/macro.js";
import institutions from "./sections/institutions.js";
import resources from "./sections/resources.js";
import agriculture from "./sections/agriculture.js";
import industry from "./sections/industry.js";
import people from "./sections/people.js";
import climate from "./sections/climate.js";
import methods from "./sections/methods.js";
import download from "./sections/download.js";

const SITE = "Indonesia Economic Observatory";
// The menu: parts, each with its pages. A part with one page has no second row.
export const PARTS = [
  { title: "Home", pages: [home] },
  { title: "Economy today", pages: [current, growth, trade] },
  { title: "History", pages: [colonial, neworder, crisis, longrun] },
  { title: "Institutions & policy", pages: [decentral, macro, institutions] },
  { title: "Sectors", pages: [resources, agriculture, industry] },
  { title: "Challenges", pages: [people, climate] },
  { title: "Data & methods", pages: [methods, download] },
];
const SECTIONS = PARTS.flatMap(p => p.pages);
const NAMES = { IDN: "Indonesia", MYS: "Malaysia", THA: "Thailand", PHL: "Philippines", VNM: "Vietnam", SGP: "Singapore", IND: "India", CHN: "China", NLD: "Netherlands", JPN: "Japan" };

function xOf(period) {
  const y = +period.slice(0, 4);
  if (period.includes("Q")) return y + (+period.slice(-1) - 1) / 4;
  if (period.length === 7) return y + (+period.slice(5, 7) - 1) / 12;
  return y;
}

export function parseCSV(text) {
  const split = l => {
    if (!l.includes('"')) return l.split(",");
    const out = []; let cur = "", q = false;
    for (const ch of l) { if (ch === '"') q = !q; else if (ch === "," && !q) { out.push(cur); cur = ""; } else cur += ch; }
    out.push(cur); return out;
  };
  const lines = text.trim().split(/\r?\n/), head = split(lines.shift());
  return lines.map(l => { const v = split(l); return Object.fromEntries(head.map((h, i) => [h, v[i]])); });
}

const grab = (path, as) => fetch(path, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(path); return r[as](); });

async function load() {
  const [cat, events, csv, meta, summaries] = await Promise.all([
    grab("data/indicators.json", "json"), grab("data/events.json", "json"), grab("data/series.csv", "text"),
    grab("data/meta.json", "json").catch(() => null), grab("data/summaries.json", "json").catch(() => null)]);
  const byKey = new Map();
  for (const r of parseCSV(csv)) {
    const k = r.indicator + "|" + r.geo;
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push({ x: xOf(r.period), label: r.period, value: +r.value });
  }
  for (const a of byKey.values()) a.sort((p, q) => p.x - q.x);
  return { cat, events, meta, summaries, byKey, ind: Object.fromEntries(cat.indicators.map(s => [s.id, s])) };
}

function makeCtx(D) {
  const cache = {};
  const ctx = {
    ...D, PARTS, card, lineChart, barChart, stackedBars, heatmap, empty, fmt, NAMES,
    get: (id, geo = "IDN") => D.byKey.get(id + "|" + geo) || [],
    latest: (id, geo = "IDN") => ctx.get(id, geo).at(-1) || null,
    bands: () => D.events.eras,
    eventMarks: () => D.events.events.filter(e => e.mark).map(e => ({ x: xOf(e.date.slice(0, 7)), title: `${e.date.slice(0, 7)} · ${e.title}` })),
    source: ids => "Source: " + [...new Set(ids.map(i => D.ind[i]).filter(Boolean).map(s => s.source === "WDI" ? "World Bank WDI" : `${s.origin}${s.source === "SEASC" ? ", via SEASC" : ""}`))].join("; ") + ".",
    // One indicator across economies, or several indicators for Indonesia.
    line(parent, { title, ids, names, geos = ["IDN"], subtitle, note = "", bands, events, from, to, wide, zero }) {
      const unit = D.ind[ids[0]].unit;
      const c = card(parent, { title, subtitle: subtitle ?? unit, note: `${note} ${ctx.source(ids)}`.trim(), wide });
      const cut = p => (!from || p.x >= from) && (!to || p.x < to + 1);
      const series = ids.length > 1
        ? ids.map((id, i) => ({ name: names ? names[i] : D.ind[id].label, points: ctx.get(id).filter(cut) }))
        : geos.map(g => ({ name: NAMES[g], points: ctx.get(ids[0], g).filter(cut) }));
      lineChart(c, series, { unit, zero, bands: bands ? ctx.bands() : null, events: events ? ctx.eventMarks() : null, file: title.replace(/\W+/g, "_") });
      return c;
    },
    // A plain table inside a card; cells are HTML strings.
    table(parent, { title, subtitle, note, head, rows, wide }) {
      const c = card(parent, { title, subtitle, note, wide });
      c.querySelector(".plot").innerHTML = `<div class="scroll"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      c.querySelector(".btns").hidden = true;
      return c;
    },
    // Other files in data/, loaded on demand.
    csv: f => cache["/" + f] ||= grab("data/" + f, "text").then(parseCSV).catch(() => []),
    // Files synced from SEASC, loaded on demand; null or [] if missing.
    seasc: f => cache[f] ||= f.endsWith(".csv")
      ? grab("data/seasc/" + f, "text").then(parseCSV).catch(() => [])
      : grab("data/seasc/" + f, "json").catch(() => null),
  };
  return ctx;
}

// Fills the {tokens} of a page summary with values from the data; see "help" in data/summaries.json.
const QTR = ["first", "second", "third", "fourth"];
const spell = p => p.includes("Q") ? `the ${QTR[p.slice(-1) - 1]} quarter of ${p.slice(0, 4)}` : p.length === 7 ? new Date(p + "-15T00:00:00Z").toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) : p;
export function summary(ctx, id) {
  const text = ctx.summaries?.pages[id];
  if (!text) return "";
  const body = text.replace(/\{([\w.]+)(?::([A-Z]{3}))?(?:([#])|@([\w-]+)|~(\d+))?\}/g, (all, ind, geo, date, at, back) => {
    const a = ctx.get(ind, geo), p = at ? a.find(q => q.label === at) : a.at(-1 - (+back || 0));
    if (!p) { console.error("summary", id, all); return "–"; }
    return date ? spell(p.label) : ctx.fmt(p.value);
  });
  return `<div class="card summary"><h3>What the data show</h3><p>${body}</p><small class="muted">Text written in ${ctx.summaries.written}. Most recent figures update with the data.</small></div>`;
}

async function main() {
  const el = document.getElementById("main");
  let D;
  try { D = await load(); } catch (e) { el.innerHTML = `<p class="empty">The data could not be loaded. Please reload the page.</p>`; console.error(e); return; }
  const ctx = makeCtx(D);
  document.getElementById("refresh").textContent = D.meta ? `Data refreshed ${D.meta.last_refresh}` : "";
  const route = () => {
    const [id, ...rest] = (location.hash.slice(1) || "home").split("/");
    const sec = SECTIONS.find(s => s.id === id) || home;
    const part = PARTS.find(p => p.pages.includes(sec)), a = (s, text, on) => `<a href="#${s.id}" class="${on ? "on" : ""}">${text}</a>`;
    document.getElementById("nav").innerHTML = PARTS.map(p => a(p.pages[0], p.title, p === part)).join("");
    const sub = document.getElementById("subnav");
    sub.innerHTML = part.pages.length > 1 ? part.pages.map(s => a(s, s.title, s === sec)).join("") : "";
    sub.parentElement.hidden = part.pages.length < 2;
    document.querySelectorAll("nav a.on").forEach(e => { const n = e.parentElement; if (n.scrollWidth > n.clientWidth) n.scrollLeft = e.offsetLeft - n.offsetLeft - 20; });
    document.title = (sec === home ? "" : sec.title + " · ") + SITE;
    // A fresh container per visit, so a slow section cannot write into the next one.
    const box = document.createElement("div");
    el.replaceChildren(box);
    scrollTo(0, 0);
    const done = sec.render(box, ctx, rest.map(decodeURIComponent));
    box.querySelector(".lede")?.insertAdjacentHTML("afterend", summary(ctx, sec.id));
    Promise.resolve(done).catch(e => { console.error(e); box.insertAdjacentHTML("beforeend", `<p class="empty">Part of this page could not be drawn.</p>`); });
  };
  addEventListener("hashchange", route);
  route();
}
main();
