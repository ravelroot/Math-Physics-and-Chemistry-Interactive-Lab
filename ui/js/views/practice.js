import { button, h, rich } from "../core/dom.js";
import { count, decimal } from "../core/format.js";
import { answerOf, clearProgress, score } from "../core/progress.js";
import { areas, findArea, loadLesson } from "../content/index.js";
import { LEVELS } from "../engine/lesson.js";
import { exercise } from "./blocks.js";
import { header } from "./header.js";

const FILTERS = [["todos", "Todos"], ["novos", "Ainda não fiz"], ["errados", "Errei"]];

export function createPracticeView(app) {
  const article = h("div", { class: "article", tabindex: "-1" });
  const view = h("section", { class: "view explain", "aria-label": "Exercícios" }, header("exercicios", app), article);
  const state = { area: areas[0].id, level: "", module: "", filter: "todos" };
  const card = h("div", { class: "practice-card" });
  const tally = h("p", { class: "progress" });
  let queue = [];
  let at = 0;
  let ticket = 0;

  const selects = {};
  const choose = (key, label, options) => {
    selects[key] = h("select", { onChange: () => { state[key] = selects[key].value; if (key !== "module") state.module = ""; refill(); collect(); } }, options.map(([value, text]) => h("option", { value }, text)));
    return h("label", { class: "field" }, h("span", null, label), selects[key]);
  };

  const subjects = areas.map((area) => h("button", { type: "button", onClick: () => { Object.assign(state, { area: area.id, module: "" }); refill(); collect(); } }, area.short));

  const modulesNow = () => findArea(state.area).modules.filter((item) => !state.level || item.level === state.level);

  function refill() {
    subjects.forEach((node, i) => node.setAttribute("aria-pressed", String(areas[i].id === state.area)));
    selects.module.replaceChildren(h("option", { value: "" }, "Todos os módulos"), ...modulesNow().map((item) => h("option", { value: item.id }, item.title)));
    selects.module.value = state.module;
  }

  function report() {
    const { right, total } = score();
    tally.replaceChildren(total ? `${count(total, "exercício feito", "exercícios feitos")}, ${decimal((100 * right) / total, 0)}% de acerto` : "Tente resolver antes de abrir os passos. Depois marque se acertou.");
  }

  async function collect() {
    const now = ++ticket;
    const chosen = modulesNow().filter((item) => !state.module || item.id === state.module);
    const lessons = await Promise.all(chosen.map((item) => loadLesson(state.area, item.id)));
    if (now !== ticket) return;
    queue = lessons.flatMap((lesson, i) => lesson.topics.flatMap((topic) => topic.exercises.map((item, k) => ({ item, topic, module: chosen[i], key: `${state.area}/${chosen[i].id}/${topic.id}/${k + 1}` }))))
      .filter(({ key }) => state.filter === "todos" || (state.filter === "novos" ? answerOf(key) === undefined : answerOf(key) === false));
    at = 0;
    show();
  }

  function show() {
    report();
    if (!queue.length) {
      card.replaceChildren(h("p", { class: "empty" }, state.filter === "errados" ? "Nenhum exercício marcado como errado aqui." : "Nenhum exercício novo aqui. Troque o módulo ou veja todos."));
      return;
    }
    const { item, topic, module, key } = queue[at];
    card.replaceChildren(
      h("div", { class: "practice-head" }, h("span", null, `${decimal(at + 1, 0)} de ${decimal(queue.length, 0)}`), h("button", { type: "button", class: "crumb", onClick: () => app.go("estudar", state.area, module.id, topic.id) }, `${module.title}: ${topic.title}`)),
      exercise(item, { key, number: at + 1, done: report }),
      h("div", { class: "actions practice-nav" }, button("Anterior", () => move(-1), "quiet"), button("Próximo", () => move(1), "main"), button("Sortear", () => { at = Math.floor(Math.random() * queue.length); show(); }, "quiet")));
  }

  function move(way) {
    at = (at + way + queue.length) % queue.length;
    show();
  }

  const filters = FILTERS.map(([value, text]) => h("button", { type: "button", "aria-pressed": String(value === state.filter), onClick: (event) => {
    state.filter = value;
    filters.forEach((node) => node.setAttribute("aria-pressed", String(node === event.currentTarget)));
    collect();
  } }, text));

  article.append(
    h("div", { class: "opening" }, h("h1", null, "Exercícios"), h("p", { class: "lead" }, rich("Todos os exercícios resolvidos, um de cada vez. Abra a solução passo a passo quando precisar."))),
    h("div", { class: "practice" },
      h("div", { class: "practice-filters" }, h("div", { class: "control wide" }, h("span", { class: "control-head" }, "Matéria"), h("div", { class: "segments", role: "group", "aria-label": "Matéria" }, subjects)), choose("level", "Nível", [["", "Todos os níveis"], ...Object.entries(LEVELS)]), choose("module", "Módulo", []), h("div", { class: "control wide" }, h("span", { class: "control-head" }, "Mostrar"), h("div", { class: "segments", role: "group", "aria-label": "Mostrar" }, filters))),
      card, h("div", { class: "practice-foot" }, tally, button("Zerar o progresso", (event) => {
        const node = event.currentTarget;
        if (node.dataset.sure) {
          clearProgress();
          delete node.dataset.sure;
          node.textContent = "Zerar o progresso";
          collect();
        } else {
          node.dataset.sure = "sim";
          node.textContent = "Apagar mesmo? Clique de novo";
        }
      }, "quiet"))));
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
