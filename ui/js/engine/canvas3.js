import { cross, dot, normalize, sub } from "../core/math.js";
import { Labels } from "./labels.js";
import { PANEL } from "./pen.js";

const LIGHT = normalize([0.45, -0.35, 0.82]);
const RAMP = [[47, 169, 196], [216, 72, 138], [255, 201, 60]];

export const channels = (hex) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));

function rampColor(part) {
  const at = Math.min(0.9999, Math.max(0, part)) * 2;
  const i = Math.floor(at);
  return RAMP[i].map((value, k) => value + (RAMP[i + 1][k] - value) * (at - i));
}

const shade = (color, light) => `rgb(${color.map((value) => Math.round(Math.min(255, value * light + Math.max(0, light - 0.95) * 60))).join(" ")})`;

function faceLight(a, b, c, eye) {
  let normal = normalize(cross(sub(b, a), sub(c, a)));
  if (dot(normal, sub(eye, a)) < 0) normal = [-normal[0], -normal[1], -normal[2]];
  return 0.4 + 0.72 * Math.max(0, dot(normal, LIGHT)) + 0.1 * Math.max(0, normal[2]);
}

const GATHER = {
  mesh(part, project, eye, out) {
    const { points, nu, nv, low, high, ramp, alpha, smooth, wired } = part;
    const color = channels(part.color);
    const at = (i, j) => { const k = (j * (nu + 1) + i) * 3; return [points[k], points[k + 1], points[k + 2]]; };
    const placed = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) placed.push(project(at(i, j)));
    for (let j = 0; j < nv; j++) {
      for (let i = 0; i < nu; i++) {
        const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
        if (![a, b, c, d].every((point) => Number.isFinite(point[0] + point[1] + point[2]))) continue;
        const k = j * (nu + 1) + i;
        const spots = [placed[k], placed[k + 1], placed[k + nu + 2], placed[k + nu + 1]];
        const depth = (spots[0][2] + spots[1][2] + spots[2][2] + spots[3][2]) / 4;
        const own = ramp ? rampColor((a[2] + c[2] - 2 * low) / (2 * (high - low) || 1)) : color;
        const light = Math.max(faceLight(a, b, c, eye), faceLight(a, c, d, eye));
        out.push({ depth, spots, fill: shade(own, light), alpha, edge: smooth ? null : wired || nu < 60 ? 0.16 : 0.08 });
      }
    }
  },
  faces({ vertices, faces, color, alpha, round, open, plain }, project, eye, out) {
    const own = channels(color);
    const placed = vertices.map(project);
    for (const face of faces) {
      const [a, b, c] = [vertices[face[0]], vertices[face[1]], vertices[face[2]]];
      if (!open && alpha > 0.98 && dot(cross(sub(b, a), sub(c, a)), sub(eye, a)) < 0) continue;
      const spots = face.map((i) => placed[i]);
      out.push({ depth: spots.reduce((sum, spot) => sum + spot[2], 0) / spots.length, spots, fill: shade(own, faceLight(a, b, c, eye)), alpha, edge: round || plain ? 0 : 0.75 });
    }
  },
  line({ points, color, width, dashed, alpha }, project, eye, out) {
    const placed = points.map(project);
    const pieces = Math.max(1, Math.ceil((points.length - 1) / (points.length > 60 ? 90 : 12)));
    if (points.length === 2) {
      const cuts = 8;
      for (let i = 0; i < cuts; i++) {
        const mix = (t) => project(points[0].map((value, k) => value + (points[1][k] - value) * t));
        const [a, b] = [mix(i / cuts), mix((i + 1) / cuts)];
        if (!dashed || i % 2 === 0) out.push({ depth: (a[2] + b[2]) / 2 - 0.01, stroke: [a, b], color, width, alpha });
      }
      return;
    }
    for (let i = 0; i < placed.length - 1; i += pieces) {
      const run = placed.slice(i, i + pieces + 1);
      if (dashed && Math.floor(i / pieces) % 3 === 2) continue;
      if (run.every((spot) => Number.isFinite(spot[0]))) out.push({ depth: run.reduce((sum, spot) => sum + spot[2], 0) / run.length - 0.01, stroke: run, color, width, alpha });
    }
  },
  arrow(part, project, eye, out) {
    const [a, b] = [project(part.from), project(part.to)];
    out.push({ depth: (a[2] + b[2]) / 2 - 0.02, arrow: [a, b], color: part.color, width: part.width, alpha: part.alpha });
  },
  rod({ from, to, r, color, alpha }, project, eye, out) {
    const cuts = 4;
    const own = channels(color);
    const mix = (t) => project(from.map((value, k) => value + (to[k] - value) * t));
    for (let i = 0; i < cuts; i++) {
      const [a, b] = [mix(i / cuts), mix((i + 1) / cuts)];
      const width = Math.max(1.5, r * 2 * (a[3] + b[3]) * 0.5);
      const depth = (a[2] + b[2]) / 2;
      out.push({ depth, stroke: [a, b], color: shade(own, 0.62), width, alpha }, { depth: depth - 0.001, stroke: [a, b], color: shade(own, 1), width: width * 0.45, alpha });
    }
  },
  ball({ at, r, color, alpha }, project, eye, out) {
    const spot = project(at);
    const own = channels(color);
    out.push({ depth: spot[2] - r * 0.2, ball: spot, r: Math.max(2, r * spot[3]), light: shade(own.map((v) => v + (255 - v) * 0.45), 1), dark: shade(own, 0.5), alpha });
  },
  label: () => {},
};

export function paintSpace(pen, parts, camera, places = new Map()) {
  const project = camera.projector(pen.w, pen.h);
  const { eye } = camera;
  const list = [];
  for (const part of parts) GATHER[part.type](part, project, eye, list);
  list.sort((a, b) => b.depth - a.depth);
  for (const item of list) {
    if (item.spots) pen.shape(item.spots, item.fill, item.alpha, item.edge ? { color: item.edge > 0.5 ? PANEL : "#000000", width: item.edge > 0.5 ? 1.6 : 0.8, alpha: Math.min(item.alpha, item.edge) } : { color: item.fill, width: 0.8, alpha: item.alpha });
    else if (item.stroke) pen.line(item.stroke, { color: item.color, width: item.width, alpha: item.alpha, cap: "round" });
    else if (item.arrow) pen.arrow(item.arrow[0][0], item.arrow[0][1], item.arrow[1][0], item.arrow[1][1], { color: item.color, width: item.width, alpha: item.alpha });
    else pen.ball(item.ball[0], item.ball[1], item.r, item.light, item.dark, item.alpha);
  }
  const labels = new Labels(pen, places);
  parts.filter(({ type }) => type === "label").forEach(({ at, text, color, lift = 0 }, i) => {
    const [x, y, , near] = project(at);
    if (Number.isFinite(x + y)) labels.put(text, [[x, y - lift * near - 6, "center"]], { color, weight: 600, size: pen.small ? 12.5 : 15, halo: PANEL }, i);
  });
}
