import { h, icon } from "../core/dom.js";
import { toggleFullscreen } from "../core/host.js";

const TABS = [["laboratorio", "Laboratório"], ["estudar", "Estudar"], ["exercicios", "Exercícios"]];

export function header(current, app, ...end) {
  return h("header", { class: "bar" },
    h("img", { class: "bar-logo", src: "img/logo.svg", alt: "", width: 32, height: 32 }),
    h("p", { class: "bar-title" }, "Eixo"),
    h("nav", { class: "tabs", "aria-label": "Partes do Eixo" }, TABS.map(([id, text]) => h("button", { type: "button", "aria-current": id === current ? "page" : undefined, onClick: () => app.go(id) }, text))),
    h("div", { class: "bar-end" }, end,
      h("button", { class: "btn quiet bar-search", type: "button", title: "Buscar (/)", onClick: () => app.search() }, icon("search"), h("span", null, "Buscar")),
      h("button", { class: "btn square", type: "button", "aria-label": "Tela cheia", title: "Tela cheia (F11)", onClick: toggleFullscreen }, icon("full"))));
}
