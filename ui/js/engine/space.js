import { add, cross, normalize, scale, sub } from "../core/math.js";
import { lattice } from "../science/lattices.js";
import { ATOMS, molecule } from "../science/molecules.js";
import { box, gear, platonic, prism, pyramid } from "../science/solids.js";
import { compile } from "./expr.js";
import { BLUE, INK, SERIES } from "./pen.js";
import { chosen, eachItem, parseScene, tint } from "./scene.js";

const E = "expr";

const SHAPES = {
  sup: { args: [E, E, E, E, E, E, E, E, E], optional: 2, binds: ["u", "v"] },
  graf: { args: [E, E, E, E, E, E], optional: 1, binds: ["x", "y"] },
  curva: { args: [E, E, E, E, E, E], optional: 1, binds: ["u"] },
  tubo: { args: [E, E, E, E, E, E, E], optional: 1, binds: ["u"] },
  seta: { args: [E, E, E, E, E, E] },
  seg: { args: [E, E, E, E, E, E] },
  haste: { args: [E, E, E, E, E, E, E] },
  ponto: { args: [E, E, E] },
  bola: { args: [E, E, E, E] },
  poli: { args: [E, "..."] },
  solido: { args: ["word", E, E, E, E], optional: 3 },
  prisma: { args: [E, E, E, E, E, E, E], optional: 4 },
  piramide: { args: [E, E, E] },
  caixa: { args: [E, E, E, E, E, E] },
  roda: { args: [E, E, E, E, E, E, E] },
  eixos: { args: [E] },
  chao: { args: [E, E], optional: 1 },
  texto: { args: [E, E, E, "template"] },
  mol: { args: ["word", E, E, E, E, E], optional: 5 },
  rede: { args: ["word", E] },
};

const SETTINGS = {
  alcance: ([value]) => Number(value),
  cam: ([azimuth, elevation]) => [Number(azimuth), Number(elevation)],
  razao: ([value]) => Number(value),
  parado: () => true,
  centro: (words) => words.map(compile),
};

export const parseSpace = (source) => parseScene(source, SHAPES, SETTINGS);

function grid(state, place, u0, u1, v0, v1, nu, nv) {
  const points = new Float32Array((nu + 1) * (nv + 1) * 3);
  let [low, high] = [Infinity, -Infinity];
  for (let j = 0, at = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++, at += 3) {
      const [x, y, z] = place(u0 + ((u1 - u0) * i) / nu, v0 + ((v1 - v0) * j) / nv);
      points[at] = x;
      points[at + 1] = y;
      points[at + 2] = z;
      if (Number.isFinite(z)) {
        low = Math.min(low, z);
        high = Math.max(high, z);
      }
    }
  }
  return { points, low, high };
}

function keep(state, names, run) {
  const saved = names.map((name) => state[name]);
  const result = run();
  names.forEach((name, i) => {
    if (saved[i] === undefined) delete state[name];
    else state[name] = saved[i];
  });
  return result;
}

function path(state, args, count) {
  const [fx, fy, fz, from, to] = args;
  return keep(state, ["u"], () => {
    const [a, b] = [from(state), to(state)];
    return Array.from({ length: count + 1 }, (_, i) => {
      state.u = a + ((b - a) * i) / count;
      return [fx(state), fy(state), fz(state)];
    });
  });
}

function tube(points, radius) {
  const sides = 10;
  const nv = points.length - 1;
  const data = new Float32Array((sides + 1) * (nv + 1) * 3);
  let side = [1, 0, 0];
  for (let j = 0, at = 0; j <= nv; j++) {
    const along = normalize(sub(points[Math.min(nv, j + 1)], points[Math.max(0, j - 1)]));
    side = normalize(cross(cross(along, side), along));
    if (!Number.isFinite(side[0]) || Math.hypot(...side) < 0.5) side = normalize(cross(along, [0.3, 0.5, 0.8]));
    const other = cross(along, side);
    for (let i = 0; i <= sides; i++, at += 3) {
      const turn = (i * 2 * Math.PI) / sides;
      const place = add(points[j], add(scale(side, radius * Math.cos(turn)), scale(other, radius * Math.sin(turn))));
      data.set(place, at);
    }
  }
  return { points: data, nu: sides, nv, low: 0, high: 1 };
}

const move = ({ vertices, faces, plain }, [x, y, z], k = 1) => ({ vertices: vertices.map((v) => [v[0] * k + x, v[1] * k + y, v[2] * k + z]), faces, plain });

const spin = (shape, turn) => { const [c, s] = [Math.cos(turn), Math.sin(turn)]; return { ...shape, vertices: shape.vertices.map(([x, y, z]) => [x * c - y * s, x * s + y * c, z]) }; };

function frameOf(name, state, args) {
  const model = name === "mol" ? molecule(chosen(state, args[0])) : lattice(chosen(state, args[0]), Math.round(args[1](state)));
  const [size, x, y, z] = name === "mol" ? [args[1]?.(state) ?? 1, args[2]?.(state) ?? 0, args[3]?.(state) ?? 0, args[4]?.(state) ?? 0] : [2.2, 0, 0, 0];
  const turn = (name === "mol" && args[5]?.(state)) || 0;
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const place = (at) => [(at[0] * c - at[1] * s) * size + x, (at[0] * s + at[1] * c) * size + y, at[2] * size + z];
  const thin = name === "rede";
  const radius = thin ? 0.42 : 0.72;
  const parts = [];
  for (const [a, b, order] of model.bonds) {
    const [from, to] = [place(model.atoms[a].at), place(model.atoms[b].at)];
    const along = normalize(sub(to, from));
    const side = normalize(cross(along, Math.abs(along[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]));
    const shift = cross(along, side);
    for (let k = 0; k < order; k++) {
      const offset = scale(shift, (k - (order - 1) / 2) * 0.22 * size);
      parts.push({ type: "rod", from: add(from, offset), to: add(to, offset), r: (thin ? 0.05 : order > 1 ? 0.07 : 0.1) * size, color: "#8D8791" });
    }
  }
  for (const { symbol, at } of model.atoms) parts.push({ type: "ball", at: place(at), r: ATOMS[symbol].r * radius * size, color: ATOMS[symbol].color });
  return parts;
}

const BUILD = {
  sup(state, args) {
    const [fx, fy, fz, u0, u1, v0, v1] = args;
    const [nu, nv] = [args[7]?.(state) ?? 40, args[8]?.(state) ?? 24];
    const shape = keep(state, ["u", "v"], () => grid(state, (u, v) => { state.u = u; state.v = v; return [fx(state), fy(state), fz(state)]; }, u0(state), u1(state), v0(state), v1(state), nu, nv));
    return [{ type: "mesh", nu, nv, ...shape }];
  },
  graf(state, args) {
    const [f, x0, x1, y0, y1] = args;
    const n = args[5]?.(state) ?? 40;
    const shape = keep(state, ["x", "y"], () => grid(state, (x, y) => { state.x = x; state.y = y; return [x, y, f(state)]; }, x0(state), x1(state), y0(state), y1(state), n, n));
    return [{ type: "mesh", nu: n, nv: n, ...shape }];
  },
  curva: (state, args) => [{ type: "line", points: path(state, args, args[5]?.(state) ?? 180) }],
  tubo: (state, args) => [{ type: "mesh", ...tube(path(state, args, args[6]?.(state) ?? 160), args[5](state)) }],
  seta: (state, args) => { const v = args.map((run) => run(state)); return [{ type: "arrow", from: v.slice(0, 3), to: v.slice(3), at: scale(add(v.slice(0, 3), v.slice(3)), 0.5), tip: v.slice(3) }]; },
  seg: (state, args) => { const v = args.map((run) => run(state)); return [{ type: "line", points: [v.slice(0, 3), v.slice(3)] }]; },
  haste: (state, args) => { const v = args.map((run) => run(state)); return [{ type: "rod", from: v.slice(0, 3), to: v.slice(3, 6), r: v[6] }]; },
  ponto: (state, args) => [{ type: "ball", at: args.map((run) => run(state)), r: 0.09 }],
  bola: (state, args) => { const v = args.map((run) => run(state)); return [{ type: "ball", at: v.slice(0, 3), r: v[3] }]; },
  poli: (state, args) => { const v = args.map((run) => run(state)); const vertices = Array.from({ length: v.length / 3 }, (_, i) => v.slice(i * 3, i * 3 + 3)); return [{ type: "faces", vertices, faces: [vertices.map((_, i) => i)], open: true }]; },
  solido: (state, [name, size, x, y, z]) => [{ type: "faces", ...move(platonic(chosen(state, name)), [x, y, z].map((run) => run?.(state) ?? 0), size(state)) }],
  prisma: (state, args) => { const [n, r, height, top, z = 0, twist = 0, turn = 0] = args.map((run) => run(state)); return [{ type: "faces", ...move(spin(prism(Math.round(n), r, height, top ?? r, twist), turn), [0, 0, z]), round: n > 24 }]; },
  piramide: (state, args) => { const [n, r, height] = args.map((run) => run(state)); return [{ type: "faces", ...pyramid(Math.round(n), r, height), round: n > 24 }]; },
  caixa: (state, args) => [{ type: "faces", ...box(...args.map((run) => run(state))) }],
  roda: (state, args) => { const [x, y, z, r, teeth, width, angle] = args.map((run) => run(state)); return [{ type: "faces", ...move(gear(Math.round(teeth), r, width, angle), [x, y, z]) }]; },
  eixos: (state, [size]) => {
    const reach = size(state);
    return [["x", [reach, 0, 0]], ["y", [0, reach, 0]], ["z", [0, 0, reach]]].flatMap(([name, tip]) => [{ type: "arrow", from: scale(tip, -0.15), to: tip, color: "#BDB8C0", width: 1.6 }, { type: "label", at: scale(tip, 1.09), text: name, color: "#BDB8C0" }]);
  },
  chao: (state, [size, z]) => {
    const [reach, level] = [size(state), z?.(state) ?? 0];
    const step = reach > 7 ? 2 : 1;
    const lines = [];
    for (let k = -reach; k <= reach + 1e-9; k += step) lines.push({ type: "line", points: [[k, -reach, level], [k, reach, level]], color: "#4A464E", width: 1 }, { type: "line", points: [[-reach, k, level], [reach, k, level]], color: "#4A464E", width: 1 });
    return lines;
  },
  texto: (state, [x, y, z, words]) => [{ type: "label", at: [x(state), y(state), z(state)], text: words(state) }],
  mol: (state, args) => frameOf("mol", state, args),
  rede: (state, args) => frameOf("rede", state, args),
};

const RAMPED = new Set(["sup", "graf"]);
const TINTED = new Set(["tubo", "solido", "prisma", "piramide", "caixa", "roda", "poli", "bola", "haste", "curva"]);

export function buildSpace(scene) {
  const { state } = scene;
  const parts = [];
  let turn = 0;
  let previous = null;
  eachItem(scene, (item) => {
    if (item !== previous && TINTED.has(item.key) && !item.color && !item.paint) turn++;
    const given = tint(item, state);
    const color = given ?? (TINTED.has(item.key) ? SERIES[(turn - 1) % SERIES.length] : RAMPED.has(item.key) ? null : INK);
    const alpha = item.alpha ? Math.min(1, Math.max(0, item.alpha(state))) : 1;
    const made = BUILD[item.key](state, item.args);
    for (const part of made) {
      const own = part.color;
      parts.push({ ...part, color: own ?? color ?? BLUE, ramp: RAMPED.has(item.key) && !given, alpha, dashed: item.dashed, wired: item.wired, smooth: item.smooth, width: part.width ?? (item.thin ? 1.2 : item.thick ? 4.5 : 2.4) });
    }
    if (item.name) {
      const anchor = made[0].tip ?? made[0].at ?? made[0].points?.at?.(-1) ?? middle(made[0]);
      parts.push({ type: "label", at: Array.isArray(anchor) ? anchor : middle(made[0]), text: item.name(state), color: given ?? INK, lift: made[0].r ?? 0.12 });
    }
    previous = item;
  });
  return parts;
}

function middle({ vertices, points }) {
  if (vertices) return scale(vertices.reduce(add, [0, 0, 0]), 1 / vertices.length);
  return points?.length ? Array.from(points.slice(-3)) : [0, 0, 0];
}
