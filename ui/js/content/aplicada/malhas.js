export default String.raw`
# Malhas e modelagem 3D | intermediario
> Personagens, carros e prédios são feitos de triângulos.

## Vértices, arestas e faces
Um modelo é uma lista de pontos e uma lista de triângulos. Mais triângulos, mais suave e mais pesado. A **normal** de cada face diz para onde ela olha.
$ \vec n=(\vec b-\vec a)\times(\vec c-\vec a)
%% alcance 5.4 | cam 0.6;0.35 | mover n;8;3;40;1;Detalhe | sup 1.5*cos(u)*cos(v);1.5*sin(u)*cos(v);1.5*sin(v);0;tau;-pi/2;pi/2;n;ceil(n/2) # azul; malha | fala {2*n*(ceil(n/2)-1)|0} triângulos. Um personagem de jogo atual tem perto de 100 mil.
? Uma malha fechada tem 500 vértices e 1494 arestas. Quantas faces?
- Euler. :: F=2-500+1494
* 996
! 2-500+1494 = 996

## Subdivisão
Começa com um bloco simples e o computador arredonda: corta cada face e puxa os pontos para a média. Os estúdios de animação modelam assim.
$ F_{n+1}=4F_n
%% alcance 5.6 | cam 0.6;0.4 | mover k;0.4;0;1;0.01;Arredondar | mover n;10;2;24;1;Cortes | var p;0.02 | cada f;0;5 > sup (f==0 ? 1.2 : f==1 ? -1.2 : f<4 ? 1.2*u : 1.2*u)*(1-k+k*1.25/sqrt(1+u^2+v^2));(f==0||f==1 ? 1.2*u : f==2 ? 1.2 : f==3 ? -1.2 : 1.2*v)*(1-k+k*1.25/sqrt(1+u^2+v^2));(f<4 ? 1.2*v : f==4 ? 1.2 : -1.2)*(1-k+k*1.25/sqrt(1+u^2+v^2));-1;1;-1;1;n;n # laranja; malha | fala {6*n*n|0} faces. Com arredondar em 1, o cubo vira uma esfera.
? Um cubo (6 faces) é subdividido 3 vezes. Quantas faces?
- Quatro por vez. :: 6\cdot4^3
* 384
! 6*4^3 = 384

## Superfícies de revolução e varredura
Gire um perfil e nasce um vaso, uma garrafa ou uma roda. Arraste um perfil por um caminho e nasce um cano ou um corrimão.
$ S(u,v)=(r(v)\cos u,\ r(v)\operatorname{sen}u,\ z(v))
%% alcance 6.4 | cam 0.6;0.3 | mover g;270;20;360;5;Quanto girou;° | mover p;0.5;0;0.9;0.05;Curvatura do perfil | sup (0.75+p*sin(1.9*v+0.4)*0.8)*cos(u);(0.75+p*sin(1.9*v+0.4)*0.8)*sin(u);v-1.6;0;g*pi/180;0;3.2;48;30 # azul | curva 0.75+p*sin(1.9*u+0.4)*0.8;0;u-1.6;0;3.2 # ouro; grosso | seg 0;0;-2;0;0;2 # cinza; tracejado | fala A linha dourada é o perfil. Ela gira {g|0}° em volta do eixo.
? Girar um círculo de raio 1 a 3 do eixo forma um toro. Qual o volume?
- Pappus. :: \pi1^2\cdot2\pi3
* 59,2
! pi*2*pi*3 = 59.22

## Operações booleanas em sólidos
Somar, subtrair e cortar sólidos, como conjuntos. Um furo é "bloco menos cilindro". Todo programa de projeto mecânico faz isso.
$ A\cup B,\quad A\cap B,\quad A\setminus B
% x -4;4 | y -2.4;2.4 | eq | eixos nao | escolha o;3;Operação;1=União,2=Interseção,3=Diferença | mover d;1.4;0;3;0.05;Distância | entre (o==1 ? max(sqrt(max(0,1.96-(x+d/2)^2)),(abs(x-d/2)<1.1 ? 1.1 : 0)) : o==2 ? min(sqrt(max(0,1.96-(x+d/2)^2)),(abs(x-d/2)<1.1 ? 1.1 : 0)) : sqrt(max(0,1.96-(x+d/2)^2)));(o==3 ? min(sqrt(max(0,1.96-(x+d/2)^2)),(abs(x-d/2)<1.1 ? 1.1 : 0)) : 0);-4;4 # laranja; luz 0.75 | entre -(o==1 ? max(sqrt(max(0,1.96-(x+d/2)^2)),(abs(x-d/2)<1.1 ? 1.1 : 0)) : o==2 ? min(sqrt(max(0,1.96-(x+d/2)^2)),(abs(x-d/2)<1.1 ? 1.1 : 0)) : sqrt(max(0,1.96-(x+d/2)^2)));-(o==3 ? min(sqrt(max(0,1.96-(x+d/2)^2)),(abs(x-d/2)<1.1 ? 1.1 : 0)) : 0);-4;4 # laranja; luz 0.75 | circ -d/2;0;1.4 # claro | ret d/2;0;2.2;2.2 # claro | fala {o==1 ? "União: tudo o que está em um ou no outro." : o==2 ? "Interseção: só a parte comum." : "Diferença: o disco com o quadrado retirado."}
? Um cubo de 10 cm leva um furo de 4 cm de diâmetro de lado a lado. Qual o volume?
- Tire o cilindro. :: 1000-\pi\cdot4\cdot10
* 874,3 cm³
! 1000-pi*4*10 = 874.3
`;
