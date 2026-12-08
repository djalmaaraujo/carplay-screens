import { escape, pins } from "./screens.js";

const header = (title, { back = true, actions = [] } = {}) => `
  <div class="a-head">${back ? '<span class="a-back">←</span>' : ""}<span class="t">${escape(title)}</span>${actions.map((a) => `<span class="a-act">${escape(a)}</span>`).join("")}</div>`;

const row = ([title, detail]) => `
  <div class="a-row"><span class="img"></span><span class="tx"><div>${escape(title)}</div>${detail ? `<em>${escape(detail)}</em>` : ""}</span></div>`;

const buttons = (labels) => `<div class="a-btns">${labels.map((l, i) => `<span class="a-btn${i === 0 ? " p" : ""}">${escape(l)}</span>`).join("")}</div>`;

const tiles = (items, cls = "") => `<div class="a-tiles ${cls}">${items.map((t) => `<div class="a-tile"><i></i><span>${escape(t)}</span></div>`).join("")}</div>`;

const map = (inner = "") => `<div class="map a-map">${inner}</div>`;

const qr = () => `<div class="a-qr">${Array.from({ length: 49 }, (_, i) => `<i${(i * 7 + (i >> 2)) % 3 === 0 ? ' class="on"' : ""}></i>`).join("")}</div>`;

const signin = (c) => ({
  pin: `<div class="a-pin">${escape(c.code)}</div>`,
  qr: qr(),
  input: '<div class="field a-field">name@example.com</div>',
  phone: '<div class="a-phone">📱</div>',
})[c.method];

const section = (s) => `<div class="sec">${escape(s.header)}</div>` + ({
  rows: () => s.items.map(row).join(""),
  chips: () => `<div class="a-chips">${s.items.map((c) => `<span>${escape(c)}</span>`).join("")}</div>`,
  tiles: () => tiles(s.items, "strip"),
})[s.kind]();

const player = (c) => `
  <div class="np"><span class="art"></span><div class="info"><b>${escape(c.title)}</b><span>${escape(c.sub)}</span>
  <div class="bar"><i style="width:${Math.round(c.progress * 100)}%"></i></div>
  <div class="ctl a-ctl">${c.buttons.map((b) => `<span>${escape(b)}</span>`).join("")}</div></div></div>`;

export const DRAW = {
  list: (c) => header(c.title, { back: false, actions: ["⋮"] }) + c.sections.map(([h, rows]) =>
    (h ? `<div class="sec">${escape(h)}</div>` : "") + rows.map(row).join("")).join(""),

  grid: (c) => header(c.title, { back: false }) + tiles(c.tiles.slice(0, 6)),

  sectioned: (c) => header(c.title, { back: false }) + `<div class="a-scroll">${c.sections.map(section).join("")}</div>`,

  pane: (c) => header(c.title) + `<div class="a-pane"><div class="kv">${c.rows.map(([k, v]) => `<span>${escape(k)}</span><span>${escape(v)}</span>`).join("")}</div><span class="a-img"></span></div>` + buttons(c.buttons.slice(0, 2)),

  message: (c) => header(c.title) + `<div class="center"><span class="a-icon"></span><span>${escape(c.text)}</span>${buttons(c.buttons)}</div>`,

  longmessage: (c) => header(c.title) + `<div class="a-long">${escape(c.text)}</div>` + buttons(c.buttons),

  search: (c) => `<div class="a-head"><span class="a-back">←</span><span class="field a-search">${escape(c.query)}</span></div>` + c.results.map(row).join(""),

  signin: (c) => header(c.title) + `<div class="a-signin"><div class="center"><span>${escape(c.text)}</span>${buttons(c.buttons)}</div>${signin(c)}</div>`,

  tab: (c) => `<div class="a-tabs">${c.tabs.map((t, i) => `<span class="${i === c.active ? "on" : ""}">${escape(t)}</span>`).join("")}</div>` + c.rows.map(row).join(""),

  placelist: (c) => `<div class="split"><div class="side a-card">${header(c.title)}${c.places.map(([name, d], i) => row([`${i + 1}. ${name}`, d])).join("")}</div>${map(pins(c.places.length))}</div>`,

  mapcontent: (c) => `<div class="a-full">${map(`<span class="route"></span><span class="me"></span>
    <div class="a-float a-card">${header(c.title)}${c.rows.map(row).join("")}${buttons([c.button])}</div>
    <div class="mapbtns"><span>+</span><span>−</span><span>✥</span></div>`)}</div>`,

  navigation: (c) => `<div class="a-full">${map(`<span class="route"></span><span class="me"></span>
    <div class="a-route"><b>↱ ${escape(c.maneuver)}</b><span>${escape(c.road)}</span></div>
    <div class="a-eta">${escape(c.eta)}</div>
    <div class="a-strip"><span>🔍</span><span>⋯</span></div>
    <div class="mapbtns"><span>+</span><span>−</span><span>✥</span></div>`)}</div>`,

  mediaplayback: (c) => header("Now playing", { actions: ["☰"] }) + player(c),

  mediabrowse: (c) => `<div class="a-tabs">${c.tabs.map((t, i) => `<span class="${i === c.active ? "on" : ""}">${escape(t)}</span>`).join("")}</div>` +
    `<div class="a-art">${c.tiles.map((t) => `<div><i></i><span>${escape(t)}</span></div>`).join("")}</div>`,

  mediaplayer: (c, app) => header(app.name, { actions: ["Queue"] }) + player(c),

  notification: (c, app) => `<div class="a-full">${map('<span class="route"></span><span class="me"></span>')}
    <div class="a-hun"><div class="a-hun-top"><span class="a-avatar">${escape(c.from[0])}</span><span><b>${escape(c.from)}</b><em>${escape(app.name)}</em></span></div>
    <span>${escape(c.text)}</span>${buttons(c.buttons)}</div></div>`,

  parked: (c) => `<div class="a-parked ${c.kind}"><span class="a-pill">Parked</span><b>${escape(c.title)}</b>
    ${c.kind === "game" ? '<span class="a-road"></span><span class="a-kart"></span>' : '<span class="a-playbtn">▶</span><div class="bar"><i style="width:35%"></i></div>'}</div>`,
};

export function screen(app, templateId) {
  const content = app.content[templateId];
  if (!content) return "";
  return `<div class="car android" style="--tint:${app.color}" role="img" aria-label="${escape(app.name)} ${escape(templateId)} screen">
    <div class="dock"><i class="launcher"></i><i class="on"></i><i></i><i class="mic"></i><span class="clock">9:41</span></div>
    <div class="scr">${DRAW[templateId](content, app)}</div></div>`;
}
