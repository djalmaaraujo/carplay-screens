const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const row = ([title, detail], chevron = true) => `
  <div class="row"><span class="img"></span><span class="tx"><div>${escape(title)}</div>${detail ? `<em>${escape(detail)}</em>` : ""}</span>${chevron ? '<span class="chev">›</span>' : ""}</div>`;

const nav = (title, extra = "", back = false) => `
  <div class="nav">${back ? '<span class="back">‹</span>' : ""}<span class="t">${escape(title)}</span>${extra}</div>`;

const buttons = (labels, primaryFirst = true, cls = "btns") =>
  `<div class="${cls}">${labels.map((label, i) => `<span class="btn${primaryFirst && i === 0 ? " p" : ""}">${escape(label)}</span>`).join("")}</div>`;

const behind = (app) => `<div class="ghost">${nav(app.name)}${row(["…", ""], false)}${row(["…", ""], false)}</div>`;

const pins = (count) => Array.from({ length: count }, (_, i) =>
  `<span class="pin" style="left:${22 + i * 22}%;top:${30 + ((i * 37) % 40)}%"><b>${i + 1}</b></span>`).join("");

export const DRAW = {
  list: (c) => nav(c.title, '<span class="nb">⚙︎</span>') + c.sections.map(([header, rows]) =>
    (header ? `<div class="sec">${escape(header)}</div>` : "") + rows.map((r) => row(r)).join("")).join(""),

  grid: (c) => nav(c.title) + `<div class="tiles">${c.tiles.slice(0, 8).map((t) => `<div class="tile"><i></i><span>${escape(t)}</span></div>`).join("")}</div>`,

  tabbar: (c) => nav(c.title) + c.rows.map((r) => row(r)).join("") +
    `<div class="tabs">${c.tabs.map((t, i) => `<span class="${i === c.active ? "on" : ""}">${escape(t)}</span>`).join("")}</div>`,

  information: (c) => nav(c.title, "", true) + `<div class="kv">${c.kv.map(([k, v]) => `<span>${escape(k)}</span><span>${escape(v)}</span>`).join("")}</div>` +
    buttons(c.buttons.slice(0, 3), true, "bottom"),

  alert: (c, app) => behind(app) + `<div class="modal"><div class="box"><b>${escape(c.title)}</b>${c.buttons.map((b, i) => `<span class="btn${i === 0 ? " p" : ""}">${escape(b)}</span>`).join("")}</div></div>`,

  actionsheet: (c, app) => behind(app) + `<div class="modal sheet"><div class="box"><b>${escape(c.title)}</b>${c.buttons.map((b) => `<span class="btn">${escape(b)}</span>`).join("")}<span class="btn">Cancel</span></div></div>`,

  voice: (c) => `<div class="center"><div class="wave"><i></i><i></i><i></i><i></i><i></i></div><b>${escape(c.state)}</b><span class="sub">${escape(c.sub)}</span>${c.buttons ? buttons(c.buttons) : ""}</div>`,

  nowplaying: (c) => nav("Now Playing", '<span class="nb">Queue</span>', true) + `
    <div class="np"><span class="art"></span><div class="info"><b>${escape(c.title)}</b><span>${escape(c.sub)}</span>
    <div class="bar"><i style="width:${Math.round(c.progress * 100)}%"></i></div>
    <div class="ctl">${c.buttons.map((b) => `<span>${escape(b)}</span>`).join("")}</div></div></div>`,

  contact: (c) => nav("", "", true) + `<div class="center"><span class="avatar">${escape(c.name.split(" ").map((p) => p[0]).join("").slice(0, 2))}</span><b>${escape(c.name)}</b><span class="sub">${escape(c.sub)}</span>${buttons(c.buttons)}</div>`,

  poi: (c) => nav(c.title) + `<div class="split"><div class="side">${c.places.map((p, i) => row([`${i + 1}. ${p}`, ""], false)).join("")}</div><div class="map">${pins(c.places.length)}</div></div>`,

  map: (c) => `<div class="map" style="margin:-8px -10px"><span class="route"></span><span class="me"></span>
    <div class="maneuver"><b>↱ ${escape(c.maneuver)}</b><span>${escape(c.road)}</span></div>
    <div class="mapnav"><span class="btn">Search</span><span class="btn">End</span></div>
    <div class="eta">${escape(c.eta)}</div>
    <div class="mapbtns"><span>+</span><span>−</span><span>◎</span></div></div>`,

  search: (c) => nav("Search", "", true) + `<div class="field">${escape(c.query)}</div>` + c.results.map((r) => row(r)).join(""),
};

export function screen(app, templateId) {
  const content = app.content[templateId];
  if (!content) return "";
  const draw = DRAW[templateId];
  return `<div class="car" style="--tint:${app.color}" role="img" aria-label="${escape(app.name)} ${escape(templateId)} screen">
    <div class="dock"><span class="clock">9:41</span><i></i><i class="on"></i><i></i><i></i></div>
    <div class="scr">${draw(content, app)}</div></div>`;
}

export { escape };
