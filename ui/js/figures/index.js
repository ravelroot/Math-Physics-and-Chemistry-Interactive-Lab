const GROUPS = {
  numbers: ["fracao", "crivo", "euclides", "pascal", "bases", "cifra"],
  logic: ["verdade", "venn", "somador", "ladder"],
  algebra: ["matriz", "cayley", "ordenacao", "grafo", "neuronios", "galton"],
  fractals: ["mandelbrot", "fractal", "vida"],
  shapes: ["mosaico", "poincare", "raster", "brilho", "convolucao", "gcode"],
  chemistry: ["periodica", "balanco", "molar", "camadas", "gas"],
  physics: ["circuito", "lente", "ondas", "cores"],
};

const LOADERS = {
  numbers: () => import("./numbers.js"),
  logic: () => import("./logic.js"),
  algebra: () => import("./algebra.js"),
  fractals: () => import("./fractals.js"),
  shapes: () => import("./shapes.js"),
  chemistry: () => import("./chemistry.js"),
  physics: () => import("./physics.js"),
};

export const SPECIALS = Object.values(GROUPS).flat();

export async function special(name, args = []) {
  const group = Object.keys(GROUPS).find((key) => GROUPS[key].includes(name));
  if (!group) throw new RangeError(`figura "${name}" não existe`);
  const { [name]: build } = await LOADERS[group]();
  return build(...args);
}
