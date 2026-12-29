const CELLS = {
  cubica: { atoms: [["Fe", 0, 0, 0]], bond: 1 },
  ccc: { atoms: [["Fe", 0, 0, 0], ["Fe", 0.5, 0.5, 0.5]], bond: 0.8661 },
  cfc: { atoms: [["Cu", 0, 0, 0], ["Cu", 0.5, 0.5, 0], ["Cu", 0.5, 0, 0.5], ["Cu", 0, 0.5, 0.5]], bond: 0.7072 },
  sal: { atoms: [["Cl", 0, 0, 0], ["Cl", 0.5, 0.5, 0], ["Cl", 0.5, 0, 0.5], ["Cl", 0, 0.5, 0.5], ["Na", 0.5, 0, 0], ["Na", 0, 0.5, 0], ["Na", 0, 0, 0.5], ["Na", 0.5, 0.5, 0.5]], bond: 0.5001 },
  diamante: { atoms: [["C", 0, 0, 0], ["C", 0.5, 0.5, 0], ["C", 0.5, 0, 0.5], ["C", 0, 0.5, 0.5], ["C", 0.25, 0.25, 0.25], ["C", 0.75, 0.75, 0.25], ["C", 0.75, 0.25, 0.75], ["C", 0.25, 0.75, 0.75]], bond: 0.4331 },
};
CELLS.silicio = { ...CELLS.diamante, atoms: CELLS.diamante.atoms.map(([, ...at]) => ["Si", ...at]) };

export const LATTICES = [...Object.keys(CELLS), "grafite", "gelo"];
const ready = new Map();

function connect(atoms, reach) {
  const bonds = [];
  atoms.forEach((a, i) => atoms.forEach((b, j) => {
    if (i < j && Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1], a.at[2] - b.at[2]) < reach * 1.01) bonds.push([i, j, 1]);
  }));
  return bonds;
}

function graphite(size) {
  const atoms = [];
  const bond = 0.42;
  for (let layer = 0; layer < 3; layer++) {
    for (let i = -size - 1; i <= size + 1; i++) for (let j = -size - 1; j <= size + 1; j++) for (const extra of [0, bond]) {
      const x = (i + j) * bond * 1.5 + extra + (layer % 2) * bond;
      const y = (i - j) * bond * 0.866;
      if (Math.hypot(x, y) < size * 0.95) atoms.push({ symbol: "C", at: [x, y, (layer - 1) * 0.95] });
    }
  }
  return { atoms, bonds: connect(atoms, bond) };
}

function ice() {
  const atoms = [];
  const bonds = [];
  for (let layer = 0; layer < 2; layer++) for (let ring = 0; ring < 7; ring++) for (let k = 0; k < 6; k++) {
    const [cx, cy] = ring ? [1.73 * Math.cos((ring * Math.PI) / 3 + Math.PI / 6), 1.73 * Math.sin((ring * Math.PI) / 3 + Math.PI / 6)] : [0, 0];
    const at = [cx + Math.cos((k * Math.PI) / 3), cy + Math.sin((k * Math.PI) / 3), layer * 1.1 - 0.55 + (k % 2 ? 0.12 : -0.12)];
    if (!atoms.some((atom) => Math.hypot(atom.at[0] - at[0], atom.at[1] - at[1], atom.at[2] - at[2]) < 0.3)) atoms.push({ symbol: "O", at });
  }
  bonds.push(...connect(atoms, 1.06));
  return { atoms, bonds };
}

export function lattice(name, size) {
  const key = `${name}-${size}`;
  if (!ready.has(key)) ready.set(key, build(name, size));
  return ready.get(key);
}

function build(name, size) {
  if (name === "grafite") return graphite(size + 1);
  if (name === "gelo") return ice();
  if (!Object.hasOwn(CELLS, name)) throw new RangeError(`rede "${name}" não existe`);
  const { atoms: cell, bond } = CELLS[name];
  const atoms = [];
  const steps = Array.from({ length: size + 1 }, (_, i) => i);
  for (const i of steps) for (const j of steps) for (const k of steps) for (const [symbol, x, y, z] of cell) {
    const at = [i + x, j + y, k + z];
    if (at.every((value) => value <= size + 1e-9)) atoms.push({ symbol, at: at.map((value) => value - size / 2) });
  }
  return { atoms, bonds: connect(atoms, bond) };
}
