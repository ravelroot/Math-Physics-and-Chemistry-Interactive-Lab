import { h, s } from "../core/dom.js";

const RADIUS = 26;
const TURN = 2 * Math.PI * RADIUS;

export const numbered = (number) => String(number).padStart(2, "0");

export const kicker = (number, text) => h("p", { class: "kicker" }, h("span", null, numbered(number)), h("i", { "aria-hidden": "true" }), text);

export function ring(part, text) {
  const circle = (kind, extra) => s("circle", { class: kind, cx: 32, cy: 32, r: RADIUS, ...extra });
  return s("svg", { class: "ring", viewBox: "0 0 64 64", "aria-hidden": "true" },
    circle("ring-back"),
    part > 0 && circle("ring-fill", { "stroke-dasharray": `${(TURN * Math.min(1, part)).toFixed(2)} ${TURN.toFixed(2)}`, transform: "rotate(-90 32 32)" }),
    s("text", { x: 32, y: 36.5, "text-anchor": "middle" }, text));
}
