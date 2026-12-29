export default String.raw`
# Poliedros regulares e arquimedianos | intermediario
> Só existem cinco sólidos perfeitos, e os gregos já sabiam.

## Os cinco de Platão
Faces iguais, cantos iguais. Só cabem se os ângulos em cada canto somarem **menos de 360°**, e isso só acontece de cinco jeitos.
$ k\cdot\frac{(n-2)180°}{n}<360°
%% alcance 5.6 | cam 0.6;0.35 | escolha s;dodecaedro;Sólido;tetraedro=Tetraedro,cubo=Cubo,octaedro=Octaedro,dodecaedro=Dodecaedro,icosaedro=Icosaedro | mover e;1.5;0.6;1.8;0.05;Tamanho | solido s;e # azul | fala {s=="tetraedro" ? "4 triângulos, 4 vértices, 6 arestas." : s=="cubo" ? "6 quadrados, 8 vértices, 12 arestas." : s=="octaedro" ? "8 triângulos, 6 vértices, 12 arestas." : s=="dodecaedro" ? "12 pentágonos, 20 vértices, 30 arestas." : "20 triângulos, 12 vértices, 30 arestas."}
? Por que não há sólido regular de hexágonos?
- Três hexágonos num canto. :: 3\cdot120°=360°
* Porque ficam planos
! 3*120 = 360

## Dualidade
Ponha um ponto no centro de cada face e ligue: nasce outro sólido. Cubo e octaedro são par, dodecaedro e icosaedro também. O tetraedro é par de si mesmo.
$ F\leftrightarrow V,\qquad A=A
%% alcance 5.8 | cam 0.6;0.35 | mover e;1;0.5;1.6;0.02;Tamanho do octaedro | solido cubo;1.5 # azul; luz 0.25 | solido octaedro;0.866*e # laranja | fala Um vértice do octaedro para cada face do cubo. Os dois têm 12 arestas.
? O dual de um sólido com 20 faces e 12 vértices tem quantos vértices?
- Troque faces e vértices. :: V'=F=20
* 20
! 12-30+20 = 2

## Truncar e os arquimedianos
Corte as pontas e surgem sólidos com dois tipos de face. O icosaedro sem pontas é a **bola de futebol**.
$ V-A+F=60-90+32=2
%% alcance 9 | cam 0.6;0.35 | mover e;0.95;0.5;1.2;0.02;Tamanho | mol fulereno;e | fala Icosaedro truncado: 12 pentágonos e 20 hexágonos. É também a forma da molécula C₆₀.
? Quantas arestas tem um sólido com 60 vértices, cada um com 3 arestas?
- Cada aresta tem duas pontas. :: \frac{60\cdot3}{2}
* 90
! 60*3/2 = 90
`;
