import { h, icon } from "../core/dom.js";
import { decimal } from "../core/format.js";
import { paintSpace } from "./canvas3.js";
import { Orbit } from "./orbit.js";
import { Pen } from "./pen.js";
import { dragPlane, drawPlane, parsePlane } from "./plane.js";
import { derive, speech, timeline } from "./scene.js";
import { buildSpace, parseSpace } from "./space.js";

const SPEEDS = [1, 2, 0.5];

export const amount = ({ step, unit }, value) => {
  const digits = Math.max(0, Math.min(4, Math.ceil(-Math.log10(step) - 1e-9)));
  return `${decimal(value, digits)}${unit ? ` ${unit}` : ""}`;
};

export function createField(control, state, changed) {
  if (control.kind === "segments") {
    const buttons = control.options.map(([value, text]) => h("button", { type: "button", onClick: () => { state[control.key] = value; changed(control); } }, text));
    return { node: h("div", { class: "control wide" }, h("span", { class: "control-head" }, control.label), h("div", { class: "segments", role: "group", "aria-label": control.label }, buttons)), sync: () => buttons.forEach((node, i) => node.setAttribute("aria-pressed", String(control.options[i][0] === state[control.key]))) };
  }
  if (control.kind === "button") return { node: h("button", { class: "btn", type: "button", onClick: () => { control.run(state); changed(control); } }, control.label), sync: () => {} };
  const value = h("output");
  const input = h("input", { type: "range", min: control.min, max: control.max, step: control.step, "aria-label": control.label, onInput: () => { state[control.key] = Number(input.value); changed(control); } });
  return { node: h("label", { class: "control" }, h("span", { class: "control-head" }, control.label, value), input), sync: () => {
    input.value = state[control.key];
    value.textContent = control.format ? control.format(state[control.key]) : amount(control, state[control.key]);
  } };
}

export function planeModel(source) {
  const scene = parsePlane(source);
  return {
    state: scene.state, controls: scene.controls, ratio: scene.settings.razao ?? 2.1, play: timeline(scene),
    prepare: () => derive(scene), draw: (pen) => drawPlane(pen, scene), caption: () => speech(scene), spoken: Boolean(scene.caption || scene.acts),
    drag: scene.drags.length ? (px, py, begin) => dragPlane(scene, px, py, begin) : null,
    held: scene.controls.length > 0 || scene.drags.some(([x, , y]) => scene.clock && [x, y].includes(scene.clock.name)),
  };
}

export function spaceModel(source) {
  const scene = parseSpace(source);
  const [azimuth, elevation] = scene.settings.cam ?? [0.7, 0.42];
  const camera = new Orbit({ distance: scene.settings.alcance ?? 9, azimuth, elevation });
  const play = timeline(scene);
  const turn = (seconds) => { if (!scene.settings.parado) camera.goal.azimuth += seconds * 0.32; };
  return {
    state: scene.state, controls: scene.controls, ratio: scene.settings.razao ?? 2.1, camera,
    play: Object.assign(play ?? {}, { step: turn }),
    prepare: () => derive(scene), draw: (pen) => paintSpace(pen, buildSpace(scene), camera, scene.places), caption: () => speech(scene), spoken: Boolean(scene.caption || scene.acts),
  };
}

export function createFigure(model, label) {
  const { state, controls = [], ratio = 2.1, play, camera, drag, held: stops = controls.length > 0 } = model;
  const canvas = h("canvas", { role: "img", "aria-label": label });
  canvas.style.aspectRatio = String(ratio);
  const pen = new Pen(canvas);
  const words = h("p", { class: "figure-words", "aria-live": "off" });
  const cover = h("button", { class: "figure-play", type: "button", "aria-label": `Reproduzir a animação: ${label}`, onClick: () => toggle(true) }, icon("play"));
  const toggleButton = h("button", { class: "btn player-toggle", type: "button", onClick: () => toggle() });
  const track = h("input", { type: "range", min: 0, max: 1000, step: 1, value: 0, "aria-label": "Linha do tempo da animação", onInput: () => { begin(); stop(); play.set(Number(track.value) / 1000); paint(true); } });
  const speedButton = h("button", { class: "btn player-speed", type: "button", "aria-label": "Velocidade", onClick: () => { speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; dressSpeed(); } });
  const seekable = Boolean(play?.set);
  let speed = 1;
  let playing = false;
  let visible = false;
  let waiting = false;
  let last = 0;
  let spoken = "";
  let longest = 0;

  const fields = controls.map((control) => createField(control, state, () => { begin(); if (seekable && (!play.key || play.key === control.key)) stop(); paint(true); }));
  const begin = () => figure.classList.add("started");
  const dressSpeed = () => { speedButton.textContent = `${decimal(speed, 1)}×`; };

  function tell(sync) {
    if (sync) fields.forEach((field, i) => {
      field.node.hidden = controls[i].when ? !controls[i].when() : false;
      field.sync();
    });
    if (seekable) track.value = play.get() * 1000;
    const next = model.caption?.() ?? "";
    if (next === spoken) return;
    spoken = next;
    words.textContent = next;
    if (!playing || next.length <= longest) return;
    longest = next.length;
    words.style.minHeight = `${words.offsetHeight}px`;
  }

  function paint(sync = false) {
    model.prepare?.();
    pen.begin();
    if (!pen.w) return;
    model.draw(pen);
    tell(sync);
  }

  function loop(now) {
    waiting = false;
    if (!visible || !canvas.isConnected) return;
    const seconds = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    if (playing) {
      if (seekable) {
        let part = play.get() + (seconds * speed) / play.seconds;
        if (part >= 1) {
          if (play.loop) part %= 1;
          else {
            part = 1;
            stop();
          }
        }
        play.set(part);
      }
      play.step?.(seconds * speed);
    }
    camera?.update(seconds);
    paint(playing);
    schedule();
  }

  function schedule() {
    if (waiting || !visible || !(playing || (camera && !camera.settled))) return;
    waiting = true;
    requestAnimationFrame(loop);
  }

  function dress() {
    figure.classList.toggle("playing", playing);
    toggleButton.replaceChildren(icon(playing ? "pause" : "play"), playing ? "Pausar" : "Reproduzir");
  }

  function stop() {
    playing = false;
    dress();
  }

  function toggle(on = !playing) {
    if (on && seekable && !play.loop && play.get() >= 0.999) play.set(0);
    playing = on;
    begin();
    dress();
    last = performance.now();
    schedule();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) return;
    paint(true);
    last = performance.now();
    schedule();
  }, { rootMargin: "120px" }).observe(canvas);
  new ResizeObserver(() => {
    words.style.minHeight = "";
    longest = 0;
    if (visible) paint(true);
  }).observe(canvas);

  canvas.addEventListener("aparencia", () => { if (visible) paint(true); });

  let held = null;
  const place = (event) => { const box = canvas.getBoundingClientRect(); return [event.clientX - box.left, event.clientY - box.top]; };
  if (drag || camera) {
    canvas.classList.add(camera ? "turnable" : "draggable");
    canvas.addEventListener("pointerdown", (event) => {
      canvas.setPointerCapture(event.pointerId);
      held = place(event);
      begin();
      if (drag) {
        if (seekable && stops) stop();
        drag(...held, true);
        paint(true);
      }
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!held || !event.buttons) return;
      const next = place(event);
      if (drag) {
        drag(...next, false);
        paint(true);
      } else {
        camera.drag(next[0] - held[0], next[1] - held[1]);
        last = performance.now();
        schedule();
      }
      held = next;
    });
    for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, () => { held = null; });
  }

  const bar = play && h("div", { class: "player" }, toggleButton, seekable ? track : h("span", { class: "player-note" }, camera ? "Arraste a figura para girar" : "Animação contínua"), speedButton);
  const figure = h("figure", { class: "card figure" },
    h("div", { class: "figure-stage" }, canvas, play && cover), bar,
    (fields.length > 0 || model.extra) && h("div", { class: "figure-controls" }, fields.map((field) => field.node), model.extra?.(() => paint(true))),
    model.spoken !== false && h("figcaption", null, words));
  if (play?.marks > 1) track.style.setProperty("--marks", play.marks);
  dressSpeed();
  dress();
  model.prepare?.();
  tell(true);
  return figure;
}

export async function buildFigure({ kind, source, args }, label) {
  if (kind === "plane") return createFigure(planeModel(source), label);
  if (kind === "space") return createFigure(spaceModel(source), label);
  const { special } = await import("../figures/index.js");
  const made = await special(kind, args);
  return made instanceof Node ? h("div", { class: "card figure" }, made) : createFigure(made, label);
}
