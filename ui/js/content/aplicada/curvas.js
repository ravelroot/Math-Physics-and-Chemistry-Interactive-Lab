export default String.raw`
# Curvas de Bézier e NURBS | avancado
> A curva da letra na tela e a do capô do carro são a mesma conta.

## Bézier
Quatro pontos de controle comandam uma curva suave. Ela nasce de médias de médias. Toda fonte e todo desenho vetorial usam isso.
$ B(t)=(1-t)^3P_0+3(1-t)^2tP_1+3(1-t)t^2P_2+t^3P_3
% x -4;4 | y -2.4;2.4 | eq | eixos nao | puxe a;-2;b;1.9 | puxe c;2.2;d;1.6 | tempo t;0;1;4 | seg -3.4;-1.6;a;b # escuro | seg a;b;c;d # escuro | seg c;d;3.4;-1.6 # escuro | var x1;-3.4+(a+3.4)*t | var y1;-1.6+(b+1.6)*t | var x2;a+(c-a)*t | var y2;b+(d-b)*t | var x3;c+(3.4-c)*t | var y3;d+(-1.6-d)*t | var x4;x1+(x2-x1)*t | var y4;y1+(y2-y1)*t | var x5;x2+(x3-x2)*t | var y5;y2+(y3-y2)*t | seg x1;y1;x2;y2 # azul | seg x2;y2;x3;y3 # azul | seg x4;y4;x5;y5 # verde | param (1-u)^3*-3.4+3*(1-u)^2*u*a+3*(1-u)*u^2*c+u^3*3.4;(1-u)^3*-1.6+3*(1-u)^2*u*b+3*(1-u)*u^2*d-u^3*1.6;0;t+0.001 # ouro; grosso | ponto x4+(x5-x4)*t;y4+(y5-y4)*t # ouro; grosso | ponto a;b # laranja; grosso | ponto c;d # laranja; grosso | fala Arraste os pontos laranja. As linhas azuis e verde são as médias sucessivas em t = {t|2}.
? $P_0=(0;0)$, $P_1=(2;4)$, $P_2=(4;0)$. Onde está $B(\frac12)$ na quadrática?
- Pesos ¼, ½, ¼. :: \left(\frac{0+4+4}{4};\frac{0+8+0}{4}\right)
* $(2;2)$
! 0.25*0+0.5*4+0.25*0 = 2

## B-splines e NURBS
Várias Béziers coladas sem quina. Mexer num ponto só altera um trecho. Com pesos, desenham círculos perfeitos: são as **NURBS** dos programas de projeto.
$ C(u)=\frac{\sum N_i(u)w_iP_i}{\sum N_i(u)w_i}
% x -3;4 | y -2;2.8 | eq | eixos nao | mover w;0.707;0;3;0.01;Peso do ponto do meio | arco 0;0;2;0;pi/2 # cinza; tracejado | seg 2;0;2;2 # escuro | seg 2;2;0;2 # escuro | param ((1-u)^2*2+2*u*(1-u)*w*2)/((1-u)^2+2*u*(1-u)*w+u^2);(2*u*(1-u)*w*2+u^2*2)/((1-u)^2+2*u*(1-u)*w+u^2);0;1 # ouro; grosso | ponto 2;0 # laranja; grosso | ponto 2;2 # laranja; grosso; nome peso {w|2} | ponto 0;2 # laranja; grosso | fala {abs(w-0.7071)<0.012 ? "Peso 0,707: um quarto de círculo exato, impossível com Bézier comum." : w<0.05 ? "Peso zero: linha reta." : "Mais peso puxa a curva para o ponto."}
? Que peso faz um arco de 90° exato?
- Metade do ângulo. :: \cos45°
* 0,707
! cosd(45) = 0.7071

## Superfícies de Bézier
Uma grade de pontos vira uma folha suave. Carroceria, casco de navio e tênis são desenhados assim.
$ S(u,v)=\sum_i\sum_jB_i(u)B_j(v)P_{ij}
%% alcance 7.4 | cam 0.7;0.5 | mover h;1.6;-2;3;0.05;Altura do centro | mover k;-0.6;-2;2;0.05;Altura das pontas | sup -2+4*u;-2+4*v;h*4*u*(1-u)*4*v*(1-v)+k*((2*u-1)*(2*v-1))^2;0;1;0;1;28;28 # azul | cada i;0;2 > cada j;0;2 > ponto -2+2*i;-2+2*j;i==1&&j==1 ? h*1.4 : i!=1&&j!=1 ? k : 0 # laranja | fala Nove pontos comandam a folha inteira. Mexa no do centro e nas quatro pontas.
? Quantos pontos de controle tem um retalho bicúbico?
- 4 por 4. :: 4^2
* 16
! 4^2 = 16
`;
