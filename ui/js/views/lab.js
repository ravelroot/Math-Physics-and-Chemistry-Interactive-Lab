import { button, h, icon } from "../core/dom.js";
import { byTouch } from "../core/host.js";
import { clamp } from "../core/math.js";
import { attachPointer } from "../core/pointer.js";
import { areas, findArea } from "../content/index.js";
import { scenes } from "../content/lab.js";
import { createField } from "../engine/figure.js";
import { NARROW, Orbit, reach } from "../engine/orbit.js";
import { derive, speech, timeline } from "../engine/scene.js";
import { buildSpace, parseSpace } from "../engine/space.js";
import { header } from "./header.js";

const IDLE = 3.5;
const SPIN = 0.16;
const MOMENTS = [0, 0.25, 0.5, 0.75, 1];
const FARTHEST = 1.45;

async function modelOf({ source, sim }) {
  if (sim) return (await import("../sims/index.js")).createSim(sim);
  const scene = parseSpace(source);
  const [azimuth, elevation] = scene.settings.cam ?? [0.7, 0.42];
  return {
    state: scene.state, controls: scene.controls, view: { distance: scene.settings.alcance ?? 9, azimuth, elevation }, still: scene.settings.parado, play: timeline(scene),
    parts: () => { derive(scene); return buildSpace(scene); }, caption: () => speech(scene),
  };
}

function measure(model) {
  if (!model.play?.set) return reach(model.parts());
  const start = model.play.get();
  const sizes = MOMENTS.map((part) => {
    model.play.set(part);
    return reach(model.parts());
  });
  model.play.set(start);
  return Math.max(...sizes);
}

export function createLabView(app, stage) {
  const camera = new Orbit({ min: 1.5, max: 60 });
  const narrow = window.matchMedia("(max-width:1080px)");
  const upright = window.matchMedia("(orientation:portrait)");
  const low = window.matchMedia("(max-width:1080px) and (max-height:500px)");
  const place = h("p", { class: "scene-place" });
  const title = h("h1");
  const note = h("p");
  const words = h("p", { class: "scene-words" });
  const fields = h("div", { class: "fields-list" });
  const tags = h("div", { class: "tags", "aria-hidden": "true" });
  const heading = h("strong");
  const counter = h("span", { class: "statusbar-count" });
  const method = h("span");
  let scene = null;
  let model = null;
  let controls = [];
  let playing = false;
  let idle = IDLE;
  let running = false;
  let last = 0;
  let ticket = 0;
  let nodes = [];

  const tool = (name, label, onClick, extra = {}) => h("button", { class: "tool", type: "button", "aria-label": label, title: label, onClick, ...extra }, icon(name));
  const playButton = h("button", { class: "btn main play", type: "button", onClick: () => toggle() });
  const track = h("input", { type: "range", min: 0, max: 1000, step: 1, value: 0, "aria-label": "Linha do tempo", onInput: () => { toggle(false); model.play.set(Number(track.value) / 1000); redraw(true); } });
  const lesson = button("Estudar este assunto", () => app.go("estudar", ...scene.lesson.split("/")), "main");
  const cards = scenes.map((item) => h("button", { type: "button", onClick: () => app.go("laboratorio", item.id) }, item.name));
  const groups = areas.map((area) => [area, scenes.filter((item) => item.area === area.id)]).filter(([, list]) => list.length);

  const sides = {
    left: { panel: h("aside", { class: "side side-left", "aria-label": "Simulações" }, groups.map(([area, list]) => h("details", { open: true }, h("summary", null, area.short, h("span", null, String(list.length))), list.map((item) => cards[scenes.indexOf(item)])))) },
    right: { panel: h("aside", { class: "side side-right", "aria-label": "Simulação aberta" },
      h("section", null, place, title, note, lesson),
      h("section", null, h("h2", null, "Agora"), words),
      h("section", null, h("h2", null, "Ajustes"), fields)) },
  };
  sides.left.button = tool("list", "Mostrar ou esconder as simulações", () => open("left"));
  sides.right.button = tool("tune", "Mostrar ou esconder os ajustes", () => open("right"));

  const view = h("section", { class: "view lab", "aria-label": "Laboratório" },
    header("laboratorio", app), sides.left.panel,
    h("div", { class: "stage" }, stage.canvas, tags,
      h("div", { class: "toolbar", role: "group", "aria-label": "Controles da simulação" },
        sides.left.button, h("i"), tool("back", "Simulação anterior (←)", () => step(-1)), playButton, track, tool("next", "Próxima simulação (→)", () => step(1)), h("i"),
        tool("hide", "Esconder a interface (H)", () => clean(true)), sides.right.button),
      button("Mostrar a interface", () => clean(false), "restore")),
    sides.right.panel,
    h("footer", { class: "statusbar" }, heading, counter, method, h("span", { class: "statusbar-keys" }, byTouch() ? "Arraste para girar e afaste dois dedos para aproximar." : "Arraste para girar, use a roda para aproximar. Espaço pausa, H esconde a interface.")));

  const span = () => camera.fit(1, stage.canvas.clientWidth || 1, stage.canvas.clientHeight || 1);

  function open(name, on = view.classList.contains(`no-${name}`)) {
    const before = span();
    view.classList.toggle(`no-${name}`, !on);
    sides[name].button.setAttribute("aria-expanded", String(on));
    if (narrow.matches) camera.zoom(Math.log(span() / before));
    if (on && narrow.matches) open(name === "left" ? "right" : "left", false);
    if (on && scene) cards[scenes.indexOf(scene)].scrollIntoView({ block: "nearest" });
  }

  const clean = (on) => view.classList.toggle("clean", on);

  function fit() {
    open("left", !narrow.matches);
    open("right", !narrow.matches);
  }

  function framed() {
    const { distance } = model.view;
    const { clientWidth: width, clientHeight: height } = stage.canvas;
    if ((!upright.matches && !low.matches) || !width || !height) return distance;
    return clamp(camera.fit(measure(model), width, height), distance * (model.play?.set ? NARROW : 1), distance * FARTHEST);
  }

  function step(way) {
    app.go("laboratorio", scenes[(scenes.indexOf(scene) + way + scenes.length) % scenes.length].id);
  }

  function toggle(on = !playing) {
    if (on && model.play?.set && !model.play.loop && model.play.get() >= 0.999) model.play.set(0);
    playing = on;
    playButton.replaceChildren(icon(on ? "pause" : "play"), on ? "Pausar" : "Reproduzir");
  }

  function label(list) {
    const project = camera.projector(stage.canvas.clientWidth, stage.canvas.clientHeight);
    while (nodes.length < list.length) {
      const node = h("span", { class: "tag" });
      nodes.push(node);
      tags.append(node);
    }
    nodes.forEach((node, i) => {
      const item = list[i];
      node.hidden = !item;
      if (!item) return;
      const [x, y, , size] = project(item.at);
      if (node.textContent !== item.text) node.textContent = item.text;
      node.style.setProperty("color", item.color);
      node.style.setProperty("transform", `translate(${x}px, ${y - (item.lift ?? 0) * size - 28}px)`);
    });
  }

  function redraw(sync = false) {
    if (!model) return;
    const parts = model.parts();
    stage.render(parts, camera);
    label(parts.filter((part) => part.type === "label"));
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
    const at = scenes.indexOf(scene);
    camera.place({ target: [0, 0, 0], ...model.view, distance: framed() }, true);
    place.textContent = findArea(scene.area).name;
    title.textContent = scene.name;
    heading.textContent = scene.name;
    note.textContent = scene.note;
    counter.textContent = `Simulação ${at + 1} de ${scenes.length}`;
    method.textContent = scene.sim ? "Calculada em tempo real" : "Desenhada por fórmulas";
    controls = (model.controls ?? []).map((control) => createField(control, model.state, (changed) => {
      if (model.play?.set && changed.kind === "range") toggle(false);
      model.changed?.(changed);
      redraw(true);
    }));
    fields.replaceChildren(...(controls.length ? controls.map((field) => field.node) : [h("p", { class: "field-note" }, "Esta cena não tem ajustes. Gire e aproxime.")]));
    track.hidden = !model.play?.set;
    playButton.hidden = !model.play;
    lesson.hidden = !scene.lesson;
    cards.forEach((card, i) => card.setAttribute("aria-pressed", String(i === at)));
    cards[at].scrollIntoView({ block: "nearest" });
    if (narrow.matches) open("left", false);
    toggle(Boolean(model.play) && !app.calm());
    redraw(true);
    app.retitle();
  }

  const touch = () => { idle = 0; };
  attachPointer(stage.canvas, {
    drag: (dx, dy) => { touch(); camera.drag(dx, dy); },
    zoom: (amount) => { touch(); camera.zoom(amount); },
  });
  stage.canvas.addEventListener("pointerdown", () => {
    if (narrow.matches) fit();
  });
  narrow.addEventListener("change", fit);
  upright.addEventListener("change", () => { if (model) camera.place({ distance: framed() }); });
  fit();

  return {
    element: view,
    title: () => scene?.name ?? "Laboratório",
    async enter(id) {
      if (!scene || (id && id !== scene.id)) await show(id);
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    },
    leave() {
      running = false;
    },
    key(event) {
      if (event.key === " " && !event.target.closest("button, summary")) toggle();
      else if (event.key.toLowerCase() === "h") clean(!view.classList.contains("clean"));
      else if (event.key === "ArrowRight" && !event.target.matches("input")) step(1);
      else if (event.key === "ArrowLeft" && !event.target.matches("input")) step(-1);
      else return false;
      return true;
    },
    escape() {
      if (view.classList.contains("clean")) {
        clean(false);
        return true;
      }
      const shown = ["left", "right"].find((name) => narrow.matches && !view.classList.contains(`no-${name}`));
      if (shown) open(shown, false);
      return Boolean(shown);
    },
  };
}
