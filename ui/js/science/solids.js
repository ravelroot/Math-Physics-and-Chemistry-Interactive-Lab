import { cross, dot, normalize, scale, sub } from "../core/math.js";

const GOLDEN = (1 + Math.sqrt(5)) / 2;
const signs = [-1, 1];

const CORNERS = {
  tetraedro: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]],
  cubo: signs.flatMap((x) => signs.flatMap((y) => signs.map((z) => [x, y, z]))),
  octaedro: [0, 1, 2].flatMap((axis) => signs.map((side) => [0, 1, 2].map((i) => (i === axis ? side : 0)))),
  icosaedro: signs.flatMap((a) => signs.flatMap((b) => [[0, a, b * GOLDEN], [a, b * GOLDEN, 0], [b * GOLDEN, 0, a]])),
  dodecaedro: [
    ...signs.flatMap((x) => signs.flatMap((y) => signs.map((z) => [x, y, z]))),
    ...signs.flatMap((a) => signs.flatMap((b) => [[0, a / GOLDEN, b * GOLDEN], [a / GOLDEN, b * GOLDEN, 0], [b * GOLDEN, 0, a / GOLDEN]])),
  ],
};

export const SOLIDS = Object.keys(CORNERS);

function hullFaces(points) {
  const faces = [];
  const seen = new Set();
  for (let a = 0; a < points.length; a++) for (let b = a + 1; b < points.length; b++) for (let c = b + 1; c < points.length; c++) {
    let normal = cross(sub(points[b], points[a]), sub(points[c], points[a]));
    if (Math.hypot(...normal) < 1e-9) continue;
    normal = normalize(normal);
    const level = dot(normal, points[a]);
    const sides = points.map((point) => dot(normal, point) - level);
    if (sides.some((value) => value > 1e-6) && sides.some((value) => value < -1e-6)) continue;
    const members = points.map((_, i) => i).filter((i) => Math.abs(sides[i]) < 1e-6);
    const key = members.join("-");
    if (seen.has(key)) continue;
    seen.add(key);
    const outward = sides.some((value) => value > 1e-6) ? scale(normal, -1) : normal;
    const center = scale(members.reduce((sum, i) => [sum[0] + points[i][0], sum[1] + points[i][1], sum[2] + points[i][2]], [0, 0, 0]), 1 / members.length);
    const u = normalize(sub(points[members[0]], center));
    const v = cross(outward, u);
    const turn = (i) => { const arm = sub(points[i], center); return Math.atan2(dot(arm, v), dot(arm, u)); };
    faces.push(members.sort((i, j) => turn(i) - turn(j)));
  }
  return faces;
}

const ready = new Map();

export function platonic(name) {
  if (!ready.has(name)) {
    const vertices = CORNERS[name].map(normalize);
    ready.set(name, { vertices, faces: hullFaces(vertices) });
  }
  return ready.get(name);
}

const ring = (sides, r, z, turn = 0) => Array.from({ length: sides }, (_, k) => [r * Math.cos(turn + (k * 2 * Math.PI) / sides), r * Math.sin(turn + (k * 2 * Math.PI) / sides), z]);

export function prism(sides, r, height, top = r, twist = 0) {
  const vertices = [...ring(sides, r, -height / 2), ...ring(sides, top, height / 2, twist)];
  const base = Array.from({ length: sides }, (_, k) => k);
  return { vertices, faces: [[...base].reverse(), base.map((k) => k + sides), ...base.map((k) => [k, (k + 1) % sides, sides + ((k + 1) % sides), sides + k])] };
}

export function pyramid(sides, r, height) {
  const base = Array.from({ length: sides }, (_, k) => k);
  return { vertices: [...ring(sides, r, 0), [0, 0, height]], faces: [[...base].reverse(), ...base.map((k) => [k, (k + 1) % sides, sides])] };
}

export function box(x, y, z, w, d, height) {
  const vertices = signs.flatMap((i) => signs.flatMap((j) => signs.map((k) => [x + (i * w) / 2, y + (j * d) / 2, z + (k * height) / 2])));
  return { vertices, faces: [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]] };
}

export function gear(teeth, r, width, angle, hole = 0.3) {
  const depth = (2 * r) / teeth;
  const outline = [];
  for (let k = 0; k < teeth; k++) {
    for (const [part, reach] of [[-0.29, -1.1], [-0.16, 0.95], [0.16, 0.95], [0.29, -1.1]]) {
      const turn = angle + ((k + part) * 2 * Math.PI) / teeth;
      const radius = r + reach * depth * 0.92;
      outline.push([radius * Math.cos(turn), radius * Math.sin(turn)]);
    }
  }
  const total = outline.length;
  const inner = outline.map(([x, y]) => { const size = Math.hypot(x, y); return [(x / size) * r * hole, (y / size) * r * hole]; });
  const layer = (list, z) => list.map(([x, y]) => [x, y, z]);
  const vertices = [...layer(outline, -width / 2), ...layer(outline, width / 2), ...layer(inner, -width / 2), ...layer(inner, width / 2)];
  const faces = [];
  for (let k = 0; k < total; k++) {
    const next = (k + 1) % total;
    faces.push([k, next, total + next, total + k], [total + k, total + next, 3 * total + next, 3 * total + k], [next, k, 2 * total + k, 2 * total + next], [2 * total + next, 2 * total + k, 3 * total + k, 3 * total + next]);
  }
  return { vertices, faces, smooth: false, plain: true };
}
