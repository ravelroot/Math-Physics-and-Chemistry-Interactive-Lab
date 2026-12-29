import { CONSTANTS, compile, scope } from "./expr.js";
import { template } from "./template.js";

const split = (text, mark) => text.split(mark).map((part) => part.trim());
const values = (text) => split(text, ";").filter(Boolean);

const COLORS = { azul: "#2FA9C4", laranja: "#E07B39", rosa: "#D8488A", ouro: "#FFC93C", branco: "#FFFFFF", cinza: "#8D8791", claro: "#BDB8C0", escuro: "#4A464E", verde: "#6FBF73", preto: "#000000" };

const FLAGS = { tracejado: "dashed", fino: "thin", grosso: "thick", cheio: "filled", vazio: "hollow", liso: "smooth", malha: "wired" };

const NAMED = new RegExp(`(^|;)\\s*nome\\s+(.*?)(?=$|;\\s*(?:se |luz |cor |(?:${[...Object.keys(COLORS), ...Object.keys(FLAGS)].join("|")})\\s*(?:;|$)))`);

function options(text) {
  const found = { color: null, paint: null, name: null, when: null, alpha: null };
  const rules = (text ?? "").replace(NAMED, (_, before, name) => {
    found.name = template(name.trim());
    return before;
  });
  for (const part of values(rules)) {
    const [key, ...rest] = part.split(" ");
    const value = rest.join(" ");
    if (Object.hasOwn(COLORS, part)) found.color = COLORS[part];
    else if (Object.hasOwn(FLAGS, part)) found[FLAGS[part]] = true;
    else if (key === "se") found.when = compile(value);
    else if (key === "luz") found.alpha = compile(value);
    else if (key === "cor") found.paint = compile(value);
    else throw new SyntaxError(`opção "${part}" não existe`);
  }
  return found;
}

function drawing(text, shapes) {
  const [body, extra] = split(text, " # ");
  const space = body.indexOf(" ");
  const [key, rest] = space < 0 ? [body, ""] : [body.slice(0, space), body.slice(space + 1)];
  if (key === "cada") {
    const [head, ...inside] = split(body.slice(space + 1), " > ");
    const [variable, from, to] = values(head);
    return { loop: { variable, from: compile(from), to: compile(to) }, item: drawing(`${inside.join(" > ")}${extra ? ` # ${extra}` : ""}`, shapes) };
  }
  if (!Object.hasOwn(shapes, key)) throw new SyntaxError(`desenho "${key}" não existe`);
  const { args: kinds, binds = [], optional = 0 } = shapes[key];
  const cells = values(rest);
  const many = kinds.at(-1) === "...";
  const size = many ? cells.length : kinds.length;
  if (cells.length > size || cells.length < size - optional) throw new SyntaxError(`"${text}": esperava ${size} valores e recebeu ${cells.length}`);
  const args = cells.map((cell, i) => {
    const kind = many && i >= kinds.length - 1 ? kinds.at(-2) : kinds[i];
    if (kind === "word") return cell;
    return kind === "template" ? template(cell) : compile(cell);
  });
  return { key, args, binds: typeof binds === "function" ? binds(cells) : binds, ...options(extra) };
}

const SETTINGS = {
  mover: (scene, text) => {
    const [name, value, min, max, step, label, unit = ""] = values(text);
    scene.controls.push({ kind: "range", key: name, min: Number(min), max: Number(max), step: Number(step), label, unit });
    scene.state[name] = Number(value);
  },
  escolha: (scene, text) => {
    const [name, value, label, list] = values(text);
    const read = (word) => (word !== "" && Number.isFinite(Number(word)) ? Number(word) : word);
    const choices = split(list, ",").map((choice) => { const [key, words] = split(choice, "="); return [read(key), words]; });
    scene.controls.push({ kind: "segments", key: name, label, options: choices });
    scene.state[name] = read(value);
  },
  tempo: (scene, text) => {
    const [name, from, to, seconds, once = ""] = values(text);
    scene.clock = { name, from: Number(from), to: Number(to), seconds: Number(seconds), loop: once !== "vez" };
    scene.state[name] = Number(from);
  },
  atos: (scene, text) => {
    const [name, seconds, ...lines] = values(text);
    scene.acts = lines.map((line) => template(line));
    scene.clock = { name, from: 0, to: lines.length, seconds: Number(seconds) * lines.length, loop: false };
    scene.state[name] = 0;
  },
  puxe: (scene, text) => {
    const [nameX, startX, nameY, startY] = values(text);
    scene.drags.push([nameX, startX, nameY, startY]);
    if (!(nameX in scene.state)) scene.state[nameX] = Number(startX);
    if (nameY && !(nameY in scene.state)) scene.state[nameY] = Number(startY);
  },
  var: (scene, text) => {
    const [name, expression] = values(text);
    scene.derived.push([name, compile(expression)]);
  },
  fala: (scene, text) => { scene.caption = template(text); },
};

function verify(scene, known) {
  const check = (run, extra = []) => {
    for (const name of run?.names ?? []) {
      if (!known.has(name) && !extra.includes(name) && !Object.hasOwn(CONSTANTS, name)) throw new SyntaxError(`nome desconhecido: ${name}`);
    }
  };
  const visit = (entry, extra) => {
    if (entry.loop) {
      check(entry.loop.from, extra);
      check(entry.loop.to, extra);
      visit(entry.item, [...extra, entry.loop.variable]);
      return;
    }
    const inside = [...extra, ...entry.binds];
    entry.args.forEach((arg) => check(arg, inside));
    [entry.name, entry.when, entry.alpha, entry.paint].forEach((run) => check(run, inside));
  };
  scene.items.forEach((entry) => visit(entry, []));
  [scene.caption, ...(scene.acts ?? [])].forEach((run) => check(run));
}

export function parseScene(source, shapes, settings = {}) {
  const scene = { state: scope(), controls: [], clock: null, acts: null, derived: [], items: [], drags: [], caption: null, settings: {} };
  for (const part of split(source, " | ")) {
    const space = part.indexOf(" ");
    const [key, rest] = space < 0 ? [part, ""] : [part.slice(0, space), part.slice(space + 1)];
    if (Object.hasOwn(SETTINGS, key)) SETTINGS[key](scene, rest);
    else if (Object.hasOwn(settings, key)) scene.settings[key] = settings[key](values(rest));
    else scene.items.push(drawing(part, shapes));
  }
  const known = new Set(Object.keys(scene.state));
  for (const [name, run] of scene.derived) {
    for (const used of run.names) if (!known.has(used) && !Object.hasOwn(CONSTANTS, used)) throw new SyntaxError(`nome desconhecido: ${used}`);
    known.add(name);
  }
  verify(scene, known);
  derive(scene);
  return scene;
}

export function derive({ state, derived }) {
  for (const [name, run] of derived) state[name] = run(state);
}

const SWEEP = 7;
const ease = (part) => part * part * (3 - 2 * part);

export function timeline(scene) {
  const { state, clock, controls } = scene;
  if (clock) {
    const { name, from, to, seconds, loop } = clock;
    return { seconds, loop, marks: scene.acts?.length ?? 0, get: () => (state[name] - from) / (to - from), set: (part) => { state[name] = from + (to - from) * part; } };
  }
  const range = controls.find(({ kind }) => kind === "range");
  if (!range) return null;
  const { key, min, max, step } = range;
  const start = (state[key] - min) / (max - min);
  let at = 0;
  const snap = (value) => Number((Math.round((value - min) / step) * step + min).toFixed(8));
  return {
    seconds: SWEEP, loop: true, marks: 0,
    get: () => at,
    set: (part) => {
      at = part;
      const [up, down, home] = [(1 - start) / 2, 0.5, start / 2];
      const wave = part < up ? start + (1 - start) * ease(part / up) : part < up + down ? 1 - ease((part - up) / down) : start * ease((part - up - down) / (home || 1));
      state[key] = snap(min + (max - min) * wave);
    },
  };
}

export function tint(item, state) {
  if (!item.paint) return item.color;
  const name = item.paint(state);
  if (!Object.hasOwn(COLORS, name)) throw new SyntaxError(`cor "${name}" não existe`);
  return COLORS[name];
}

export const chosen = (state, word) => (word in state ? String(state[word]) : word);

export function speech({ state, acts, clock, caption }) {
  if (!acts) return caption?.(state) ?? "";
  return acts[Math.min(acts.length - 1, Math.floor(state[clock.name] + 1e-9))](state);
}

export function eachItem({ state, items }, visit) {
  const walk = (entry) => {
    if (entry.loop) {
      const { variable, from, to } = entry.loop;
      const saved = state[variable];
      const last = to(state);
      for (let k = from(state); k <= last + 1e-9; k++) {
        state[variable] = k;
        walk(entry.item);
      }
      if (saved === undefined) delete state[variable];
      else state[variable] = saved;
      return;
    }
    if (!entry.when || entry.when(state)) visit(entry);
  };
  items.forEach(walk);
}
