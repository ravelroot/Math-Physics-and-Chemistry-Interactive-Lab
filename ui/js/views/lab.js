import { button, h, icon } from "../core/dom.js";
import { areas } from "../content/index.js";
import { scenes } from "../content/lab.js";
import { createField } from "../engine/figure.js";
import { Orbit } from "../engine/orbit.js";
import { derive, speech, timeline } from "../engine/scene.js";
import { buildSpace, parseSpace } from "../engine/space.js";
import { attachPointer } from "../core/pointer.js";
import { header } from "./header.js";

const IDLE = 3.5;
const SPIN = 0.16;

async function modelOf({ source, sim }) {
  if (sim) return (await import("../sims/index.js")).createSim(sim);
  const scene = parseSpace(source);
  const [azimuth, elevation] = scene.settings.cam ?? [0.7, 0.42];
  return {
    state: scene.state, controls: scene.controls, view: { distance: scene.settings.alcance ?? 9, azimuth, elevation }, still: scene.settings.parado, play: timeline(scene),
    parts: () => { derive(scene); return buildSpace(scene); }, caption: () => speech(scene),
  };
}

export function createLabView(app, stage) {
  const title = h("h2");
  const note = h("p");
  const words = h("p", { class: "status" });
  const fields = h("div", { class: "group-body" });
  const tags = h("div", { class: "tags", "aria-hidden": "true" });
  const camera = new Orbit({ min: 1.5, max: 60 });
  const playButton = h("button", { class: "btn main", type: "button", onClick: () => toggle() });
  const track = h("input", { type: "range", min: 0, max: 1000, step: 1, value: 0, "aria-label": "Linha do tempo", onInput: () => { toggle(false); model.play.set(Number(track.value) / 1000); redraw(true); } });
  const browse = h("button", { class: "btn browse", type: "button", "aria-expanded": "false", onClick: () => openDrawer(drawer.hidden) }, "Simulações");
  const panel = h("aside", { class: "panel", "aria-label": "Ajustes da simulação" },
    h("details", { class: "group", open: true }, h("summary", null, "Ajustes"), fields),
    h("p", { class: "hint" }, "Arraste para girar e use a roda para aproximar. Espaço inicia e pausa."));
  let scene = null;
  let model = null;
  let controls = [];
  let playing = false;
  let idle = IDLE;
  let running = false;
  let last = 0;
  let ticket = 0;
  let nodes = [];

  const groups = areas.map((area) => [area, scenes.filter((item) => item.area === area.id)]).filter(([, list]) => list.length);
  const cards = scenes.map((item) => h("button", { type: "button", "data-scene": item.id, onClick: () => app.go("laboratorio", item.id) }, h("strong", null, item.name)));
  const drawer = h("aside", { class: "drawer", "aria-label": "Simulações", hidden: true },
    h("div", { class: "drawer-head" }, h("h2", null, "Simulações"), h("button", { class: "btn square", type: "button", "aria-label": "Fechar as simulações", onClick: () => openDrawer(false) }, icon("close"))),
    h("div", { class: "presets" }, groups.map(([area, list]) => [h("h3", null, area.name), list.map((item) => cards[scenes.indexOf(item)])])));
  const lesson = button("Estudar este assunto", () => app.go("estudar", ...scene.lesson.split("/")), "quiet");
  const panelToggle = h("button", { class: "btn square", type: "button", "aria-label": "Mostrar ou esconder ajustes", title: "Ajustes", "aria-expanded": "true", onClick: () => panelToggle.setAttribute("aria-expanded", String(!view.classList.toggle("closed"))) }, icon("panel"));
  const view = h("section", { class: "view simulation", "aria-label": "Laboratório" },
    header("laboratorio", app, button("Esconder tudo", () => view.classList.add("clean"), "quiet hide-all", { title: "Esconder a interface (H)" }), panelToggle),
    tags, panel, drawer,
    h("div", { class: "caption" }, title, note, words,
      h("div", { class: "timebar" }, playButton, track),
      h("div", { class: "actions" }, browse, lesson, button("Anterior", () => step(-1), "quiet"), button("Próxima", () => step(1), "quiet"))),
    button("Mostrar a interface", () => view.classList.remove("clean"), "restore"));

  function openDrawer(on) {
    drawer.hidden = !on;
    view.classList.toggle("browsing", on);
    browse.setAttribute("aria-expanded", String(on));
    if (on) cards[scenes.indexOf(scene)]?.scrollIntoView({ block: "nearest" });
  }

  function step(way) {
    app.go("laboratorio", scenes[(scenes.indexOf(scene) + way + scenes.length) % scenes.length].id);
  }

  function toggle(on = !playing) {
    if (on && model.play?.set && !model.play.loop && model.play.get() >= 0.999) model.play.set(0);
    playing = on;
    playButton.replaceChildren(icon(on ? "pause" : "play"), on ? "Pausar" : "Reproduzir");
  }

  function place(labels) {
    const project = camera.projector(stage.canvas.clientWidth, stage.canvas.clientHeight);
    while (nodes.length < labels.length) {
      const node = h("span", { class: "tag" });
      nodes.push(node);
      tags.append(node);
    }
    nodes.forEach((node, i) => {
      const label = labels[i];
      node.hidden = !label;
      if (!label) return;
      const [x, y, , size] = project(label.at);
      if (node.textContent !== label.text) node.textContent = label.text;
      node.style.setProperty("color", label.color);
      node.style.setProperty("transform", `translate(${x}px, ${y - (label.lift ?? 0) * size - 26}px)`);
    });
  }

  function redraw(sync = false) {
    if (!model) return;
    const parts = model.parts();
    stage.render(parts, camera);
    place(parts.filter((part) => part.type === "label"));
    if (sync) for (const field of controls) field.sync();
    if (model.play?.set) track.value = model.play.get() * 1000;
    const text = model.caption?.() ?? "";
    if (words.textContent !== text) words.textContent = text;
  }

  function frame(now) {
    if (!running) return;
    const seconds = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    if (playing && model) {
      if (model.play?.set) {
        const part = model.play.get() + seconds / model.play.seconds;
        if (part < 1) model.play.set(part);
        else if (model.play.loop) model.play.set(part % 1);
        else {
          model.play.set(1);
          toggle(false);
        }
      }
      model.play?.step?.(seconds);
    }
    idle += seconds;
    if (idle > IDLE && !model?.still && !app.calm()) camera.goal.azimuth += seconds * SPIN;
    camera.update(seconds);
    redraw(playing);
    requestAnimationFrame(frame);
  }

  async function show(id) {
    const now = ++ticket;
    const next = scenes.find((item) => item.id === id) ?? scenes[0];
    const made = await modelOf(next);
    if (now !== ticket) return;
    scene = next;
    model = made;
    camera.place({ target: [0, 0, 0], ...model.view }, true);
    title.textContent = scene.name;
    note.textContent = scene.note;
    controls = (model.controls ?? []).map((control) => createField(control, model.state, (changed) => {
      if (model.play?.set && changed.kind === "range") toggle(false);
      model.changed?.(changed);
      redraw(true);
    }));
    fields.replaceChildren(...(controls.length ? controls.map((field) => field.node) : [h("p", { class: "field-note" }, "Esta cena não tem ajustes. Gire e aproxime.")]));
    track.hidden = !model.play?.set;
    playButton.hidden = !model.play;
    lesson.hidden = !scene.lesson;
    cards.forEach((card) => card.setAttribute("aria-pressed", String(card.dataset.scene === scene.id)));
    toggle(Boolean(model.play) && !app.calm());
    redraw(true);
    app.retitle();
  }

  const touch = () => { idle = 0; };
  attachPointer(stage.canvas, {
    drag: (dx, dy) => { if (running) { touch(); camera.drag(dx, dy); } },
    zoom: (amount) => { if (running) { touch(); camera.zoom(amount); } },
  });
  if (window.innerWidth < 860) panelToggle.click();

  return {
    element: view,
    title: () => scene?.name ?? "Laboratório",
    async enter(id) {
      stage.canvas.hidden = false;
      openDrawer(false);
      if (!scene || (id && id !== scene.id)) await show(id);
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    },
    leave() {
      running = false;
      stage.canvas.hidden = true;
    },
    key(event) {
      if (event.key === " " && !event.target.closest("button, summary")) toggle();
      else if (event.key.toLowerCase() === "h") view.classList.toggle("clean");
      else if (event.key === "ArrowRight" && !event.target.matches("input")) step(1);
      else if (event.key === "ArrowLeft" && !event.target.matches("input")) step(-1);
      else return false;
      return true;
    },
    escape() {
      if (view.classList.contains("clean")) view.classList.remove("clean");
      else if (!drawer.hidden) openDrawer(false);
      else return false;
      return true;
    },
  };
}
