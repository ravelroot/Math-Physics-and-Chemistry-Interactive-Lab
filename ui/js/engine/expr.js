import { decimal } from "../core/format.js";

const TOKEN = /\s+|(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+)|([\p{L}_][\p{L}\p{N}_]*)|"([^"]*)"|(<=|>=|==|!=|&&|\|\||[-+*/^%()<>?:,!])/uy;

export const CONSTANTS = Object.freeze({ pi: Math.PI, tau: Math.PI * 2, e: Math.E, inf: Infinity });

const LANCZOS = [676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7];

export function gamma(z) {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  const x = z - 1;
  const base = x + 7.5;
  const total = LANCZOS.reduce((sum, value, i) => sum + value / (x + i + 1), 0.9999999999998099);
  return Math.sqrt(2 * Math.PI) * base ** (x + 0.5) * Math.exp(-base) * total;
}

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) return gamma(n + 1);
  let total = 1;
  for (let i = 2; i <= n; i++) total *= i;
  return total;
}

export function choose(n, k) {
  if (k < 0 || k > n) return 0;
  let total = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) total = (total * (n - i + 1)) / i;
  return Math.round(total);
}

export function gcd(a, b) {
  let [x, y] = [Math.abs(a), Math.abs(b)];
  while (y) [x, y] = [y, x % y];
  return x;
}

export function erf(x) {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const tail = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return Math.sign(x) * (1 - tail * Math.exp(-x * x));
}

const RADIAN = Math.PI / 180;
const modulo = (a, b) => ((a % b) + b) % b;

const settle = (value) => (Math.abs(value) < 1e-15 ? 0 : value);

export const FUNCTIONS = Object.freeze({
  sin: (x) => settle(Math.sin(x)), cos: (x) => settle(Math.cos(x)), tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh,
  sind: (x) => settle(Math.sin(x * RADIAN)), cosd: (x) => settle(Math.cos(x * RADIAN)), tand: (x) => Math.tan(x * RADIAN),
  asind: (x) => Math.asin(x) / RADIAN, acosd: (x) => Math.acos(x) / RADIAN, atand: (x) => Math.atan(x) / RADIAN,
  exp: Math.exp, ln: Math.log, log: Math.log10, log2: Math.log2, sqrt: Math.sqrt, cbrt: Math.cbrt,
  abs: Math.abs, sign: Math.sign, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc,
  min: Math.min, max: Math.max, hypot: Math.hypot, mod: modulo, fact: factorial, comb: choose, gcd, gamma, erf,
  clamp: (x, low, high) => Math.min(high, Math.max(low, x)), num: decimal,
});

function loop(reduce, start) {
  return ([from, to, body], name) => (scope) => {
    const [first, last, saved] = [from(scope), to(scope), scope[name]];
    let total = start;
    for (let k = first; k <= last + 1e-9; k++) {
      scope[name] = k;
      total = reduce(total, body(scope));
    }
    scope[name] = saved;
    return total;
  };
}

const SIMPSON = 240;

const FORMS = {
  sum: { size: 3, build: loop((a, b) => a + b, 0) },
  prod: { size: 3, build: loop((a, b) => a * b, 1) },
  iter: { size: 3, build: ([start, times, body], name) => (scope) => {
    const saved = scope[name];
    const count = Math.min(2000, times(scope));
    let value = start(scope);
    for (let k = 1; k <= count + 1e-9; k++) {
      scope[name] = value;
      value = body(scope);
    }
    scope[name] = saved;
    return value;
  } },
  integral: { size: 3, build: ([from, to, body], name) => (scope) => {
    const [a, b, saved] = [from(scope), to(scope), scope[name]];
    const step = (b - a) / SIMPSON;
    let total = 0;
    for (let i = 0; i <= SIMPSON; i++) {
      scope[name] = a + i * step;
      total += body(scope) * (i === 0 || i === SIMPSON ? 1 : i % 2 ? 4 : 2);
    }
    scope[name] = saved;
    return (total * step) / 3;
  } },
  der: { size: 2, build: ([at, body], name) => (scope) => {
    const [x, saved] = [at(scope), scope[name]];
    const h = 1e-4 * Math.max(1, Math.abs(x));
    scope[name] = x + h;
    const above = body(scope);
    scope[name] = x - h;
    const below = body(scope);
    scope[name] = saved;
    return (above - below) / (2 * h);
  } },
  root: { size: 3, build: ([from, to, body], name) => (scope) => {
    let [low, high] = [from(scope), to(scope)];
    const saved = scope[name];
    const at = (x) => { scope[name] = x; return body(scope); };
    const rising = at(high) > 0;
    for (let i = 0; i < 60; i++) {
      const middle = (low + high) / 2;
      if (at(middle) > 0 === rising) high = middle;
      else low = middle;
    }
    scope[name] = saved;
    return (low + high) / 2;
  } },
};

const BINARY = {
  "+": (a, b) => (s) => a(s) + b(s), "-": (a, b) => (s) => a(s) - b(s), "*": (a, b) => (s) => a(s) * b(s),
  "/": (a, b) => (s) => a(s) / b(s), "%": (a, b) => (s) => modulo(a(s), b(s)), "^": (a, b) => (s) => a(s) ** b(s),
  "<": (a, b) => (s) => a(s) < b(s), ">": (a, b) => (s) => a(s) > b(s), "<=": (a, b) => (s) => a(s) <= b(s) + 1e-12, ">=": (a, b) => (s) => a(s) >= b(s) - 1e-12,
  "==": (a, b) => (s) => same(a(s), b(s)), "!=": (a, b) => (s) => !same(a(s), b(s)),
  "&&": (a, b) => (s) => a(s) && b(s), "||": (a, b) => (s) => a(s) || b(s),
};
const LEVELS = [["||"], ["&&"], ["==", "!=", "<=", ">=", "<", ">"], ["+", "-"], ["*", "/", "%"]];

const same = (a, b) => (typeof a === "number" && typeof b === "number" ? Math.abs(a - b) < 1e-9 : a === b);

function tokenize(source) {
  const tokens = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < source.length) {
    const start = TOKEN.lastIndex;
    const found = TOKEN.exec(source);
    if (!found) throw new SyntaxError(`"${source}": símbolo inesperado na posição ${start + 1}`);
    const [, number, name, text, sign] = found;
    if (number !== undefined) tokens.push({ kind: "number", value: Number(number) });
    else if (name !== undefined) tokens.push({ kind: "name", value: name });
    else if (text !== undefined) tokens.push({ kind: "text", value: text });
    else if (sign !== undefined) tokens.push({ kind: "sign", value: sign });
  }
  return tokens;
}

export function compile(source) {
  const tokens = tokenize(source);
  const names = new Set();
  const bound = [];
  let at = 0;

  const fail = (message) => { throw new SyntaxError(`"${source}": ${message}`); };
  const peek = (value) => tokens[at]?.kind === "sign" && tokens[at].value === value;
  const take = (value) => (peek(value) ? tokens[at++] : null);
  const expect = (value) => take(value) ?? fail(`faltou "${value}"`);

  function ternary() {
    const test = binary(0);
    if (!take("?")) return test;
    const yes = ternary();
    expect(":");
    const no = ternary();
    return (s) => (test(s) ? yes(s) : no(s));
  }

  function binary(level) {
    if (level === LEVELS.length) return unary();
    let left = binary(level + 1);
    for (;;) {
      const sign = LEVELS[level].find(peek);
      if (!sign) return left;
      at++;
      left = BINARY[sign](left, binary(level + 1));
    }
  }

  function unary() {
    if (take("-")) {
      const value = unary();
      return (s) => -value(s);
    }
    if (take("+")) return unary();
    if (take("!")) {
      const value = unary();
      return (s) => !value(s);
    }
    const base = primary();
    return take("^") ? BINARY["^"](base, unary()) : base;
  }

  function list() {
    const items = [];
    if (take(")")) return items;
    do items.push(ternary()); while (take(","));
    expect(")");
    return items;
  }

  function form(name) {
    const { size, build } = FORMS[name];
    const variable = tokens[at++];
    if (variable?.kind !== "name") fail(`"${name}" precisa de uma variável`);
    expect(",");
    bound.push(variable.value);
    const parts = list();
    bound.pop();
    if (parts.length !== size) fail(`"${name}" recebeu ${parts.length + 1} partes`);
    return build(parts, variable.value);
  }

  function primary() {
    const token = tokens[at++] ?? fail("expressão incompleta");
    if (token.kind === "number" || token.kind === "text") return () => token.value;
    if (token.kind === "sign") {
      if (token.value !== "(") fail(`"${token.value}" fora de lugar`);
      const inside = ternary();
      expect(")");
      return inside;
    }
    const name = token.value;
    if (take("(")) {
      if (Object.hasOwn(FORMS, name)) return form(name);
      if (!Object.hasOwn(FUNCTIONS, name)) fail(`função "${name}" não existe`);
      const run = FUNCTIONS[name];
      const args = list();
      if (args.length === 1) return (s) => run(args[0](s));
      if (args.length === 2) return (s) => run(args[0](s), args[1](s));
      return (s) => run(...args.map((arg) => arg(s)));
    }
    if (!bound.includes(name)) names.add(name);
    if (Object.hasOwn(CONSTANTS, name)) return (s) => (name in s ? s[name] : CONSTANTS[name]);
    return (s) => s[name];
  }

  if (!tokens.length) fail("expressão vazia");
  const run = ternary();
  if (at < tokens.length) fail(`"${tokens[at].value}" sobrando`);
  run.names = names;
  return run;
}

export const scope = (values = {}) => Object.assign(Object.create(null), values);

export const evaluate = (source, values) => compile(source)(scope(values));
