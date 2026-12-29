export default String.raw`
# Geometria descritiva e perspectiva | intermediario
> Como guardar um objeto de três dimensões numa folha de duas, sem perder nada.

## Projeção ortogonal e as três vistas
Monge propôs olhar o objeto de frente, de cima e de lado, com raios paralelos. As três vistas juntas determinam a peça. É a base do **desenho técnico**.
$ (x,y,z)\to(x,z),\ (x,y),\ (y,z)
%% alcance 10 | cam 0.75;0.42 | tempo t;0;1;5 | caixa 0;0;-0.3;1.6;1.2;0.8 # azul | caixa -0.4;0;0.45;0.8;1.2;0.7 # laranja | sup u;v;-2.2;-2;2;-2;2;1;1 # escuro; luz 0.5 | sup u;-2.4;v;-2;2;-2.2;1.8;1;1 # escuro; luz 0.5 | sup -2.4;u;v;-2.4;2;-2.2;1.8;1;1 # escuro; luz 0.5 | var z0;-2.15 | poli -0.8;-0.6;z0;0.8;-0.6;z0;0.8;0.6;z0;-0.8;0.6;z0 # ouro; luz 0.8*t | poli -0.8;-2.35;-0.7;0.8;-2.35;-0.7;0.8;-2.35;0.1;0;-2.35;0.1;0;-2.35;0.8;-0.8;-2.35;0.8 # ouro; luz 0.8*t | poli -2.35;-0.6;-0.7;-2.35;0.6;-0.7;-2.35;0.6;0.8;-2.35;-0.6;0.8 # ouro; luz 0.8*t | seg 0.8;-0.6;-0.7;0.8;-0.6-1.75*t;-0.7 # cinza; tracejado | seg 0.8;0.6;-0.7;0.8;0.6;-0.7-1.45*t # cinza; tracejado | seg -0.8;0.6;0.8;-0.8-1.55*t;0.6;0.8 # cinza; tracejado | fala De cima só se vê o contorno retangular. De frente aparece o degrau. De lado, a altura total.
? Um cilindro em pé tem quais vistas de cima e de frente?
- De cima, a base. De frente, o contorno. :: \text{círculo e retângulo}
* Círculo em cima e retângulo de frente

## Axonometria e isométrica
Na perspectiva isométrica os três eixos fazem 120° entre si e têm a mesma escala. Paralelas continuam paralelas, e dá para medir direto no desenho.
$ x'=(x-y)\cos30°,\quad y'=(x+y)\operatorname{sen}30°+z
% x -4;4 | y -1.8;2.6 | eq | eixos nao | mover a;1.6;0.5;2.2;0.1;Largura | mover b;1.2;0.5;2.2;0.1;Profundidade | mover h;1;0.3;2;0.1;Altura | var c;0.866 | poli 0;-1.2;a*c;-1.2+a/2;a*c;-1.2+a/2+h;0;-1.2+h # azul; cheio | poli 0;-1.2;-b*c;-1.2+b/2;-b*c;-1.2+b/2+h;0;-1.2+h # laranja; cheio | poli 0;-1.2+h;a*c;-1.2+a/2+h;(a-b)*c;-1.2+(a+b)/2+h;-b*c;-1.2+b/2+h # ouro; cheio | arco 0;-1.2;0.4;pi/6;5*pi/6 # branco; nome 120° | fala Bloco de {a|1} por {b|1} por {h|1}. As medidas saem com a mesma régua nos três eixos.
? Na isométrica, onde aparece o ponto $(2;\,0;\,1)$?
- Aplique as fórmulas. :: x'=2\cdot0,866,\quad y'=2\cdot0,5+1
* $(1,73;\ 2)$
! 2*cosd(30) = 1.732

## Perspectiva cônica
É como o olho e a câmera veem: raios que se encontram num ponto. O que está duas vezes mais longe aparece com metade do tamanho, e paralelas se encontram num **ponto de fuga**.
$ x'=f\,\frac{x}{z},\qquad y'=f\,\frac{y}{z}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;1;1.6 | horiz 0.4 # cinza; tracejado; nome horizonte | cada k;-3;3 > seg k*1.7;-2.4;0;0.4 # escuro | cada k;1;14 > seg -4.8/(k-t+0.35)*1.2;0.4-2.6/(k-t+0.35);4.8/(k-t+0.35)*1.2;0.4-2.6/(k-t+0.35) # escuro | cada k;1;9 > seg -3/(k-t+0.35);0.4-2.6/(k-t+0.35);-3/(k-t+0.35);0.4+1.5/(k-t+0.35) # azul; grosso | cada k;1;9 > seg 3/(k-t+0.35);0.4-2.6/(k-t+0.35);3/(k-t+0.35);0.4+1.5/(k-t+0.35) # laranja; grosso | ponto 0;0.4 # ouro; nome ponto de fuga | fala Os postes têm todos a mesma altura. O tamanho na tela cai com o inverso da distância.
? Um poste de 6 m a 30 m aparece com que altura numa câmera de distância focal 50 mm?
- Semelhança. :: h'=50\cdot\frac{6}{30}
* 10 mm
! 50*6/30 = 10
`;
