import { PALETTES, choosePalette, currentPalette, toggleTheme } from "../core/appearance.js";
import { h, icon } from "../core/dom.js";
import { canFullscreen, canPop, toggleFullscreen } from "../core/host.js";

const TABS = [["laboratorio", "Laboratório", "lab"], ["estudar", "Estudar", "study"], ["exercicios", "Exercícios", "practice"]];
const ICON = new URL("../../img/icone.svg", import.meta.url).href;

function paletteMenu(id) {
  const options = PALETTES.map(({ id: palette, label, colors }) => h("button", { type: "button", class: "swatch", "aria-label": label, onClick: () => { choosePalette(palette); mark(); } },
    h("span", { class: "swatch-colors", "aria-hidden": "true" }, colors.map((color) => h("i", { style: { background: color } })))));
  const mark = () => options.forEach((node, i) => node.setAttribute("aria-pressed", String(PALETTES[i].id === currentPalette())));
  return h("div", { id, class: "menu", popover: "auto", role: "group", "aria-label": "Paleta de cores", onBeforetoggle: mark }, h("h2", null, "Paleta de cores"), h("div", { class: "swatches" }, options));
}

export function header(current, app) {
  const menu = `paletas-${current}`;
  return h("header", { class: "topbar" },
    h("div", { class: "brand" }, h("img", { src: ICON, alt: "", width: 32, height: 32 }), h("p", null, "Eixo")),
    h("nav", { class: "tabs", "aria-label": "Partes do Eixo" }, TABS.map(([id, text, shape]) => h("button", { type: "button", "aria-current": id === current ? "page" : undefined, onClick: () => app.go(id) }, icon(shape), text))),
    h("div", { class: "topbar-end" },
      h("button", { class: "search-open", type: "button", title: "Buscar (/)", onClick: () => app.search() }, icon("search"), h("span", null, "Buscar tópicos"), h("kbd", { "aria-hidden": "true" }, "/")),
      canPop && h("button", { class: "btn icon ghost", type: "button", "aria-label": "Paleta de cores", title: "Paleta de cores", popovertarget: menu }, icon("palette")),
      h("button", { class: "btn icon ghost theme", type: "button", "aria-label": "Trocar entre tema claro e escuro", title: "Tema claro ou escuro", onClick: toggleTheme }, icon("moon"), icon("sun")),
      canFullscreen && h("button", { class: "btn icon ghost fullscreen", type: "button", "aria-label": "Tela cheia", title: "Tela cheia (F11)", onClick: toggleFullscreen }, icon("full"))),
    canPop && paletteMenu(menu));
}
