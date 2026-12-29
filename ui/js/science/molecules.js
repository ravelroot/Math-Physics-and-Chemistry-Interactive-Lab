import { add, cross, normalize, scale } from "../core/math.js";
import { platonic } from "./solids.js";

export const ATOMS = {
  H: { color: "#F4F2F6", r: 0.31, name: "hidrogênio" }, C: { color: "#6B6670", r: 0.5, name: "carbono" }, N: { color: "#4F74E0", r: 0.48, name: "nitrogênio" }, O: { color: "#E0403A", r: 0.47, name: "oxigênio" },
  F: { color: "#8FD05A", r: 0.44, name: "flúor" }, P: { color: "#F08A2C", r: 0.62, name: "fósforo" }, S: { color: "#F2CC3C", r: 0.6, name: "enxofre" }, Cl: { color: "#4CC35A", r: 0.6, name: "cloro" },
  B: { color: "#F0A79A", r: 0.5, name: "boro" }, Na: { color: "#A874D8", r: 0.58, name: "sódio" }, Xe: { color: "#4FA6B8", r: 0.7, name: "xenônio" }, Fe: { color: "#D87B3A", r: 0.68, name: "ferro" },
  Cu: { color: "#C97B4A", r: 0.66, name: "cobre" }, Si: { color: "#C9A777", r: 0.62, name: "silício" }, Be: { color: "#B9D86A", r: 0.45, name: "berílio" }, Br: { color: "#A5402D", r: 0.68, name: "bromo" }, Mg: { color: "#8FBF4F", r: 0.62, name: "magnésio" },
};

const degrees = Math.PI / 180;

function bent(angle, up = 1) {
  const half = (angle / 2) * degrees;
  return [[Math.sin(half), 0, -Math.cos(half) * up], [-Math.sin(half), 0, -Math.cos(half) * up]];
}

function tripod(angle) {
  const spread = Math.asin((2 / Math.sqrt(3)) * Math.sin((angle / 2) * degrees));
  return [0, 120, 240].map((turn) => [Math.sin(spread) * Math.cos(turn * degrees), Math.sin(spread) * Math.sin(turn * degrees), -Math.cos(spread)]);
}

const flat = (count, start = 90) => Array.from({ length: count }, (_, k) => [Math.cos((start + (k * 360) / count) * degrees), Math.sin((start + (k * 360) / count) * degrees), 0]);

const SHAPES = {
  linear: [[1, 0, 0], [-1, 0, 0]],
  trigonal: flat(3),
  tetraedrica: [[0, 0, 1], ...[0, 120, 240].map((turn) => [0.9428 * Math.cos(turn * degrees), 0.9428 * Math.sin(turn * degrees), -1 / 3])],
  bipiramide: [[0, 0, 1], [0, 0, -1], ...flat(3)],
  octaedrica: platonic("octaedro").vertices,
  quadrada: flat(4, 45),
  gangorra: [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-0.5, 0.866, 0]],
  formaT: [[0, 0, 1], [0, 0, -1], [1, 0, 0]],
  piramideQuadrada: [[0, 0, 1], ...flat(4, 45)],
};

function around(center, others, directions, size, order = 1) {
  const list = Array.isArray(others) ? others : directions.map(() => others);
  return { atoms: [[center, 0, 0, 0], ...directions.map((d, i) => [list[i], ...scale(d, size)])], bonds: directions.map((_, i) => [0, i + 1, order]) };
}

function pair(a, b, size, order) {
  return { atoms: [[a, -size / 2, 0, 0], [b, size / 2, 0, 0]], bonds: [[0, 1, order]] };
}

function chain(source) {
  const atoms = [];
  const bonds = [];
  for (const [symbol, x, y, z, ...links] of source) {
    links.forEach((link) => bonds.push([Math.floor(Math.abs(link)), atoms.length, link % 1 ? Math.round((link % 1) * 10) : 1]));
    atoms.push([symbol, x, y, z]);
  }
  return { atoms, bonds };
}

function fill(skeleton) {
  const { atoms, bonds } = skeleton;
  const valence = { C: 4, N: 3, O: 2 };
  const size = { C: 1.09, N: 1.01, O: 0.96 };
  const heavy = atoms.length;
  for (let i = 0; i < heavy; i++) {
    const [symbol, ...at] = atoms[i];
    const links = bonds.filter(([a, b]) => (a === i && b < heavy) || b === i);
    const missing = (valence[symbol] ?? 0) - links.reduce((sum, [, , order]) => sum + order, 0);
    if (missing <= 0) continue;
    const known = links.map(([a, b]) => normalize([0, 1, 2].map((k) => atoms[a === i ? b : a][k + 1] - at[k])));
    const away = normalize(scale(known.reduce(add, [0, 0, 0]), -1));
    let side = known.length > 1 ? normalize(cross(known[0], known[1])) : normalize(cross(known[0], Math.abs(known[0][2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]));
    const directions = [];
    const planar = links.some(([, , order]) => order > 1);
    if (missing === 1 && (planar || known.length > 2)) directions.push(away);
    else if (missing === 1) directions.push(normalize(add(scale(away, 0.4), scale(cross(side, known[0]), 0.9))));
    else if (missing === 2 && planar) { side = cross(side, known[0]); directions.push(add(scale(away, 0.5), scale(side, 0.866)), add(scale(away, 0.5), scale(side, -0.866))); }
    else if (missing === 2 && known.length === 2) directions.push(add(scale(away, 0.577), scale(side, 0.816)), add(scale(away, 0.577), scale(side, -0.816)));
    else {
      const other = cross(side, known[0]);
      for (let k = 0; k < missing; k++) {
        const turn = (k * 2 * Math.PI) / 3 + Math.PI / 6;
        directions.push(add(scale(away, 1 / 3), add(scale(side, 0.9428 * Math.cos(turn)), scale(other, 0.9428 * Math.sin(turn)))));
      }
    }
    for (const direction of directions) {
      bonds.push([i, atoms.length, 1]);
      atoms.push(["H", ...add(at, scale(direction, size[symbol]))]);
    }
  }
  return skeleton;
}

function hexagon(symbol, size, hydrogen) {
  const atoms = [];
  const bonds = [];
  flat(6, 0).forEach((d, k) => {
    atoms.push([symbol, ...scale(d, size)]);
    bonds.push([k, (k + 1) % 6, k % 2 ? 1 : 2]);
  });
  if (hydrogen) flat(6, 0).forEach((d, k) => { bonds.push([k, atoms.length, 1]); atoms.push(["H", ...scale(d, size + 1.09)]); });
  return { atoms, bonds };
}

function fullerene() {
  const { vertices } = platonic("icosaedro");
  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const edge = Math.min(...vertices.slice(1).map((v) => near(v, vertices[0])));
  const atoms = [];
  vertices.forEach((a, i) => vertices.forEach((b, j) => {
    if (i !== j && near(a, b) < edge * 1.01) atoms.push(["C", ...scale(add(scale(a, 2 / 3), scale(b, 1 / 3)), 4)]);
  }));
  const bonds = [];
  const closest = (4 * edge) / 3;
  atoms.forEach((a, i) => atoms.forEach((b, j) => { if (i < j && near(a.slice(1), b.slice(1)) < closest * 1.02) bonds.push([i, j, 1]); }));
  return { atoms, bonds };
}

function helixOfLife() {
  const atoms = [];
  const bonds = [];
  for (let k = 0; k < 22; k++) {
    const turn = k * 36 * degrees;
    const z = (k - 10.5) * 0.62;
    const [a, b] = [[3 * Math.cos(turn), 3 * Math.sin(turn), z], [3 * Math.cos(turn + 2.4), 3 * Math.sin(turn + 2.4), z]];
    const base = atoms.length;
    const [left, right] = k % 2 ? ["N", "O"] : ["S", "Cl"];
    atoms.push(["P", ...a], [left, ...scale(add(scale(a, 0.72), scale(b, 0.28)), 1)], [right, ...add(scale(a, 0.28), scale(b, 0.72))], ["P", ...b]);
    bonds.push([base, base + 1, 1], [base + 1, base + 2, 1], [base + 2, base + 3, 1]);
    if (k) bonds.push([base - 4, base, 1], [base - 1, base + 3, 1]);
  }
  return { atoms, bonds };
}

const c = 1.54;
const zig = (k) => [c * 0.8165 * k, k % 2 ? 0.89 : 0, 0];

const MAKERS = {
  hidrogenio: () => pair("H", "H", 0.74, 1), oxigenio: () => pair("O", "O", 1.21, 2), nitrogenio: () => pair("N", "N", 1.1, 3), cloro: () => pair("Cl", "Cl", 1.99, 1), hcl: () => pair("H", "Cl", 1.27, 1), monoxido: () => pair("C", "O", 1.13, 3), nacl: () => pair("Na", "Cl", 2.36, 1),
  agua: () => around("O", "H", bent(104.5), 0.96), gascarbonico: () => around("C", "O", SHAPES.linear, 1.16, 2), becl2: () => around("Be", "Cl", SHAPES.linear, 1.9), so2: () => around("S", "O", bent(119), 1.43, 2), ozonio: () => around("O", "O", bent(117), 1.28),
  amonia: () => around("N", "H", tripod(107), 1.01), metano: () => around("C", "H", SHAPES.tetraedrica, 1.09), amonio: () => around("N", "H", SHAPES.tetraedrica, 1.02), hidronio: () => around("O", "H", tripod(111), 0.98), bf3: () => around("B", "F", SHAPES.trigonal, 1.31), so3: () => around("S", "O", SHAPES.trigonal, 1.42, 2),
  ccl4: () => around("C", "Cl", SHAPES.tetraedrica, 1.77), clorofluor: () => around("C", ["H", "F", "Cl", "Br"], SHAPES.tetraedrica, 1.6), espelhado: () => around("C", ["H", "F", "Br", "Cl"], SHAPES.tetraedrica, 1.6),
  pcl5: () => around("P", "Cl", SHAPES.bipiramide, 2.05), sf6: () => around("S", "F", SHAPES.octaedrica, 1.56), xef4: () => around("Xe", "F", SHAPES.quadrada, 1.95), sf4: () => around("S", "F", SHAPES.gangorra, 1.6), clf3: () => around("Cl", "F", SHAPES.formaT, 1.65), brf5: () => around("Br", "F", SHAPES.piramideQuadrada, 1.75),
  tetraamincobre: () => around("Cu", "N", SHAPES.quadrada, 2.0), hexacianoferro: () => {
    const complex = around("Fe", "C", SHAPES.octaedrica, 1.92);
    SHAPES.octaedrica.forEach((d, i) => { complex.bonds.push([i + 1, complex.atoms.length, 3]); complex.atoms.push(["N", ...scale(d, 3.08)]); });
    return complex;
  },
  etano: () => fill(chain([["C", ...zig(0)], ["C", ...zig(1), 0]])), etileno: () => fill(chain([["C", 0, 0, 0], ["C", 1.34, 0, 0, 0.2]])), acetileno: () => ({ atoms: [["H", -1.66, 0, 0], ["C", -0.6, 0, 0], ["C", 0.6, 0, 0], ["H", 1.66, 0, 0]], bonds: [[0, 1, 1], [1, 2, 3], [2, 3, 1]] }),
  propano: () => fill(chain([0, 1, 2].map((k) => ["C", ...zig(k), ...(k ? [k - 1] : [])]))), butano: () => fill(chain([0, 1, 2, 3].map((k) => ["C", ...zig(k), ...(k ? [k - 1] : [])]))),
  isobutano: () => fill(chain([["C", 0, 0, 0], ["C", 1.45, 0, -0.51, 0], ["C", -0.726, 1.257, -0.51, 0], ["C", -0.726, -1.257, -0.51, 0]])),
  octano: () => fill(chain(Array.from({ length: 8 }, (_, k) => ["C", ...zig(k), ...(k ? [k - 1] : [])]))), polietileno: () => fill(chain(Array.from({ length: 14 }, (_, k) => ["C", ...zig(k), ...(k ? [k - 1] : [])]))),
  metanol: () => fill(chain([["C", 0, 0, 0], ["O", 1.16, 0.82, 0, 0]])), etanol: () => fill(chain([["C", ...zig(0)], ["C", ...zig(1), 0], ["O", 2.42, 0.05, 0, 1]])), eter: () => fill(chain([["C", 0, 0, 0], ["O", 1.16, 0.82, 0, 0], ["C", 2.32, 0, 0, 1]])),
  formaldeido: () => fill(chain([["C", 0, 0, 0], ["O", 1.21, 0, 0, 0.2]])), acetona: () => fill(chain([["C", 0, 0, 0], ["C", 1.27, 0.8, 0, 0], ["O", 1.27, 2.01, 0, 1.2], ["C", 2.54, 0, 0, 1]])), acetico: () => fill(chain([["C", 0, 0, 0], ["C", 1.27, 0.8, 0, 0], ["O", 1.27, 2.01, 0, 1.2], ["O", 2.4, 0.05, 0, 1]])),
  metilamina: () => fill(chain([["C", 0, 0, 0], ["N", 1.2, 0.84, 0, 0]])), ureia: () => fill(chain([["C", 0, 0, 0], ["O", 0, 1.22, 0, 0.2], ["N", 1.17, -0.7, 0, 0], ["N", -1.17, -0.7, 0, 0]])), glicina: () => fill(chain([["N", -1.2, 0.8, 0], ["C", 0, 0, 0, 0], ["C", 1.27, 0.8, 0, 1], ["O", 1.27, 2.01, 0, 2.2], ["O", 2.4, 0.05, 0, 2]])),
  cisbuteno: () => fill(chain([["C", -1.5, 1.2, 0], ["C", -0.67, 0, 0, 0], ["C", 0.67, 0, 0, 1.2], ["C", 1.5, 1.2, 0, 2]])), transbuteno: () => fill(chain([["C", -1.5, 1.2, 0], ["C", -0.67, 0, 0, 0], ["C", 0.67, 0, 0, 1.2], ["C", 1.5, -1.2, 0, 2]])),
  benzeno: () => hexagon("C", 1.39, true), ciclohexano: () => fill(chain(Array.from({ length: 6 }, (_, k) => ["C", 1.45 * Math.cos(k * 60 * degrees), 1.45 * Math.sin(k * 60 * degrees), k % 2 ? 0.25 : -0.25, ...(k ? [k - 1] : []), ...(k === 5 ? [0] : [])]))),
  fulereno: fullerene, dna: helixOfLife,
};

export const MOLECULES = Object.keys(MAKERS);
const ready = new Map();

export function molecule(name) {
  if (!Object.hasOwn(MAKERS, name)) throw new RangeError(`molécula "${name}" não existe`);
  if (!ready.has(name)) {
    const { atoms, bonds } = MAKERS[name]();
    const middle = [1, 2, 3].map((k) => atoms.reduce((sum, atom) => sum + atom[k], 0) / atoms.length);
    ready.set(name, { atoms: atoms.map(([symbol, x, y, z]) => ({ symbol, at: [x - middle[0], y - middle[1], z - middle[2]] })), bonds });
  }
  return ready.get(name);
}
