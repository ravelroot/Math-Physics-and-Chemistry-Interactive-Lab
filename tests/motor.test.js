import assert from "node:assert/strict";
import { test } from "node:test";
import { comma } from "../ui/js/core/dom.js";
import { decimal, plainText, slug } from "../ui/js/core/format.js";
import { FUNCTIONS, choose, compile, evaluate, gcd } from "../ui/js/engine/expr.js";
import { parseLesson } from "../ui/js/engine/lesson.js";
import { parsePlane } from "../ui/js/engine/plane.js";
import { buildSpace, parseSpace } from "../ui/js/engine/space.js";
import { template } from "../ui/js/engine/template.js";
import { readGcode } from "../ui/js/figures/shapes.js";
import { ELEMENTS, countAtoms, molarMass } from "../ui/js/science/elements.js";
import { LATTICES, lattice } from "../ui/js/science/lattices.js";
import { MOLECULES, molecule } from "../ui/js/science/molecules.js";
import { SOLIDS, platonic } from "../ui/js/science/solids.js";
import { rank } from "../ui/js/views/search.js";

const near = (value, wanted, slack = 1e-6) => assert.ok(Math.abs(value - wanted) <= slack, `${value}, esperava ${wanted}`);

test("contas respeitam a ordem das operações", () => {
  assert.equal(evaluate("2+3*4^2"), 50);
  assert.equal(evaluate("-2^2"), -4);
  assert.equal(evaluate("2^3^2"), 512);
  assert.equal(evaluate("7%4 + (-1)%4"), 6);
  assert.equal(evaluate("3>2 && 1!=1 ? 10 : 20"), 20);
  near(evaluate("0.1+0.2 == 0.3 ? 1 : 0"), 1);
});

test("funções e formas dão valores conhecidos", () => {
  near(evaluate("sind(30)+cosd(60)+tand(45)"), 2);
  near(evaluate("integral(x,0,pi,sin(x))"), 2, 1e-6);
  near(evaluate("der(x,2,x^3)"), 12, 1e-4);
  near(evaluate("root(x,0,2,x^2-2)"), Math.SQRT2, 1e-9);
  near(evaluate("iter(x,1,30,1+1/x)"), 1.6180339887, 1e-9);
  near(evaluate("sum(k,1,100,k)"), 5050);
  near(evaluate("prod(k,1,6,k)"), 720);
  near(evaluate("gamma(5)+fact(4)"), 48, 1e-6);
  near(evaluate("erf(1)"), 0.8427007929, 1e-6);
  assert.equal(gcd(48, 18), 6);
  assert.equal(choose(6, 2), 15);
});

test("a linguagem das contas não alcança o navegador", () => {
  for (const source of ["constructor(1)", "window(1)", "eval(\"1\")", "toString(1)", "__proto__(1)", "a.b", "x[0]", "1;2", "2 3", "", "(", "sum(1,2,3)"]) assert.throws(() => compile(source)({}), source);
  assert.equal(evaluate("iter(x,0,1000000,x+1)"), 2000);
  assert.ok(Object.isFrozen(FUNCTIONS));
});

test("textos com contas usam o formato brasileiro", () => {
  assert.equal(template("x = {x|2}")({ x: 1234.5 }), "x = 1.234,5");
  assert.equal(template("{x|+1} e {x < 0 ? \"menor\" : \"maior\"}")({ x: -2.25 }), "− 2,3 e menor");
  assert.equal(decimal(6.022e23, 3), "6,02 × 10²³");
  assert.equal(decimal(Number.NaN), "indefinido");
  assert.equal(plainText("Álgebra e Função"), "algebra e funcao");
  assert.equal(slug("Lei de Snell: refração"), "lei-de-snell-refracao");
  assert.equal(comma("3,5"), "3{,}5");
});

test("cenas com erro são recusadas com explicação", () => {
  assert.throws(() => parsePlane("curva y+zz"), /nome desconhecido/);
  assert.throws(() => parsePlane("curva x # brilhante"), /não existe/);
  assert.throws(() => parsePlane("inventado 1;2"), /não existe/);
  assert.throws(() => parsePlane("ponto 1"), /esperava 2 valores/);
  assert.throws(() => buildSpace(parseSpace("mol nada")), /não existe/);
});

test("aulas são lidas por inteiro", () => {
  const lesson = parseLesson("# Título | basico\n> Abertura\n## Tópico\nTexto.\n~ Uso\n$ a+b\n@ a | altura\n% curva x\n= Conta | in x;1;0;9;Valor | out Dobro ; 2*x\n? Quanto?\n- Some. :: 1+1\n* 2\n! 1+1 = 2");
  const [topic] = lesson.topics;
  assert.equal(lesson.level, "basico");
  assert.equal(topic.id, "topico");
  assert.deepEqual(topic.exercises[0], { question: "Quanto?", steps: [{ text: "Some.", formula: "1+1" }], answer: "2", checks: ["1+1 = 2"] });
  assert.equal(topic.calculators[0].outputs[0].digits, 3);
});

test("tabela periódica tem 118 elementos em lugares próprios", () => {
  assert.equal(ELEMENTS.length, 118);
  assert.equal(new Set(ELEMENTS.map(({ symbol }) => symbol)).size, 118);
  assert.equal(new Set(ELEMENTS.map(({ period, group, series }) => `${period}/${group}/${series ?? ""}`)).size, 118);
  for (const { z, layers } of ELEMENTS) assert.equal(layers.reduce((sum, amount) => sum + amount, 0), z);
});

test("massas molares batem com a tabela", () => {
  for (const [formula, mass] of [["H2O", 18.015], ["C6H12O6", 180.156], ["Ca(OH)2", 74.092], ["(NH4)2SO4", 132.14]]) near(molarMass(formula), mass, 0.02);
  assert.deepEqual([...countAtoms("Fe2(SO4)3")], [["Fe", 2], ["S", 3], ["O", 12]]);
  for (const wrong of ["Xx2", "Ca(OH", "h2o", "H2O)", "<b>"]) assert.throws(() => countAtoms(wrong), SyntaxError);
});

test("moléculas e redes não têm átomos sobrepostos", () => {
  const apart = (atoms) => { for (let i = 0; i < atoms.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(...atoms[i].at.map((value, k) => value - atoms[j].at[k])) < 0.05) return false; return true; };
  for (const name of MOLECULES) assert.ok(apart(molecule(name).atoms), name);
  for (const name of LATTICES) assert.ok(apart(lattice(name, 2).atoms) && lattice(name, 2).bonds.length, name);
});

test("sólidos de Platão obedecem à relação de Euler", () => {
  for (const name of SOLIDS) {
    const { vertices, faces } = platonic(name);
    const edges = new Set(faces.flatMap((face) => face.map((from, i) => [from, face[(i + 1) % face.length]].sort((a, b) => a - b).join("-"))));
    assert.equal(vertices.length - edges.size + faces.length, 2, name);
  }
});

test("código G vira percurso com medida certa", () => {
  const moves = readGcode("G0 X10 Y0\nG1 X10 Y30\nG3 X10 Y30 I-5 J0");
  assert.deepEqual(moves.map(({ cut }) => cut), [false, true, true]);
  near(moves[1].size, 30);
  near(moves[2].size, 2 * Math.PI * 5, 0.05);
  for (const wrong of ["G9 X1", "abc", "G2 X5 Y5", "G2 X50 Y0 R1"]) assert.throws(() => readGcode(wrong), SyntaxError);
});

test("busca prefere o começo do título e ignora acentos", () => {
  const list = ["Derivada parcial", "Regras de derivação", "Integral"].map((title) => ({ title, weight: 0, plain: plainText(title), wide: plainText(title) }));
  assert.deepEqual(rank(list, "DERIVA").map(({ title }) => title), ["Derivada parcial", "Regras de derivação"]);
  assert.deepEqual(rank(list, "  "), []);
});
