const TABLE = `H Hidrogênio 1.008 2.2|He Hélio 4.0026|Li Lítio 6.94 0.98|Be Berílio 9.0122 1.57|B Boro 10.81 2.04|C Carbono 12.011 2.55|N Nitrogênio 14.007 3.04|O Oxigênio 15.999 3.44|F Flúor 18.998 3.98|Ne Neônio 20.18|Na Sódio 22.99 0.93|Mg Magnésio 24.305 1.31|Al Alumínio 26.982 1.61|Si Silício 28.085 1.9|P Fósforo 30.974 2.19|S Enxofre 32.06 2.58|Cl Cloro 35.45 3.16|Ar Argônio 39.95|K Potássio 39.098 0.82|Ca Cálcio 40.078 1|Sc Escândio 44.956 1.36|Ti Titânio 47.867 1.54|V Vanádio 50.942 1.63|Cr Cromo 51.996 1.66|Mn Manganês 54.938 1.55|Fe Ferro 55.845 1.83|Co Cobalto 58.933 1.88|Ni Níquel 58.693 1.91|Cu Cobre 63.546 1.9|Zn Zinco 65.38 1.65|Ga Gálio 69.723 1.81|Ge Germânio 72.63 2.01|As Arsênio 74.922 2.18|Se Selênio 78.971 2.55|Br Bromo 79.904 2.96|Kr Criptônio 83.798 3|Rb Rubídio 85.468 0.82|Sr Estrôncio 87.62 0.95|Y Ítrio 88.906 1.22|Zr Zircônio 91.224 1.33|Nb Nióbio 92.906 1.6|Mo Molibdênio 95.95 2.16|Tc Tecnécio 98 1.9|Ru Rutênio 101.07 2.2|Rh Ródio 102.91 2.28|Pd Paládio 106.42 2.2|Ag Prata 107.87 1.93|Cd Cádmio 112.41 1.69|In Índio 114.82 1.78|Sn Estanho 118.71 1.96|Sb Antimônio 121.76 2.05|Te Telúrio 127.6 2.1|I Iodo 126.9 2.66|Xe Xenônio 131.29 2.6|Cs Césio 132.91 0.79|Ba Bário 137.33 0.89|La Lantânio 138.91 1.1|Ce Cério 140.12 1.12|Pr Praseodímio 140.91 1.13|Nd Neodímio 144.24 1.14|Pm Promécio 145|Sm Samário 150.36 1.17|Eu Európio 151.96|Gd Gadolínio 157.25 1.2|Tb Térbio 158.93|Dy Disprósio 162.5 1.22|Ho Hólmio 164.93 1.23|Er Érbio 167.26 1.24|Tm Túlio 168.93 1.25|Yb Itérbio 173.05|Lu Lutécio 174.97 1.27|Hf Háfnio 178.49 1.3|Ta Tântalo 180.95 1.5|W Tungstênio 183.84 2.36|Re Rênio 186.21 1.9|Os Ósmio 190.23 2.2|Ir Irídio 192.22 2.2|Pt Platina 195.08 2.28|Au Ouro 196.97 2.54|Hg Mercúrio 200.59 2|Tl Tálio 204.38 1.62|Pb Chumbo 207.2 2.33|Bi Bismuto 208.98 2.02|Po Polônio 209 2|At Astato 210 2.2|Rn Radônio 222|Fr Frâncio 223 0.7|Ra Rádio 226 0.9|Ac Actínio 227 1.1|Th Tório 232.04 1.3|Pa Protactínio 231.04 1.5|U Urânio 238.03 1.38|Np Netúnio 237 1.36|Pu Plutônio 244 1.28|Am Amerício 243 1.3|Cm Cúrio 247 1.3|Bk Berquélio 247 1.3|Cf Califórnio 251 1.3|Es Einstênio 252 1.3|Fm Férmio 257 1.3|Md Mendelévio 258 1.3|No Nobélio 259 1.3|Lr Laurêncio 262|Rf Rutherfórdio 267|Db Dúbnio 268|Sg Seabórgio 269|Bh Bóhrio 270|Hs Hássio 277|Mt Meitnério 278|Ds Darmstádtio 281|Rg Roentgênio 282|Cn Copernício 285|Nh Nihônio 286|Fl Fleróvio 289|Mc Moscóvio 290|Lv Livermório 293|Ts Tenesso 294|Og Oganessônio 294`;

const NOBLE = [2, 10, 18, 36, 54, 86, 118];
const ORDER = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s", "4f", "5d", "6p", "7s", "5f", "6d", "7p"];
const ROOM = { s: 2, p: 6, d: 10, f: 14 };
const SPECIAL = {
  Cr: { "4s": 1, "3d": 5 }, Cu: { "4s": 1, "3d": 10 }, Nb: { "5s": 1, "4d": 4 }, Mo: { "5s": 1, "4d": 5 }, Ru: { "5s": 1, "4d": 7 }, Rh: { "5s": 1, "4d": 8 }, Pd: { "5s": 0, "4d": 10 }, Ag: { "5s": 1, "4d": 10 },
  La: { "4f": 0, "5d": 1 }, Ce: { "4f": 1, "5d": 1 }, Gd: { "4f": 7, "5d": 1 }, Pt: { "6s": 1, "5d": 9 }, Au: { "6s": 1, "5d": 10 }, Ac: { "5f": 0, "6d": 1 }, Th: { "5f": 0, "6d": 2 }, Pa: { "5f": 2, "6d": 1 }, U: { "5f": 3, "6d": 1 }, Np: { "5f": 4, "6d": 1 }, Cm: { "5f": 7, "6d": 1 }, Lr: { "7p": 1, "6d": 0 },
};

function place(z) {
  const period = NOBLE.findIndex((last) => z <= last) + 1;
  const start = period === 1 ? 0 : NOBLE[period - 2];
  const at = z - start;
  const size = NOBLE[period - 1] - start;
  if (size === 2) return { period, group: at === 1 ? 1 : 18, series: 0 };
  if (size === 8) return { period, group: at <= 2 ? at : at + 10, series: 0 };
  if (size === 18) return { period, group: at, series: 0 };
  if (at <= 2) return { period, group: at, series: 0 };
  if (at <= 17) return { period, group: 3, series: at - 2 };
  return { period, group: at - 14, series: 0 };
}

function family(z, { period, group, series }) {
  if (z === 1) return "não metal";
  if (series) return period === 6 ? "lantanídeo" : "actinídeo";
  if (group === 18) return "gás nobre";
  if (group === 1) return "metal alcalino";
  if (group === 2) return "metal alcalino-terroso";
  if (group === 17) return "halogênio";
  if (group <= 12) return "metal de transição";
  if ([5, 14, 32, 33, 51, 52].includes(z)) return "semimetal";
  if ([6, 7, 8, 15, 16, 34].includes(z)) return "não metal";
  return "outro metal";
}

function configuration(symbol, z) {
  let left = z;
  const filled = {};
  for (const name of ORDER) {
    if (left <= 0) break;
    filled[name] = Math.min(left, ROOM[name[1]]);
    left -= filled[name];
  }
  Object.assign(filled, SPECIAL[symbol]);
  return ORDER.filter((name) => filled[name]).map((name) => [name, filled[name]]);
}

export const ELEMENTS = TABLE.split("|").map((line, i) => {
  const [symbol, name, mass, pull] = line.split(" ");
  const spot = place(i + 1);
  const shells = configuration(symbol, i + 1);
  const layers = [];
  for (const [level, amount] of shells) layers[Number(level[0]) - 1] = (layers[Number(level[0]) - 1] ?? 0) + amount;
  return { z: i + 1, symbol, name, mass: Number(mass), pull: pull ? Number(pull) : null, ...spot, family: family(i + 1, spot), shells, layers };
});

const BY_SYMBOL = new Map(ELEMENTS.map((element) => [element.symbol, element]));

export const elementOf = (symbol) => BY_SYMBOL.get(symbol);

export function countAtoms(formula) {
  const stack = [new Map()];
  const pattern = /([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/y;
  while (pattern.lastIndex < formula.length) {
    const start = pattern.lastIndex;
    const found = pattern.exec(formula);
    if (!found) throw new SyntaxError(`Não entendi "${formula.slice(start)}"`);
    const [, symbol, amount, open, times] = found;
    if (symbol) {
      if (!BY_SYMBOL.has(symbol)) throw new SyntaxError(`O elemento "${symbol}" não existe`);
      stack.at(-1).set(symbol, (stack.at(-1).get(symbol) ?? 0) + Number(amount || 1));
    } else if (open) stack.push(new Map());
    else {
      if (stack.length < 2) throw new SyntaxError("Há um parêntese fechado a mais");
      const group = stack.pop();
      for (const [name, value] of group) stack.at(-1).set(name, (stack.at(-1).get(name) ?? 0) + value * Number(times || 1));
    }
  }
  if (stack.length > 1) throw new SyntaxError("Faltou fechar um parêntese");
  return stack[0];
}

export const molarMass = (formula) => [...countAtoms(formula)].reduce((sum, [symbol, amount]) => sum + elementOf(symbol).mass * amount, 0);

const LOWERED = "₀₁₂₃₄₅₆₇₈₉";
export const pretty = (formula) => formula.replace(/\d/g, (digit) => LOWERED[digit]);
