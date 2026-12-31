import { add, clamp, cross, dot, normalize, scale, sub } from "../core/math.js";
import { damp } from "../core/motion.js";

const TURN = 0.0075;
const FILL = 0.92;
const LIMIT = Math.PI / 2 - 0.02;

export const NARROW = 0.62;

export function reach(parts) {
  let far = 0;
  const see = (x, y, z, r = 0) => {
    const size = Math.hypot(x, y, z) + r;
    if (size > far && size < Infinity) far = size;
  };
  for (const { type, at, from = at, to = at, vertices, points, r } of parts) {
    if (type === "mesh") for (let i = 0; i < points.length; i += 3) see(points[i], points[i + 1], points[i + 2]);
    else for (const [x, y, z] of vertices ?? points ?? [from, to]) see(x, y, z, r);
  }
  return far;
}

export class Orbit {
  constructor({ distance = 9, azimuth = 0.7, elevation = 0.45, min = 1, max = 60, target = [0, 0, 0] } = {}) {
    Object.assign(this, { min, max, lens: 0.38 });
    this.goal = { distance, azimuth, elevation, target };
    this.now = { ...this.goal };
  }

  drag(dx, dy) {
    this.goal.azimuth -= dx * TURN;
    this.goal.elevation = clamp(this.goal.elevation + dy * TURN, -LIMIT, LIMIT);
  }

  zoom(amount) {
    this.goal.distance = clamp(this.goal.distance * Math.exp(amount), this.min, this.max);
  }

  fit(size, width, height) {
    return size * Math.hypot(1, Math.min(height, width * NARROW) / (Math.min(width, height) * this.lens * FILL));
  }

  place(view, instant = false) {
    Object.assign(this.goal, view);
    if (instant) this.now = { ...this.goal };
  }

  update(seconds) {
    for (const key of ["distance", "azimuth", "elevation"]) this.now[key] = damp(this.now[key], this.goal[key], 10, seconds);
    this.now.target = this.now.target.map((value, i) => damp(value, this.goal.target[i], 10, seconds));
  }

  get settled() {
    return ["distance", "azimuth", "elevation"].every((key) => Math.abs(this.now[key] - this.goal[key]) < 1e-4);
  }

  get eye() {
    const { distance, azimuth, elevation, target } = this.now;
    return add(target, scale([Math.cos(elevation) * Math.cos(azimuth), Math.cos(elevation) * Math.sin(azimuth), Math.sin(elevation)], distance));
  }

  get basis() {
    const eye = this.eye;
    const forward = normalize(sub(this.now.target, eye));
    const right = normalize(cross(forward, [0, 0, 1]));
    return { eye, forward, right, up: cross(right, forward) };
  }

  projector(width, height) {
    const { eye, forward, right, up } = this.basis;
    const focus = Math.min(height, width * NARROW) / (2 * this.lens);
    return (point) => {
      const arm = sub(point, eye);
      const depth = Math.max(0.05, dot(arm, forward));
      return [width / 2 + (dot(arm, right) / depth) * focus, height / 2 - (dot(arm, up) / depth) * focus, depth, focus / depth];
    };
  }
}
