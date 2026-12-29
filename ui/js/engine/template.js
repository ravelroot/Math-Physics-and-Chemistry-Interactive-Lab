import { decimal } from "../core/format.js";
import { compile } from "./expr.js";

const HOLE = /\{([^{}]+)\}/g;

const signedText = (value, places) => `${value < 0 ? "−" : "+"} ${decimal(Math.abs(value), places)}`;

export function template(source) {
  const parts = [];
  const names = new Set();
  let last = 0;
  for (const found of source.matchAll(HOLE)) {
    parts.push(source.slice(last, found.index));
    const [, expression, signed, digits] = found[1].match(/^(.*?)(?:\|(\+?)(\d))?$/s);
    const run = compile(expression);
    run.names.forEach((name) => names.add(name));
    const places = digits === undefined ? 2 : Number(digits);
    parts.push(signed ? (scope) => signedText(run(scope), places) : (scope) => decimal(run(scope), places));
    last = found.index + found[0].length;
  }
  parts.push(source.slice(last));
  const fill = (scope) => parts.map((part) => (typeof part === "string" ? part : part(scope))).join("");
  fill.names = names;
  return fill;
}
