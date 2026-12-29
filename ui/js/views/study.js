import { button, h, icon, rich } from "../core/dom.js";
import { count } from "../core/format.js";
import { isStudied, setStudied } from "../core/progress.js";
import { read, write } from "../core/storage.js";
import { areas, findArea, findModule, loadLesson } from "../content/index.js";
import { buildFigure } from "../engine/figure.js";
import { LEVELS } from "../engine/lesson.js";
import { calculator, exercise, math, paragraphs } from "./blocks.js";
import { header } from "./header.js";

const PLACE = "eixo.lugar";

export function createStudyView(app) {
  const article = h("div", { class: "article", tabindex: "-1" });
  const view = h("section", { class: "view explain", "aria-label": "Estudar" }, header("estudar", app), article);
  let shown = "";
  let observer = null;
  let ticket = 0;
  let select = () => {};

  const levelsOf = (area) => Object.entries(LEVELS).map(([id, name]) => ({ id, name, modules: area.modules.filter((item) => item.level === id) })).filter(({ modules }) => modules.length);

  async function choose(areaId) {
    const place = read(PLACE, {});
    const area = findArea(areaId) ?? findArea(place.area) ?? areas[0];
    const list = h("div", { class: "modules" });
    const levels = h("div", { class: "segments levels", role: "group", "aria-label": "Nível" });
    const lead = h("p", { class: "lead" });
    const last = findModule(place.area, place.module);
    const tiles = areas.map((item) => h("button", { type: "button", class: "subject", onClick: () => app.go("estudar", item.id) },
      h("span", { class: "subject-figure" }), h("strong", null, item.short), h("span", { class: "subject-count" }, count(item.modules.length, "módulo", "módulos"))));

    function showLevel(now, level) {
      write(PLACE, { ...read(PLACE, {}), area: now.id, level });
      const found = levelsOf(now);
      const chosen = found.find(({ id }) => id === level) ?? found[0];
      levels.replaceChildren(...found.map(({ id, name }) => h("button", { type: "button", "aria-pressed": String(id === chosen.id), onClick: () => showLevel(now, id) }, name)));
      list.replaceChildren(...chosen.modules.map((item) => {
        const done = item.topics.filter(([id]) => isStudied(`${now.id}/${item.id}/${id}`)).length;
        return h("button", { type: "button", class: "module", onClick: () => app.go("estudar", now.id, item.id) }, h("strong", null, item.title), h("span", null, done ? `${done} de ${item.topics.length} tópicos estudados` : count(item.topics.length, "tópico", "tópicos")));
      }));
    }

    select = (id) => {
      const now = findArea(id);
      if (!now) return;
      tiles.forEach((tile, i) => tile.setAttribute("aria-pressed", String(areas[i] === now)));
      lead.textContent = now.lead;
      showLevel(now, read(PLACE, {}).level);
    };

    article.replaceChildren(h("div", { class: "chooser" },
      h("div", { class: "chooser-head" }, h("h1", null, "O que você quer estudar?"), last && button(`Continuar em ${last.title}`, () => app.go("estudar", place.area, last.id), "quiet")),
      h("div", { class: "subjects", role: "group", "aria-label": "Matéria" }, tiles),
      h("div", { class: "chooser-line" }, lead, levels), list));
    select(area.id);
    const now = ticket;
    for (const [i, item] of areas.entries()) {
      const figure = await buildFigure({ kind: "space", source: item.figure }, item.name);
      if (now !== ticket) return;
      tiles[i].firstElementChild.append(figure.querySelector("canvas"));
    }
  }

  function topicSection(topic, key) {
    const figures = topic.figures.map((figure) => {
      const slot = h("div", { class: "figure-slot" });
      buildFigure(figure, topic.title).then((node) => slot.replaceWith(node)).catch((error) => slot.replaceWith(h("p", { class: "figure-error" }, `Esta figura não abriu: ${error.message}`)));
      return slot;
    });
    const tick = h("button", { class: "btn quiet studied", type: "button", "aria-pressed": String(isStudied(key)), onClick: () => {
      const on = !isStudied(key);
      setStudied(key, on);
      dress(on);
    } });
    const dress = (on) => {
      tick.setAttribute("aria-pressed", String(on));
      tick.replaceChildren(...(on ? [icon("yes"), "Estudado"] : ["Marcar como estudado"]));
    };
    dress(isStudied(key));
    const formula = math(topic);
    return h("section", { id: `parte-${topic.id}`, class: "part", "aria-labelledby": `titulo-${topic.id}` },
      h("h2", { id: `titulo-${topic.id}` }, topic.title), figures,
      h("div", { class: "columns" }, h("div", { class: "words" }, paragraphs(topic.words), topic.everyday && h("div", { class: "everyday" }, h("h3", null, "Na prática"), h("p", null, rich(topic.everyday)))), formula),
      topic.calculators.map(calculator),
      topic.exercises.map((item, i) => exercise(item, { key: `${key}/${i + 1}`, number: topic.exercises.length > 1 ? i + 1 : 0 })),
      tick);
  }

  async function lesson(area, item, topicId) {
    const now = ticket;
    const data = await loadLesson(area.id, item.id);
    if (now !== ticket) return;
    const parts = data.topics.map((topic) => topicSection(topic, `${area.id}/${item.id}/${topic.id}`));
    const links = data.topics.map((topic, i) => h("button", { type: "button", onClick: () => parts[i].scrollIntoView({ behavior: "smooth" }) }, topic.title));
    const at = area.modules.indexOf(item);
    const [before, after] = [area.modules[at - 1], area.modules[at + 1]];
    const others = Object.entries(LEVELS).map(([level, name]) => [name, area.modules.filter((other) => other.level === level)]).filter(([, list]) => list.length);
    article.replaceChildren(h("div", { class: "body lesson" },
      h("nav", { class: "index", "aria-label": "Tópicos e módulos" },
        h("button", { class: "crumb", type: "button", onClick: () => app.go("estudar", area.id) }, icon("back"), area.name),
        h("details", { open: true, class: "here" }, h("summary", null, item.title), links),
        others.map(([name, list]) => h("details", null, h("summary", null, name), list.map((other) => h("button", { type: "button", "aria-disabled": other === item ? "true" : undefined, onClick: () => app.go("estudar", area.id, other.id) }, other.title))))),
      h("div", { class: "parts" },
        h("div", { class: "chapter" }, h("p", { class: "chapter-level" }, `${area.name}, ${LEVELS[item.level].toLowerCase()}`), h("h1", { class: "chapter-title" }, data.title), h("p", { class: "lead" }, rich(data.lead))),
        parts,
        h("nav", { class: "neighbors", "aria-label": "Outros módulos" }, before && button(before.title, () => app.go("estudar", area.id, before.id), "quiet", { "aria-label": `Módulo anterior: ${before.title}` }), after && button(after.title, () => app.go("estudar", area.id, after.id), "main", { "aria-label": `Próximo módulo: ${after.title}` })))));
    article.querySelector(".neighbors").querySelectorAll(".btn").forEach((node) => (node.classList.contains("main") ? node.append(icon("next")) : node.prepend(icon("back"))));
    observer?.disconnect();
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) if (isIntersecting) links.forEach((link, i) => link.setAttribute("aria-current", String(parts[i] === target)));
    }, { root: article, rootMargin: "-20% 0px -70% 0px" });
    parts.forEach((part) => observer.observe(part));
    if (topicId) document.getElementById(`parte-${topicId}`)?.scrollIntoView();
  }

  return {
    element: view,
    title: () => shown || "Estudar",
    async enter(areaId, moduleId, topicId) {
      const area = findArea(areaId);
      const item = area && findModule(area.id, moduleId);
      const at = item ? `${areaId}/${moduleId}` : "escolha";
      shown = item?.title ?? area?.name ?? "Estudar";
      if (article.dataset.at === at) {
        if (item) document.getElementById(`parte-${topicId}`)?.scrollIntoView();
        else select(areaId);
        return;
      }
      ticket++;
      article.dataset.at = at;
      article.scrollTop = 0;
      article.focus({ preventScroll: true });
      if (item) {
        write(PLACE, { area: area.id, level: item.level, module: item.id });
        await lesson(area, item, topicId);
      } else await choose(areaId);
    },
    leave() {
      ticket++;
      observer?.disconnect();
      article.dataset.at = "";
      article.replaceChildren();
    },
    escape() {
      const [, , area, module] = window.location.hash.split("/");
      if (module) app.go("estudar", area);
      else app.go("laboratorio");
      return true;
    },
  };
}
