import * as ios from "./data.js";
import * as android from "./android.js";
import { escape, screen as iosScreen } from "./screens.js";
import { screen as androidScreen } from "./android-screens.js";

const PLATFORMS = { ios: { ...ios, screen: iosScreen }, android: { ...android, screen: androidScreen } };
const DEFAULTS = { platform: "ios", category: "all", template: "all", version: "all", view: "screens", blocked: false };
const state = { ...DEFAULTS };
let APPS, CATEGORIES, TEMPLATES, P;

const use = (id) => {
  P = PLATFORMS[id] ? PLATFORMS[id] : PLATFORMS.ios;
  state.platform = P.PLATFORM.id;
  ({ APPS, CATEGORIES, TEMPLATES } = P);
  if (!CATEGORIES.some((c) => c.id === state.category)) state.category = "all";
  if (!TEMPLATES.some((t) => t.id === state.template)) state.template = "all";
  if (!P.PLATFORM.versions.some((v) => v.id === state.version)) state.version = "all";
};

const params = new URLSearchParams(location.search);
for (const key of Object.keys(state)) {
  if (params.has(key)) state[key] = key === "blocked" ? params.get(key) === "1" : params.get(key);
}
use(state.platform);

const category = (id) => CATEGORIES.find((c) => c.id === id);
const template = (id) => TEMPLATES.find((t) => t.id === id);

const parse = (version) => version.split(".").map(Number);
const atMost = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  return x[0] < y[0] || (x[0] === y[0] && (x[1] ?? 0) <= (y[1] ?? 0));
};

function availability(app, templateId) {
  const cat = category(app.category);
  const mark = cat.templates[templateId];
  if (!mark) return { allowed: false };
  const since = mark === 1 ? cat.since ?? null : mark;
  const visible = state.version === "all" || !since || atMost(since, state.version);
  return { allowed: true, since, visible };
}

function chips(name, items, current) {
  return `<div class="filter"><b>${name}</b>${items.map((item) =>
    `<button class="chip${item.id === current ? " on" : ""}" data-key="${name.toLowerCase()}" data-value="${item.id}">${escape(item.name)}</button>`).join("")}</div>`;
}

function renderFilters() {
  document.querySelector("#filters").innerHTML =
    chips("Category", [{ id: "all", name: "All" }, ...CATEGORIES], state.category) +
    chips("Template", [{ id: "all", name: "All" }, ...TEMPLATES], state.template) +
    chips("Version", P.PLATFORM.versions, state.version) +
    chips("View", [{ id: "screens", name: "Screens" }, { id: "matrix", name: "Who can use what" }], state.view);
}

function cards() {
  const out = [];
  for (const app of APPS) {
    if (state.category !== "all" && app.category !== state.category) continue;
    const cat = category(app.category);
    for (const t of TEMPLATES) {
      if (state.template !== "all" && t.id !== state.template) continue;
      const a = availability(app, t.id);
      if (a.allowed && a.visible && app.content[t.id]) {
        const badge = a.since ? `<span class="badge ver">${P.PLATFORM.version(a.since)}</span>` : '<span class="badge ok">allowed</span>';
        out.push(`<article class="card">
          <header><div><h3>${escape(app.name)} · ${escape(t.name)}</h3><div class="meta">${escape(app.kind)}</div></div>${badge}</header>
          ${P.screen(app, t.id)}
          <p><code>${t.api}</code> · ${escape(t.about)}</p>
          <div class="meta">Category: ${escape(cat.name)} · ${escape(P.PLATFORM.limit(cat))}</div>
        </article>`);
      } else if (!a.allowed && state.blocked && (state.template !== "all" || app === APPS.find((x) => x.category === app.category))) {
        out.push(`<article class="card blocked">
          <header><div><h3>${escape(cat.name)} · ${escape(t.name)}</h3><div class="meta">${escape(t.api)}</div></div><span class="badge no">not allowed</span></header>
          <p>${escape(P.PLATFORM.blocked)}</p>
        </article>`);
      }
    }
  }
  return out;
}

function renderScreens() {
  const list = cards();
  const shown = list.filter((c) => !c.includes("blocked")).length;
  return `<div class="views"><span class="count">${shown} screen${shown === 1 ? "" : "s"}</span>
    <label><input type="checkbox" id="blocked" ${state.blocked ? "checked" : ""}> Show combinations a category can't use</label></div>
    ${list.length ? `<div class="grid">${list.join("")}</div>` : '<p class="empty">No screen matches these filters. Try another category or version.</p>'}`;
}

function renderMatrix() {
  const cats = state.category === "all" ? CATEGORIES : [category(state.category)];
  const temps = state.template === "all" ? TEMPLATES : [template(state.template)];
  const cell = (cat, t) => {
    const mark = cat.templates[t.id];
    if (!mark) return "<td></td>";
    const since = mark === 1 ? cat.since : mark;
    if (since && state.version !== "all" && !atMost(since, state.version)) return '<td class="v">—</td>';
    return `<td><span class="dot">●</span>${since ? `<div class="v">${P.PLATFORM.version(since)}</div>` : ""}</td>`;
  };
  return `<div class="views"><span class="count">From ${escape(P.SOURCE.title)}</span></div>
    <div class="matrix"><table><thead><tr><th>Template</th>${cats.map((c) => `<th>${escape(c.name)}<div class="v">${escape(P.PLATFORM.limit(c))}</div></th>`).join("")}</tr></thead>
    <tbody>${temps.map((t) => `<tr><td>${escape(t.name)}<div class="meta"><code>${t.api}</code></div></td>${cats.map((c) => cell(c, t)).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function render() {
  document.querySelectorAll(".platforms button").forEach((b) => {
    b.classList.toggle("on", b.dataset.platform === state.platform);
    b.setAttribute("aria-selected", b.dataset.platform === state.platform);
  });
  document.querySelector("#lead").textContent = P.PLATFORM.lead;
  document.querySelector("#source").innerHTML = `<a href="${P.SOURCE.url}">${escape(P.SOURCE.title)}</a>`;
  renderFilters();
  document.querySelector("#content").innerHTML = state.view === "matrix" ? renderMatrix() : renderScreens();
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) {
    if (value !== DEFAULTS[key]) query.set(key, key === "blocked" ? "1" : value);
  }
  history.replaceState(null, "", query.size ? `?${query}` : location.pathname);
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest(".platforms button");
  if (tab && tab.dataset.platform !== state.platform) {
    Object.assign(state, { category: "all", template: "all", version: "all" });
    use(tab.dataset.platform);
    render();
    return;
  }
  const chip = event.target.closest(".chip");
  if (!chip) return;
  state[chip.dataset.key] = chip.dataset.value;
  render();
});

document.addEventListener("change", (event) => {
  if (event.target.id !== "blocked") return;
  state.blocked = event.target.checked;
  render();
});

render();
