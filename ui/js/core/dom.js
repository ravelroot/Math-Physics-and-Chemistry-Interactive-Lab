const SVG = "http://www.w3.org/2000/svg";
const PROPERTIES = new Set(["checked", "value", "disabled", "hidden", "open"]);

function fill(node, props, children) {
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith("on")) node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === "style") for (const [name, v] of Object.entries(value)) node.style.setProperty(name, v);
    else if (PROPERTIES.has(key)) node[key] = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.flat(4).filter((c) => c !== undefined && c !== null && c !== false).map((c) => (c instanceof Node ? c : String(c))));
  return node;
}

export const h = (tag, props, ...children) => fill(document.createElement(tag), props, children);
export const s = (tag, props, ...children) => fill(document.createElementNS(SVG, tag), props, children);

const SHAPES = {
  back: "M7 3h2v2H7zM5 5h2v2H5zM3 7h11v2H3zM5 9h2v2H5zM7 11h2v2H7z",
  next: "M7 3h2v2H7zM9 5h2v2H9zM2 7h11v2H2zM9 9h2v2H9zM7 11h2v2H7z",
  full: "M1 1h5v2H3v3H1zM10 1h5v5h-2V3h-3zM1 10h2v3h3v2H1zM13 10h2v5h-5v-2h3z",
  list: "M1 2h3v3H1zM6 2h9v3H6zM1 7h3v3H1zM6 7h9v3H6zM1 12h3v3H1zM6 12h9v3H6z",
  tune: "M1 4h3v2H1zM4 2h3v6H4zM7 4h8v2H7zM1 10h8v2H1zM9 8h3v6H9zM12 10h3v2h-3z",
  hide: "M5 3h6v2H5zM3 5h2v2H3zM11 5h2v2h-2zM1 7h2v2H1zM13 7h2v2h-2zM3 9h2v2H3zM11 9h2v2h-2zM5 11h6v2H5zM7 7h2v2H7z",
  sun: "M7 0h2v2H7zM7 14h2v2H7zM0 7h2v2H0zM14 7h2v2h-2zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v8H6zM4 6h2v4H4zM10 6h2v4h-2z",
  moon: "M5 1h4v2H7v2H5zM3 3h2v2H3zM1 5h4v5H1zM3 10h4v2H3zM5 12h8v2H5zM7 10h6v2H7zM13 9h2v3h-2zM5 5h2v5H5zM7 8h2v2H7z",
  palette: "M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9zM11 11v2h2v-2z",
  yes: "M13 3h2v2h-2zM11 5h2v2h-2zM9 7h2v2H9zM7 9h2v2H7zM5 11h2v2H5zM3 9h2v2H3zM1 7h2v2H1z",
  close: "M2 2h2v2H2zM4 4h2v2H4zM6 6h4v4H6zM10 4h2v2h-2zM12 2h2v2h-2zM4 10h2v2H4zM2 12h2v2H2zM10 10h2v2h-2zM12 12h2v2h-2z",
  play: "M4 2h2v12H4zM6 3h2v10H6zM8 4h2v8H8zM10 5h2v6h-2zM12 7h2v2h-2z",
  pause: "M3 2h4v12H3zM9 2h4v12H9z",
  again: "M3 7h2v4H3zM5 11h2v2H5zM7 13h4v-2h2V7h2v4h-2v2h-2v2H7zM11 5h2v2h-2zM5 3h6v2H5zM3 1h2v8H1V7h2zM5 5h2v2H5z",
  lab: "M4 0h8v2H4zM6 2h4v4H6zM4 6h2v4H4zM10 6h2v4h-2zM2 10h12v2H2zM0 12h16v4H0z",
  study: "M0 1h6v2H0zM10 1h6v2h-6zM0 3h2v8H0zM6 3h4v8H6zM14 3h2v8h-2zM0 11h16v2H0zM6 13h4v2H6z",
  practice: "M10 0h4v2h-4zM8 2h2v2H8zM12 2h4v2h-4zM6 4h6v2H6zM14 4h2v2h-2zM4 6h10v2H4zM2 8h10v2H2zM0 10h2v2H0zM4 10h6v2H4zM0 12h4v2H0zM6 12h2v2H6zM0 14h6v2H0z",
  search: "M4 1h5v2H4zM2 3h2v6H2zM9 3h2v6H9zM4 9h5v2H4zM10 10h2v2h-2zM12 12h3v3h-3z",
};

export const icon = (name) => s("svg", { class: `icon-${name}`, width: 16, height: 16, viewBox: "0 0 16 16", fill: "currentColor", "shape-rendering": "crispEdges", "aria-hidden": "true" }, s("path", { d: SHAPES[name] }));

export const button = (text, onClick, kind = "", extra = {}) => h("button", { class: `btn ${kind}`.trim(), type: "button", onClick, ...extra }, text);

if (globalThis.SVGElement) {
  SVGElement.prototype.setAttribute = function setAttribute(name, value) {
    if (name === "style") this.style.cssText = value;
    else Element.prototype.setAttribute.call(this, name, value);
  };
}

export const comma = (source) => source.replace(/(\d),(?=\d)/g, "$1{,}");

export function tex(source, display = false) {
  const box = h(display ? "div" : "span", { class: display ? "tex tex-block" : "tex" });
  if (display) box.tabIndex = 0;
  window.katex.render(comma(source), box, { displayMode: display, throwOnError: false, strict: "ignore" });
  return box;
}

export function rich(text) {
  return text.split(/(\*\*[^*]+\*\*|\$[^$]+\$)/).filter(Boolean).map((part) => {
    if (part.startsWith("**")) return h("strong", null, part.slice(2, -2));
    if (part.startsWith("$")) return tex(part.slice(1, -1));
    return part;
  });
}
