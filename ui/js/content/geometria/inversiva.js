export default String.raw`
# Geometria inversiva e complexa | avancado
> Virar o plano do avesso.

## Inversão no círculo
Cada ponto vai para o lado de fora na mesma direção, com distâncias que se multiplicam em $R^2$. Retas viram círculos.
$ OP\cdot OP'=R^2
% x -4;4 | y -2.6;2.6 | eq | eixos nao | mover d;1.4;0.4;3;0.05;Distância da reta ao centro | tempo t;-3;3;5 | circ 0;0;1.5 # ouro; grosso | seg d;-2.6;d;2.6 # azul; grosso | circ 1.125/d;0;1.125/d # laranja; grosso | ponto d;t # azul; grosso; nome P | ponto 2.25*d/(d^2+t^2);2.25*t/(d^2+t^2) # laranja; grosso; nome P′ | seg 0;0;d;t # cinza; tracejado | fala A reta azul vira o círculo laranja, que passa pelo centro. OP × OP′ = {hypot(d,t)*2.25/hypot(d,t)|2}.
? Num círculo de raio 6, um ponto a 4 do centro vai para onde?
- Produto 36. :: \frac{36}{4}
* 9
! 36/4 = 9

## Transformações de Möbius
Funções que levam círculos em círculos e guardam os ângulos. São os giros da esfera vistos no plano.
$ f(z)=\frac{az+b}{cz+d},\qquad ad-bc\ne0
% x -3;3 | y -2.2;2.2 | eq | eixos nao | mover c;0.4;-0.9;0.9;0.02;Parâmetro c | cada k;1;6 > param ((k*0.16*cos(u)+c)*(1+c*k*0.16*cos(u))+c*(k*0.16*sin(u))^2)/((1+c*k*0.16*cos(u))^2+(c*k*0.16*sin(u))^2)*2;(k*0.16*sin(u)*(1+c*k*0.16*cos(u))-(k*0.16*cos(u)+c)*c*k*0.16*sin(u))/((1+c*k*0.16*cos(u))^2+(c*k*0.16*sin(u))^2)*2;0;tau # azul | cada k;0;11 > param ((u*cos(k*pi/6)+c)*(1+c*u*cos(k*pi/6))+c*(u*sin(k*pi/6))^2)/((1+c*u*cos(k*pi/6))^2+(c*u*sin(k*pi/6))^2)*2;(u*sin(k*pi/6)*(1+c*u*cos(k*pi/6))-(u*cos(k*pi/6)+c)*c*u*sin(k*pi/6))/((1+c*u*cos(k*pi/6))^2+(c*u*sin(k*pi/6))^2)*2;0;0.96 # laranja | circ 0;0;2 # ouro; grosso | fala Uma teia de círculos e raios depois de f. Tudo continua se cruzando em ângulo reto, e o disco dourado vai nele mesmo.
? Para onde $f(z)=\frac{z-1}{z+1}$ leva $z=i$?
- Multiplique pelo conjugado. :: \frac{(i-1)(1-i)}{2}=\frac{2i}{2}
* $i$
! (1+1)/2 = 1

## Projeção estereográfica
Uma lâmpada no polo norte projeta a esfera no chão. O infinito vira um ponto só, o próprio polo: é a **esfera de Riemann**.
$ (X,Y)=\left(\frac{x}{1-z},\frac{y}{1-z}\right)
%% alcance 8.4 | cam 0.7;0.35 | mover f;40;-60;66;1;Latitude do círculo;° | tempo t;0;6.2832;5 | sup cos(u)*cos(v);sin(u)*cos(v);sin(v);0;tau;-pi/2;pi/2;30;16 # azul; luz 0.35 | chao 3;0 | var k;cosd(f)/(1-sind(f)) | curva cosd(f)*cos(u);cosd(f)*sin(u);sind(f);0;tau # laranja; grosso | curva k*cos(u);k*sin(u);0;0;tau # ouro; grosso | seg 0;0;1;k*cos(t);k*sin(t);0 # claro | bola cosd(f)*cos(t);cosd(f)*sin(t);sind(f);0.07 # laranja | bola k*cos(t);k*sin(t);0;0.07 # ouro | fala O paralelo de {f|0}° vira um círculo de raio {k|2}. Perto do polo, vai ao infinito.
? Onde cai o ponto do equador $(1;0;0)$?
- $z=0$. :: \frac{1}{1-0}
* Nele mesmo, $(1;0)$
! 1/(1-0) = 1
`;
