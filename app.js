import { APPS, CATEGORIES, SOURCE, TEMPLATES } from "./data.js";
import { escape, screen } from "./screens.js";

const VERSIONS = [
  { id: "all", name: "Any iOS" },
  { id: "26.4", name: "iOS 26.4" },
  { id: "27", name: "iOS 27" },
];

const state = { category: "all", template: "all", version: "all", view: "screens", blocked: false };

const params = new URLSearchParams(location.search);
for (const key of Object.keys(state)) {
  if (params.has(key)) state[key] = key === "blocked" ? params.get(key) === "1" : params.get(key);
}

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
    chips("Version", VERSIONS, state.version) +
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
        const badge = a.since ? `<span class="badge ver">iOS ${a.since}+</span>` : '<span class="badge ok">allowed</span>';
        out.push(`<article class="card">
          <header><div><h3>${escape(app.name)} · ${escape(t.name)}</h3><div class="meta">${escape(app.kind)}</div></div>${badge}</header>
          ${screen(app, t.id)}
          <p><code>${t.api}</code> · ${escape(t.about)}</p>
          <div class="meta">Category: ${escape(cat.name)} · max depth ${cat.depth}${cat.depthNote ? ` (${escape(cat.depthNote)})` : ""}</div>
        </article>`);
      } else if (!a.allowed && state.blocked && (state.template !== "all" || app === APPS.find((x) => x.category === app.category))) {
        out.push(`<article class="card blocked">
          <header><div><h3>${escape(cat.name)} · ${escape(t.name)}</h3><div class="meta">${escape(t.api)}</div></div><span class="badge no">not allowed</span></header>
          <p>Apps with this entitlement can't show this template. Trying it throws an exception at runtime.</p>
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
    return `<td><span class="dot">●</span>${since ? `<div class="v">iOS ${since}+</div>` : ""}</td>`;
  };
  return `<div class="views"><span class="count">From Apple's template table</span></div>
    <div class="matrix"><table><thead><tr><th>Template</th>${cats.map((c) => `<th>${escape(c.name)}<div class="v">depth ${c.depth}</div></th>`).join("")}</tr></thead>
    <tbody>${temps.map((t) => `<tr><td>${escape(t.name)}<div class="meta"><code>${t.api}</code></div></td>${cats.map((c) => cell(c, t)).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function render() {
  renderFilters();
  document.querySelector("#content").innerHTML = state.view === "matrix" ? renderMatrix() : renderScreens();
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) {
    const fallback = { category: "all", template: "all", version: "all", view: "screens", blocked: false }[key];
    if (value !== fallback) query.set(key, key === "blocked" ? "1" : value);
  }
  history.replaceState(null, "", query.size ? `?${query}` : location.pathname);
}

document.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  state[chip.dataset.key === "view" ? "view" : chip.dataset.key] = chip.dataset.value;
  render();
});

document.addEventListener("change", (event) => {
  if (event.target.id !== "blocked") return;
  state.blocked = event.target.checked;
  render();
});

document.querySelector("#source").innerHTML = `<a href="${SOURCE.url}">${escape(SOURCE.title)}</a>`;
render();
