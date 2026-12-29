export default String.raw`
# Geometria diferencial e riemanniana | avancado
> Cálculo aplicado a curvas e superfícies. Foi a linguagem que Einstein precisou para a gravidade.

## Curvatura de curvas planas
Em cada ponto, a curva se parece com um círculo. A curvatura é o inverso do raio desse círculo: grande na curva fechada, zero na reta.
~ Trilhos e estradas usam a clotoide, curva em que a curvatura cresce aos poucos.
$ \kappa=\frac{|y''|}{(1+y'^2)^{3/2}},\qquad R=\frac1\kappa
% x -5;5 | y -2;3.4 | eq | mover a;0;-3;3;0.05;Posição | curva 0.5*x^2-1 # azul; grosso | var m;a | var r;(1+a^2)^1.5 | var cx;a-a*(1+a^2) | var cy;0.5*a^2-1+1+a^2 | circ cx;cy;r # ouro | ponto a;0.5*a^2-1 # laranja; grosso | seg a;0.5*a^2-1;cx;cy # laranja; tracejado | fala Raio do círculo osculador: {r|3}. Curvatura: {1/r|3}. {abs(a)<0.1 ? "No vértice a parábola é mais fechada." : ""}
? Qual a curvatura de um círculo de raio 5?
- Inverso do raio. :: \kappa=\frac15
* 0,2
! 1/5 = 0.2

## Curvas no espaço: curvatura e torção
A curvatura mede o quanto a curva dobra. A **torção** mede o quanto ela sai do plano. O triedro de Frenet é um trio de setas que viaja com a curva: tangente, normal e binormal.
$ \vec T'=\kappa\vec N,\quad\vec N'=-\kappa\vec T+\tau\vec B,\quad\vec B'=-\tau\vec N
%% alcance 7 | cam 0.6;0.3 | tempo t;-6;6;9 | var w;1/sqrt(1+0.0625/1.44*1.44) | tubo 1.2*cos(u);1.2*sin(u);0.28*u;-7;7;0.035;180 # azul | var g;hypot(1.2,0.28) | seta 1.2*cos(t);1.2*sin(t);0.28*t;1.2*cos(t)-1.2*sin(t)/g;1.2*sin(t)+1.2*cos(t)/g;0.28*t+0.28/g # laranja; grosso; nome T | seta 1.2*cos(t);1.2*sin(t);0.28*t;0.2*cos(t);0.2*sin(t);0.28*t # ouro; grosso; nome N | seta 1.2*cos(t);1.2*sin(t);0.28*t;1.2*cos(t)+0.28*sin(t)/g;1.2*sin(t)-0.28*cos(t)/g;0.28*t+1.2/g # rosa; grosso; nome B | fala Na hélice, curvatura {1.2/(1.44+0.0784)|3} e torção {0.28/(1.44+0.0784)|3} são constantes.
? Qual a torção de uma curva plana?
- Ela nunca sai do plano. :: \tau=0
* Zero

## Curvatura de Gauss
Em cada ponto há uma direção de maior e outra de menor curvatura. O produto delas é a curvatura de Gauss. Ela não muda ao dobrar a superfície sem esticar: é o **teorema egrégio**.
Por isso não existe mapa plano da Terra sem distorção, e por isso se dobra a fatia de pizza para ela não cair.
$ K=\kappa_1\,\kappa_2
%% alcance 7.4 | cam 0.6;0.4 | mover v0;0;0;360;5;Posição em volta do tubo;° | sup (1.6+0.7*cos(v))*cos(u);(1.6+0.7*cos(v))*sin(u);0.7*sin(v);0;tau;0;tau;48;24 # azul; luz 0.75 | bola (1.6+0.7*cosd(v0))*cos(0.5);(1.6+0.7*cosd(v0))*sin(0.5);0.7*sind(v0);0.12 # ouro | curva (1.6+0.71*cos(u))*cos(0.5);(1.6+0.71*cos(u))*sin(0.5);0.71*sin(u);0;tau # laranja; grosso | curva (1.6+0.71*cosd(v0))*cos(u);(1.6+0.71*cosd(v0))*sin(u);0.71*sind(v0);0;tau # rosa; grosso | fala K = {cosd(v0)/(0.7*(1.6+0.7*cosd(v0)))|3}. {cosd(v0)>0.05 ? "Do lado de fora é positiva, como na esfera." : cosd(v0)<-0.05 ? "Do lado de dentro é negativa, como na sela." : "No topo é zero."}
? Qual a curvatura de Gauss de um cilindro de raio 3?
- Uma direção é reta. :: K=\frac13\cdot0
* Zero, por isso dá para desenrolar

## Métrica, geodésicas e geometria riemanniana
A **métrica** é a régua local: diz quanto vale cada passo em cada direção. A **geodésica** é o caminho mais curto ou mais reto possível. Riemann levou isso a qualquer dimensão, e Einstein usou para explicar a gravidade.
$ ds^2=g_{ij}\,dx^i\,dx^j
$ \ddot x^k+\Gamma^k_{ij}\dot x^i\dot x^j=0
%% alcance 5.4 | cam 0.2;0.4 | mover f;55;0;80;1;Latitude das duas cidades;° | sup 1.5*cos(u)*cos(v);1.5*sin(u)*cos(v);1.5*sin(v);0;tau;-pi/2;pi/2;36;20 # azul; luz 0.7 | var l;60 | var ax;cosd(f)*cosd(-l) | var ay;cosd(f)*sind(-l) | var az;sind(f) | var bx;cosd(f)*cosd(l) | var by;cosd(f)*sind(l) | var w;acos(ax*bx+ay*by+az*az) | curva 1.53*cosd(f)*cos(u);1.53*cosd(f)*sin(u);1.53*sind(f);-l*pi/180;l*pi/180 # laranja; grosso | curva 1.53*(sin((1-u)*w)*ax+sin(u*w)*bx)/sin(w);1.53*(sin((1-u)*w)*ay+sin(u*w)*by)/sin(w);1.53*(sin((1-u)*w)*az+sin(u*w)*az)/sin(w);0;1 # ouro; grosso | bola 1.52*ax;1.52*ay;1.52*az;0.06 # branco | bola 1.52*bx;1.52*by;1.52*az;0.06 # branco | fala Pelo paralelo (laranja): {6371*cosd(f)*120*pi/180|0} km. Pela geodésica (amarela): {6371*w|0} km.
? Na Terra ($R=6371$ km), qual a menor distância entre dois pontos separados por 90° de arco?
- Um quarto de volta. :: \frac{2\pi\cdot6371}{4}
* 10.008 km
! 2*pi*6371/4 = 10007.5
`;
