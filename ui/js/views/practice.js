import { button, h } from "../core/dom.js";
import { count, decimal } from "../core/format.js";
import { answerOf, clearProgress, score } from "../core/progress.js";
import { areas, findArea, loadLesson } from "../content/index.js";
import { LEVELS } from "../engine/lesson.js";
import { exercise } from "./blocks.js";
import { header } from "./header.js";
import { kicker, ring } from "./parts.js";

const FILTERS = [["todos", "Todos"], ["novos", "Ainda não fiz"], ["errados", "Errei"]];

export function createPracticeView(app) {
  const article = h("div", { class: "article", tabindex: "-1" });
  const view = h("section", { class: "view", "aria-label": "Exercícios" }, header("exercicios", app), article);
  const state = { area: areas[0].id, level: "", module: "", filter: "todos" };
  const card = h("div", { class: "practice-card" });
  const tally = h("div", { class: "progress-line" });
  const brief = h("span");
  const phone = window.matchMedia("(max-width:640px),(max-width:1080px) and (max-height:500px)");
  let queue = [];
  let at = 0;
  let ticket = 0;

  const selects = {};
  const choose = (key, label, options) => {
    selects[key] = h("select", { onChange: () => { state[key] = selects[key].value; if (key !== "module") state.module = ""; refill(); collect(); } }, options.map(([value, text]) => h("option", { value }, text)));
    return h("label", { class: "field" }, h("span", null, label), selects[key]);
  };

  const subjects = areas.map((area) => h("button", { type: "button", onClick: () => { Object.assign(state, { area: area.id, module: "" }); refill(); collect(); } },
    area.short, h("span", null, decimal(area.modules.reduce((sum, { exercises }) => sum + exercises, 0), 0))));

  const modulesNow = () => findArea(state.area).modules.filter((item) => !state.level || item.level === state.level);

  function refill() {
    subjects.forEach((node, i) => node.setAttribute("aria-pressed", String(areas[i].id === state.area)));
    selects.module.replaceChildren(h("option", { value: "" }, "Todos os módulos"), ...modulesNow().map((item) => h("option", { value: item.id }, item.title)));
    selects.module.value = state.module;
  }

  function report() {
    const { right, total } = score();
    const part = total ? right / total : 0;
    tally.replaceChildren(ring(part, `${decimal(100 * part, 0)}%`), h("div", null,
      h("strong", { class: "progress" }, total ? `${count(total, "exercício feito", "exercícios feitos")}, ${decimal(100 * part, 0)}% de acerto` : "Nenhum exercício feito ainda"),
      h("span", null, "Tente resolver antes de abrir os passos. No fim, marque se acertou.")));
  }

  async function collect() {
    const now = ++ticket;
    const chosen = modulesNow().filter((item) => !state.module || item.id === state.module);
    const only = state.filter !== FILTERS[0][0] && FILTERS.find(([value]) => value === state.filter)[1];
    brief.textContent = [findArea(state.area).short, LEVELS[state.level], state.module && chosen[0]?.title, only].filter(Boolean).join(", ");
    const lessons = await Promise.all(chosen.map((item) => loadLesson(state.area, item.id))).catch((error) => {
      if (now !== ticket) return;
      queue = [];
      report();
      card.replaceChildren(h("div", { class: "card empty" }, h("p", null, `Os exercícios não abriram. Confira a conexão e tente de novo. Detalhe: ${error.message}`), h("div", { class: "actions" }, button("Tentar de novo", () => window.location.reload(), "main"))));
    });
    if (now !== ticket || !lessons) return;
    queue = lessons.flatMap((lesson, i) => lesson.topics.flatMap((topic) => topic.exercises.map((item, k) => ({ item, topic, module: chosen[i], key: `${state.area}/${chosen[i].id}/${topic.id}/${k + 1}` }))))
      .filter(({ key }) => state.filter === "todos" || (state.filter === "novos" ? answerOf(key) === undefined : answerOf(key) === false));
    at = 0;
    show();
  }

  function show() {
    report();
    if (!queue.length) {
      card.replaceChildren(h("p", { class: "card empty" }, state.filter === "errados" ? "Nenhum exercício marcado como errado aqui." : "Nenhum exercício novo aqui. Troque o módulo ou veja todos."));
      return;
    }
    const { item, topic, module, key } = queue[at];
    card.replaceChildren(
      h("div", { class: "practice-head" }, h("span", null, `${decimal(at + 1, 0)} de ${decimal(queue.length, 0)}`), h("button", { type: "button", class: "crumb", onClick: () => app.go("estudar", state.area, module.id, topic.id) }, `${module.title}: ${topic.title}`)),
      exercise(item, { key, number: at + 1, done: report }),
      h("div", { class: "actions practice-nav" }, button("Anterior", () => move(-1)), button("Próximo", () => move(1)), button("Sortear", () => jump(Math.floor(Math.random() * queue.length)))));
  }

  function jump(index) {
    at = index;
    show();
    if (card.getBoundingClientRect().top < article.getBoundingClientRect().top) card.scrollIntoView();
  }

  const move = (way) => jump((at + way + queue.length) % queue.length);

  const filters = FILTERS.map(([value, text]) => h("button", { type: "button", "aria-pressed": String(value === state.filter), onClick: (event) => {
    state.filter = value;
    filters.forEach((node) => node.setAttribute("aria-pressed", String(node === event.currentTarget)));
    collect();
  } }, text));

  const erase = button("Zerar o progresso", () => {
    const sure = erase.dataset.sure;
    if (sure) {
      clearProgress();
      delete erase.dataset.sure;
      collect();
    } else erase.dataset.sure = "sim";
    erase.textContent = sure ? "Zerar o progresso" : "Apagar mesmo? Aperte de novo";
  }, "danger");

  const panel = h("details", null, h("summary", null, "Filtros", brief), h("div", { class: "filters-body" },
    h("section", null, h("h2", null, "Matéria"), h("div", { class: "choices", role: "group", "aria-label": "Matéria" }, subjects)),
    h("section", null, choose("level", "Nível", [["", "Todos os níveis"], ...Object.entries(LEVELS)]), choose("module", "Módulo", [])),
    h("section", null, h("h2", null, "Mostrar"), h("div", { class: "choices", role: "group", "aria-label": "Mostrar" }, filters)),
    h("section", { class: "practice-foot" }, erase)));
  const fit = () => { panel.open = !phone.matches; };
  phone.addEventListener("change", fit);
  fit();

  article.append(h("div", { class: "page" },
    h("header", { class: "hero" },
      h("div", null, kicker(1, "Exercícios"), h("h1", null, "Exercícios resolvidos"), h("p", { class: "lead" }, "Um de cada vez, com a solução passo a passo quando você precisar.")),
      h("aside", { class: "card progress-card", "aria-label": "Seu progresso" }, tally)),
    h("div", { class: "practice" },
      h("aside", { class: "card filters", "aria-label": "Filtros" }, panel), card)));
  refill();

  return {
    element: view,
    title: () => "Exercícios",
    async enter(areaId, moduleId) {
      if (findArea(areaId)) Object.assign(state, { area: areaId, module: moduleId ?? "", level: "" });
      selects.level.value = state.level;
      refill();
      await collect();
      article.focus({ preventScroll: true });
    },
    leave() {
      ticket++;
    },
    key(event) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        if (queue.length) move(event.key === "ArrowRight" ? 1 : -1);
        return true;
      }
      return false;
    },
    escape() {
      app.go("estudar");
      return true;
    },
  };
}
