const GROUPS = { mechanics: ["pendulo", "lorenz", "orbitas"], fields: ["membrana", "gas", "calor"], bodies: ["tecido", "bando"], machines: ["robo", "motor"] };

const LOADERS = {
  mechanics: () => import("./mechanics.js"),
  fields: () => import("./fields.js"),
  bodies: () => import("./bodies.js"),
  machines: () => import("./machines.js"),
};

export const SIMS = Object.values(GROUPS).flat();

export async function createSim(name) {
  const group = Object.keys(GROUPS).find((key) => GROUPS[key].includes(name));
  if (!group) throw new RangeError(`simulação "${name}" não existe`);
  const { [name]: build } = await LOADERS[group]();
  return build();
}
