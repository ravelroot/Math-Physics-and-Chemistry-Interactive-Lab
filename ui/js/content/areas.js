export const AREAS = [
  {
    id: "matematica", name: "Matemática e Álgebras", short: "Matemática", lead: "Dos números naturais ao cálculo, passando por todas as álgebras: elementar, linear, booleana, abstrata, vetorial e tensorial.",
    figure: "alcance 8 | cam 0.7;0.55 | graf 0.9*sin(hypot(x,y)*2)/(0.35+hypot(x,y)*0.6);-3;3;-3;3;44",
    modules: ["numeros", "sistemas-numeracao", "fracoes", "potencias", "divisibilidade", "proporcao", "medidas", "graficos", "algebra-elementar", "equacoes", "financeira", "conjuntos-logica", "funcoes", "afim-quadratica", "inequacoes", "exponencial-log", "trigonometria", "trigonometria-avancada", "sequencias", "matrizes", "combinatoria", "probabilidade", "estatistica", "complexos", "polinomios", "derivadas", "aplicacoes-derivadas", "integrais", "series", "calculo-vetorial", "equacoes-diferenciais", "edp", "sistemas-dinamicos", "algebra-linear", "algebra-booleana", "relacoes", "algebra-abstrata", "outras-algebras", "teoria-numeros", "numeros-avancada", "combinatoria-avancada", "grafos", "distribuicoes", "inferencia", "estocasticos", "analise", "medida-funcional", "transformadas", "metodos-numericos", "otimizacao", "fundamentos-logica"],
  },
  {
    id: "geometria", name: "Geometrias", short: "Geometria", lead: "Euclidiana, analítica, vetorial, descritiva, projetiva, esférica, hiperbólica, diferencial, fractal e topologia.",
    figure: "alcance 5 | cam 0.5;0.35 | solido dodecaedro;1.35 # azul",
    modules: ["fundamentos", "triangulos", "poligonos", "circulo", "areas", "semelhanca", "transformacoes", "planificacoes", "espacial", "posicao", "poliedros", "analitica", "conicas", "curvas-famosas", "descritiva", "vetorial", "euclidiana-avancada", "simetria", "projetiva", "inversiva", "nao-euclidianas", "cartografia", "diferencial", "superficies", "variedades", "topologia", "algebrica", "fractal", "dimensoes"],
  },
  {
    id: "fisica", name: "Física", short: "Física", lead: "Do movimento de uma bola às partículas elementares: mecânica, calor, ondas, eletricidade, relatividade e quântica.",
    figure: "alcance 7 | cam 0.6;0.5 | graf 0.3*(sin(6*hypot(x-0.9,y))+sin(6*hypot(x+0.9,y)));-2.4;2.4;-2.4;2.4;52",
    modules: ["grandezas", "medicao", "cinematica", "lancamentos", "newton", "energia", "impulso", "estatica", "hidrostatica", "calor", "luz", "gravitacao", "dinamica-circular", "rotacao", "oscilacoes", "ondas", "acustica", "optica", "termodinamica", "eletrostatica", "circuitos", "magnetismo", "eletronica", "energia-eletrica", "terra", "biofisica", "fluidos", "maxwell", "optica-ondulatoria", "laser", "relatividade", "quantica", "quantica-avancada", "nuclear", "particulas", "campos", "analitica", "estatistica", "solidos", "materia-magnetica", "astrofisica", "buracos-negros", "caos"],
  },
  {
    id: "quimica", name: "Química", short: "Química", lead: "Do átomo aos materiais: ligações, reações, soluções, energia, equilíbrio, eletroquímica, orgânica e quântica.",
    figure: "alcance 9 | cam 0.4;0.35 | mol etanol;1.25",
    modules: ["materia", "laboratorio", "atomo", "tabela", "ligacoes", "funcoes", "nomenclatura", "reacoes", "leis-ponderais", "estequiometria", "moleculas", "elementos", "cristais", "gases", "solucoes", "coligativas", "destilacao", "termoquimica", "cinetica", "equilibrio", "ph", "teorias-acidos", "eletroquimica", "radioatividade", "organica", "funcoes-organicas", "isomeria", "reacoes-organicas", "farmacos", "geoquimica", "polimeros", "materiais", "nano", "energia", "bioquimica", "conformacao", "mecanismos", "quimica-quantica", "fisico-quimica", "analitica", "espectroscopia", "coordenacao", "ambiental", "industrial"],
  },
  {
    id: "aplicada", name: "Computação, 3D e Máquinas", short: "Aplicada", lead: "Onde a teoria vira produto: programação, inteligência artificial, modelagem 3D, robótica e máquinas industriais.",
    figure: "alcance 7.4 | cam 1.2;0.75 | roda -1.02;0;0;1.5;18;0.5;0 # azul | roda 1.5;0;0;1;12;0.5;pi/12 # laranja",
    modules: ["binario", "circuitos-digitais", "algoritmos", "estruturas", "informacao", "criptografia", "aprendizado", "linguagem", "sinais", "simulacao", "computacao-quantica", "transformacoes-3d", "quaternios", "malhas", "curvas", "renderizacao", "fisica-jogos", "impressao-3d", "maquinas-simples", "transmissoes", "mecanismos", "resistencia", "motores-eletricos", "motores-termicos", "hidraulica", "controle", "robotica", "usinagem", "termofluidos", "producao"],
  },
];
