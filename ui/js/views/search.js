import { h, icon } from "../core/dom.js";
import { plainText } from "../core/format.js";
import { areas } from "../content/index.js";
import { scenes } from "../content/lab.js";

const LIMIT = 40;

function entries() {
  const list = scenes.map((scene) => ({ title: scene.name, place: "Laboratório", route: ["laboratorio", scene.id], weight: 1 }));
  for (const area of areas) for (const item of area.modules) {
    list.push({ title: item.title, place: `${area.name}, módulo`, route: ["estudar", area.id, item.id], weight: 2 });
    for (const [id, title] of item.topics) list.push({ title, place: `${area.name}, ${item.title}`, route: ["estudar", area.id, item.id, id], weight: 0 });
  }
  return list.map((entry) => ({ ...entry, plain: plainText(entry.title), wide: plainText(`${entry.title} ${entry.place}`) }));
}

export function rank(list, query) {
  const words = plainText(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return list.map((entry) => {
    if (!words.every((word) => entry.wide.includes(word))) return null;
    const points = words.reduce((sum, word) => sum + (entry.plain.startsWith(word) ? 6 : entry.plain.includes(` ${word}`) ? 4 : entry.plain.includes(word) ? 2 : 0), entry.weight);
    return { entry, points: points - entry.plain.length / 100 };
  }).filter(Boolean).sort((a, b) => b.points - a.points).slice(0, LIMIT).map(({ entry }) => entry);
}

export function createSearch(app) {
  let list = null;
  let found = [];
  let at = 0;
  const input = h("input", { type: "search", placeholder: "Pitágoras, derivada, pH, engrenagens…", "aria-label": "Buscar tópicos", autocomplete: "off", spellcheck: "false", onInput: () => update() });
  const results = h("ul", { class: "search-results" });
  const status = h("p", { class: "search-status", "aria-live": "polite" });
  const dialog = h("dialog", { class: "search", "aria-label": "Buscar", onClick: (event) => { if (event.target === dialog) close(); } },
    h("div", { class: "search-box" }, h("div", { class: "search-field" }, icon("search"), input, h("button", { class: "btn icon ghost", type: "button", "aria-label": "Fechar a busca", onClick: () => close() }, icon("close"))), status, results));

  function update() {
    found = rank(list, input.value);
    at = 0;
    status.textContent = input.value.trim() ? (found.length ? "" : "Nada com esse nome. Tente uma palavra só.") : "Digite o nome de um tópico, módulo ou simulação.";
    results.replaceChildren(...found.map((entry) => h("li", null, h("button", { type: "button", onClick: () => pick(entry) }, h("strong", null, entry.title), h("span", null, entry.place)))));
    mark();
  }

  const mark = () => [...results.children].forEach((node, i) => node.classList.toggle("current", i === at));

  function pick(entry) {
    close();
    app.go(...entry.route);
  }

  function close() {
    dialog.close();
  }

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      at = (at + (event.key === "ArrowDown" ? 1 : -1) + found.length) % (found.length || 1);
      mark();
      results.children[at]?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && event.target === input && found[at]) {
      event.preventDefault();
      pick(found[at]);
    }
    event.stopPropagation();
  });

  return {
    open() {
      list ??= entries();
      if (!dialog.isConnected) document.body.append(dialog);
      if (dialog.open) return;
      input.value = "";
      update();
      dialog.showModal();
      input.focus();
    },
  };
}
