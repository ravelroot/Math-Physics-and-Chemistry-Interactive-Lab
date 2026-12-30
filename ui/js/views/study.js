import { button, h, icon, rich } from "../core/dom.js";
import { count, decimal } from "../core/format.js";
import { countStudied, isStudied, score, setStudied } from "../core/progress.js";
import { read, write } from "../core/storage.js";
import { areas, findArea, findModule, loadLesson } from "../content/index.js";
import { buildFigure } from "../engine/figure.js";
import { LEVELS } from "../engine/lesson.js";
import { calculator, exercise, math, paragraphs } from "./blocks.js";
import { header } from "./header.js";
import { kicker, numbered, ring } from "./parts.js";

const PLACE = "eixo.lugar";
const TOPICS = areas.flatMap(({ modules }) => modules).reduce((sum, { topics }) => sum + topics.length, 0);

const levelsOf = (area) => Object.entries(LEVELS).map(([id, name]) => ({ id, name, modules: area.modules.filter((item) => item.level === id) })).filter(({ modules }) => modules.length);

const figureOf = (figure, title) => buildFigure(figure, title).catch((error) => h("p", { class: "figure-error" }, `Esta figura não abriu: ${error.message}`));

function practiced() {
  const { right, total } = score();
  return total ? `${count(total, "exercício feito", "exercícios feitos")}, ${decimal((100 * right) / total, 0)}% de acerto` : "Nenhum exercício feito ainda";
}

export function createStudyView(app) {
  const article = h("div", { class: "article", tabindex: "-1" });
  const view = h("section", { class: "view", "aria-label": "Estudar" }, header("estudar", app), article);
  let shown = "";
  let observer = null;
  let ticket = 0;
  let select = () => {};
  let show = () => {};
  let held = null;
  const narrow = window.matchMedia("(max-width:1080px)");
  for (const name of ["wheel", "touchmove", "pointerdown", "keydown"]) article.addEventListener(name, () => { held = null; }, { passive: true });

  function progressCard(place) {
    const studied = areas.reduce((sum, area) => sum + area.modules.reduce((all, item) => all + countStudied(area.id, item), 0), 0);
    const last = findModule(place.area, place.module);
    const [area, item] = last ? [findArea(place.area), last] : [areas[0], areas[0].modules[0]];
    return h("aside", { class: "card progress-card", "aria-label": "Seu progresso" },
      h("div", { class: "progress-line" }, ring(studied / TOPICS, `${decimal((100 * studied) / TOPICS, 0)}%`),
        h("div", null, h("strong", null, `${decimal(studied, 0)} de ${decimal(TOPICS, 0)} tópicos`), h("span", null, practiced()))),
      h("button", { type: "button", class: "resume", onClick: () => app.go("estudar", area.id, item.id) },
        h("span", null, last ? "Continue de onde parou" : "Comece por aqui"), h("strong", null, item.title), h("small", null, `${area.name}, ${LEVELS[item.level].toLowerCase()}`), icon("next")));
  }

  async function choose(areaId) {
    const place = read(PLACE, {}) ?? {};
    const area = findArea(areaId) ?? findArea(place.area) ?? areas[0];
    const list = h("div", { class: "modules" });
    const levels = h("div", { class: "segments levels", role: "group", "aria-label": "Nível" });
    const lead = h("p", { class: "block-lead" });
    const tiles = areas.map((item) => h("button", { type: "button", class: "subject", onClick: () => app.go("estudar", item.id) },
      h("span", { class: "subject-figure" }), h("strong", null, item.short), h("span", { class: "subject-count" }, count(item.modules.length, "módulo", "módulos"))));

    function showLevel(now, level) {
      write(PLACE, { ...read(PLACE, {}), area: now.id, level });
      const found = levelsOf(now);
      const chosen = found.find(({ id }) => id === level) ?? found[0];
      levels.replaceChildren(...found.map(({ id, name }) => h("button", { type: "button", "aria-pressed": String(id === chosen.id), onClick: () => showLevel(now, id) }, name)));
      list.replaceChildren(...chosen.modules.map((item, i) => {
        const done = countStudied(now.id, item);
        const total = item.topics.length;
        return h("button", { type: "button", class: done === total ? "module done" : "module", onClick: () => app.go("estudar", now.id, item.id) },
          h("span", { class: "module-number" }, numbered(i + 1)), h("strong", null, item.title),
          h("span", { class: "module-topics" }, item.topics.map(([, title]) => title).join(", ")),
          h("span", { class: "module-meta" }, done ? `${done} de ${total} tópicos estudados` : count(total, "tópico", "tópicos")),
          h("span", { class: "module-bar", style: { "--part": done / total } }));
      }));
    }

    select = (id) => {
      const now = findArea(id);
      if (!now) return;
      tiles.forEach((tile, i) => tile.setAttribute("aria-pressed", String(areas[i] === now)));
      lead.textContent = now.lead;
      showLevel(now, (read(PLACE, {}) ?? {}).level);
    };

    article.replaceChildren(h("div", { class: "page chooser" },
      h("header", { class: "hero" },
        h("div", null, kicker(1, "Estudar"), h("h1", null, "O que você quer estudar?"), h("p", { class: "lead" }, "Cada tópico tem uma animação para dar play, uma explicação curta e um exercício resolvido. O progresso fica guardado neste computador.")),
        progressCard(place)),
      h("section", { class: "block" }, kicker(2, "Matéria"), h("div", { class: "subjects", role: "group", "aria-label": "Matéria" }, tiles)),
      h("section", { class: "block" }, h("div", { class: "block-head" }, h("div", null, kicker(3, "Módulos"), lead), levels), list)));
    select(area.id);
    const now = ticket;
    for (const [i, item] of areas.entries()) {
      const figure = await buildFigure({ kind: "space", source: item.figure }, item.name);
      if (now !== ticket) return;
      tiles[i].firstElementChild.append(figure.querySelector("canvas"));
    }
  }

  function topicSection(topic, { key, number, figures, changed }) {
    const tick = h("button", { class: "studied", type: "button", onClick: () => {
      setStudied(key, !isStudied(key));
      dress();
      changed();
    } }, h("span", { class: "tick" }, icon("yes")), h("span"));
    const dress = () => {
      tick.setAttribute("aria-pressed", String(isStudied(key)));
      tick.lastElementChild.textContent = isStudied(key) ? "Estudado" : "Marcar como estudado";
    };
    dress();
    return h("section", { id: `parte-${topic.id}`, class: "part", "aria-labelledby": `titulo-${topic.id}` },
      h("header", { class: "part-head" }, h("span", { "aria-hidden": "true" }, numbered(number)), h("h2", { id: `titulo-${topic.id}` }, topic.title)), figures,
      h("div", { class: "columns" }, h("div", { class: "words" }, paragraphs(topic.words), topic.everyday && h("div", { class: "everyday" }, h("h3", null, "Na prática"), h("p", null, rich(topic.everyday)))), math(topic)),
      topic.calculators.map(calculator),
      topic.exercises.map((item, i) => exercise(item, { key: `${key}/${i + 1}`, number: topic.exercises.length > 1 ? i + 1 : 0 })),
      tick);
  }

  function broken(error) {
    article.dataset.at = "";
    article.replaceChildren(h("div", { class: "page chooser" }, h("header", { class: "hero" }, h("div", null, h("h1", null, "Esta aula não abriu"), h("p", { class: "lead" }, `Confira a conexão e tente de novo. Detalhe: ${error.message}`), h("div", { class: "actions" }, button("Tentar de novo", () => window.location.reload(), "main"), button("Escolher outra aula", () => app.go("estudar")))))));
  }

  function neighbor(area, item, kind, words) {
    if (!item) return h("span");
    return h("button", { type: "button", class: kind, onClick: () => app.go("estudar", area.id, item.id) }, icon(kind), h("span", null, h("small", null, words), h("strong", null, item.title)));
  }

  async function lesson(area, item, topicId) {
    const now = ticket;
    const data = await loadLesson(area.id, item.id);
    const figures = await Promise.all(data.topics.map((topic) => Promise.all(topic.figures.map((figure) => figureOf(figure, topic.title)))));
    if (now !== ticket) return;
    const keys = data.topics.map((topic) => `${area.id}/${item.id}/${topic.id}`);
    const progress = h("div", { class: "progress-line" });
    const links = data.topics.map((topic, i) => h("button", { type: "button", onClick: () => {
      if (narrow.matches) links[0].closest("details").open = false;
      visit(i, true);
    } }, h("span", { class: "tick" }, icon("yes")), h("span", null, topic.title)));
    const refresh = () => {
      const done = keys.filter(isStudied).length;
      progress.replaceChildren(ring(done / keys.length, `${done}/${keys.length}`), h("div", null, h("strong", null, item.title), h("span", null, done === keys.length ? "Módulo concluído" : `${done} de ${keys.length} tópicos estudados`)));
      links.forEach((link, i) => link.classList.toggle("done", isStudied(keys[i])));
    };
    const parts = data.topics.map((topic, i) => topicSection(topic, { key: keys[i], number: i + 1, figures: figures[i], changed: refresh }));
    const mark = (current) => {
      links.forEach((link, i) => link.setAttribute("aria-current", String(i === current)));
      const here = `#/estudar/${area.id}/${item.id}${current > 0 ? `/${data.topics[current].id}` : ""}`;
      if (window.location.hash !== here) window.history.replaceState(null, "", here);
    };
    const visit = (i, smooth) => {
      held = i;
      mark(i);
      parts[i].scrollIntoView({ behavior: smooth && !app.calm() ? "smooth" : "auto" });
    };
    refresh();
    const at = area.modules.indexOf(item);
    article.replaceChildren(h("div", { class: "page lesson" },
      h("nav", { class: "index", "aria-label": "Tópicos e módulos" },
        h("button", { class: "crumb", type: "button", onClick: () => app.go("estudar", area.id) }, icon("back"), area.name),
        h("div", { class: "card" }, progress,
          h("details", { open: !narrow.matches, class: "here" }, h("summary", null, "Tópicos"), links),
          levelsOf(area).map(({ id, name, modules }) => h("details", null, h("summary", null, name, h("span", null, String(modules.length))),
            modules.map((other) => h("button", { type: "button", "aria-disabled": other === item ? "true" : undefined, onClick: () => app.go("estudar", area.id, other.id) }, other.title)))))),
      h("div", { class: "parts" },
        h("header", { class: "chapter" }, kicker(at + 1, `${area.short}, ${LEVELS[item.level].toLowerCase()}`), h("h1", { class: "chapter-title" }, data.title), h("p", { class: "lead" }, rich(data.lead))),
        parts,
        h("nav", { class: "neighbors", "aria-label": "Outros módulos" }, neighbor(area, area.modules[at - 1], "back", "Módulo anterior"), neighbor(area, area.modules[at + 1], "next", "Próximo módulo")))));
    observer?.disconnect();
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) if (isIntersecting && held === null) mark(parts.indexOf(target));
    }, { root: article, rootMargin: "-20% 0px -70% 0px" });
    parts.forEach((part) => observer.observe(part));
    show = (id) => {
      const found = data.topics.findIndex((topic) => topic.id === id);
      if (found >= 0) {
        visit(found, false);
        return;
      }
      held = null;
      article.scrollTop = 0;
      mark(0);
    };
    show(topicId);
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
        if (item) show(topicId);
        else select(areaId);
        return;
      }
      const now = ++ticket;
      observer?.disconnect();
      article.dataset.at = at;
      article.focus({ preventScroll: true });
      if (!item) {
        article.scrollTop = 0;
        await choose(areaId);
        return;
      }
      write(PLACE, { area: area.id, level: item.level, module: item.id });
      try {
        await lesson(area, item, topicId);
      } catch (error) {
        if (now === ticket) broken(error);
      }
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
