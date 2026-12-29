import { readFileSync } from "node:fs";
import vm from "node:vm";
import { comma } from "../ui/js/core/dom.js";
import { Orbit } from "../ui/js/engine/orbit.js";
import { paintSpace } from "../ui/js/engine/canvas3.js";

const box = {};
box.self = box;
vm.runInNewContext(readFileSync(new URL("../ui/vendor/katex/katex.min.js", import.meta.url), "utf8"), box);

export const renderTex = (source, displayMode = false) => box.katex.renderToString(comma(source), { displayMode, throwOnError: true, strict: "ignore" });

export function fakePen(w = 960, height = 440) {
  const seen = { marks: 0, texts: [] };
  const finite = (...numbers) => { if (!numbers.every(Number.isFinite)) throw new RangeError(`coordenada inválida: ${numbers.join(", ")}`); };
  const points = (list) => { list.forEach(([x, y]) => finite(x, y)); seen.marks += list.length; };
  return {
    w, h: height, small: false, seen,
    measure: (value) => String(value).length * 8,
    beneath: (run) => run(),
    text(value, x, y) { finite(x, y); seen.texts.push(String(value)); return String(value).length * 8; },
    line(list) { points(list); },
    shape(list) { points(list); },
    rect(...numbers) { finite(...numbers.slice(0, 4)); seen.marks++; },
    frame(...numbers) { finite(...numbers.slice(0, 4)); seen.marks++; },
    dot(x, y, r) { finite(x, y, r); seen.marks++; },
    ball(x, y, r) { finite(x, y, r); seen.marks++; },
    arrow(...numbers) { finite(...numbers.slice(0, 4)); seen.marks++; },
    raster(columns, rows, x, y, a, b, paint) {
      const data = new Uint8ClampedArray(4);
      for (let k = 0; k < 40; k++) paint(Math.floor((k * columns) / 40), Math.floor((k * rows) / 40), { set: (v) => data.set(v), length: 4 }, 0);
      seen.marks++;
    },
  };
}

export function exercisePlayer(model) {
  const { play, state, controls = [] } = model;
  const pen = fakePen();
  const look = () => {
    model.prepare?.();
    const before = pen.seen.marks + pen.seen.texts.length;
    model.draw(pen);
    if (pen.seen.marks + pen.seen.texts.length === before) throw new Error("a figura não desenhou nada");
    const words = `${model.caption?.() ?? ""} ${pen.seen.texts.join(" ")}`;
    if (/undefined|NaN|\[object|indefinido/.test(words)) throw new Error(`texto quebrado: ${words.slice(0, 300)}`);
    pen.seen.texts.length = 0;
  };
  look();
  const said = new Set([JSON.stringify(state)]);
  for (const part of [0, 0.13, 0.31, 0.5, 0.68, 0.87, 0.999, 1]) {
    play.set?.(part);
    play.step?.(0.03);
    look();
    said.add(JSON.stringify(state));
  }
  if (play.set && said.size < 3) throw new Error("o play não muda nada");
  for (const control of controls) {
    if (control.kind === "range") for (const value of [control.min, control.max]) { state[control.key] = value; look(); }
    if (control.kind === "segments") for (const [value] of control.options) { state[control.key] = value; look(); }
    if (control.kind === "button") { control.run(state); look(); }
  }
}

export const paintParts = (parts) => paintSpace(fakePen(), parts, new Orbit());

export function influence({ items, derived, settings }) {
  const names = new Set();
  const add = (run) => run?.names?.forEach((name) => names.add(name));
  const visit = (entry) => {
    if (entry.loop) {
      add(entry.loop.from);
      add(entry.loop.to);
      visit(entry.item);
      return;
    }
    entry.args.forEach((arg) => (typeof arg === "string" ? names.add(arg) : add(arg)));
    [entry.name, entry.when, entry.alpha, entry.paint].forEach(add);
  };
  items.forEach(visit);
  Object.values(settings).flat().forEach(add);
  for (const [name, run] of [...derived].reverse()) if (names.has(name)) add(run);
  return names;
}
