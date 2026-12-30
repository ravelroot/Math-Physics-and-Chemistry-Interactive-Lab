import { FAINT, RULE, SOFT } from "../engine/colors.js";

export const slider = (key, label, min, max, step, unit = "") => ({ kind: "range", key, label, min, max, step, unit });
export const segments = (key, label, options) => ({ kind: "segments", key, label, options });

export const ball = (at, r, color, alpha = 1) => ({ type: "ball", at, r, color, alpha });
export const rod = (from, to, r, color, alpha = 1) => ({ type: "rod", from, to, r, color, alpha });
export const line = (points, color, width = 2.4, alpha = 1) => ({ type: "line", points, color, width, alpha });
export const arrow = (from, to, color, width = 3) => ({ type: "arrow", from, to, color, width, alpha: 1 });
export const label = (at, text, color = SOFT) => ({ type: "label", at, text, color, lift: 0.1 });

export function frame(width, depth, height, color = FAINT) {
  const [x, y, z] = [width / 2, depth / 2, height / 2];
  const at = (k) => [k & 1 ? x : -x, k & 2 ? y : -y, k & 4 ? z : -z];
  return [0, 1, 2, 3, 4, 5, 6, 7].flatMap((k) => [1, 2, 4].filter((bit) => !(k & bit)).map((bit) => line([at(k), at(k | bit)], color, 2)));
}

export function floor(size, z, step = 1, color = RULE) {
  const lines = [];
  for (let k = -size; k <= size + 1e-9; k += step) lines.push(line([[k, -size, z], [k, size, z]], color, 1.4), line([[-size, k, z], [size, k, z]], color, 1.4));
  return lines;
}

export function rungeKutta(state, step, slope) {
  const move = (base, change, part) => base.map((value, i) => value + change[i] * part);
  const a = slope(state);
  const b = slope(move(state, a, step / 2));
  const c = slope(move(state, b, step / 2));
  const d = slope(move(state, c, step));
  return state.map((value, i) => value + (step / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
}

export function surface(columns, rows, size, heightAt, color) {
  const points = new Float32Array((columns + 1) * (rows + 1) * 3);
  let [low, high] = [Infinity, -Infinity];
  for (let j = 0, at = 0; j <= rows; j++) for (let i = 0; i <= columns; i++, at += 3) {
    const z = heightAt(i, j);
    points[at] = (i / columns - 0.5) * size;
    points[at + 1] = (j / rows - 0.5) * size;
    points[at + 2] = z;
    low = Math.min(low, z);
    high = Math.max(high, z);
  }
  return { type: "mesh", points, nu: columns, nv: rows, low, high, color, alpha: 1, ramp: false, smooth: true };
}
