export default String.raw`
# Geometria analítica: ponto e reta | intermediario
> Descartes deu um endereço a cada ponto. Desde então, geometria e álgebra são a mesma coisa.

## Distância e ponto médio
A distância entre dois pontos é Pitágoras com as diferenças de coordenadas. O ponto médio é a média delas.
$ d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
$ M=\left(\frac{x_1+x_2}{2};\ \frac{y_1+y_2}{2}\right)
% x -6;6 | y -3.2;3.2 | eq | mover a;3;-5;5;0.5;x de B | mover b;2;-3;3;0.5;y de B | seg -3;-1;a;-1 # laranja; tracejado | seg a;-1;a;b # rosa; tracejado | seg -3;-1;a;b # azul; grosso | ponto -3;-1 # branco; nome A | ponto a;b # branco; nome B | ponto (a-3)/2;(b-1)/2 # ouro; nome M | fala Catetos {abs(a+3)|1} e {abs(b+1)|1}. Distância {hypot(a+3,b+1)|3}. Ponto médio ({(a-3)/2|2}; {(b-1)/2|2}).
? Qual a distância entre $(1;\,2)$ e $(7;\,10)$?
- Diferenças 6 e 8. :: \sqrt{36+64}
* 10
! hypot(6,8) = 10

## Equações da reta
A mesma reta pode ser escrita de vários jeitos. A **reduzida** mostra a inclinação. A **geral** serve para distâncias e vale até para retas verticais. A **paramétrica** descreve um movimento.
$ y=mx+n
$ ax+by+c=0
$ x=x_0+v_xt,\quad y=y_0+v_yt
% x -6;6 | y -3.2;3.2 | eq | mover g;35;-80;80;1;Ângulo da reta;° | tempo t;-4;4;5 | curva 0.5+tand(g)*(x-1) # azul; nome y = {tand(g)|2}x {0.5-tand(g)|+2} | ponto 1;0.5 # laranja | seta 1;0.5;1+1.6*cosd(g);0.5+1.6*sind(g) # ouro; grosso; nome v | ponto 1+t*cosd(g);0.5+t*sind(g) # rosa; grosso | fala A inclinação é a tangente do ângulo: tan {g|0}° = {tand(g)|3}. O ponto rosa percorre a reta com t = {t|1}.
? Escreva a equação geral da reta por $(0;\,3)$ e $(4;\,1)$.
- Inclinação. :: m=\frac{1-3}{4}=-\frac12
- Reduzida e depois geral. :: y=-\frac x2+3
* $x+2y-6=0$
! 4+2*1-6 = 0

## Paralelas, perpendiculares e ângulo entre retas
Mesma inclinação, paralelas. Produto das inclinações igual a −1, perpendiculares.
$ m_1=m_2\ (\parallel),\qquad m_1m_2=-1\ (\perp)
$ \tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|
% x -6;6 | y -3.2;3.2 | eq | mover a;0.5;-3;3;0.1;Inclinação da primeira | mover b;-2;-3;3;0.1;Inclinação da segunda | curva a*x # azul; nome y = {a|1}x | curva b*x # laranja; nome y = {b|1}x | poli 0;0;0.4*cos(atan(a));0.4*sin(atan(a));0.4*cos(atan(a))+0.4*cos(atan(b));0.4*sin(atan(a))+0.4*sin(atan(b));0.4*cos(atan(b));0.4*sin(atan(b)) # ouro; se abs(a*b+1)<0.06 | fala Produto das inclinações: {a*b|2}. {abs(a*b+1)<0.06 ? "Perpendiculares." : abs(a-b)<0.05 ? "Paralelas." : "Ângulo entre elas, em graus:"} {abs(a*b+1)<0.06 ? 90 : atan(abs((a-b)/(1+a*b)))*180/pi|1}
? Ache a perpendicular a $y=2x+1$ que passa pela origem.
- Inclinação inversa com sinal trocado. :: m=-\frac12
* $y=-\frac x2$
! 2*(-1/2) = -1

## Distância de ponto a reta
É o caminho mais curto, sempre perpendicular. A fórmula sai direto dos coeficientes da equação geral.
$ d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}
% x -6;6 | y -3.2;3.2 | eq | mover a;-2;-5;5;0.1;x do ponto P | mover b;2;-3;3;0.1;y do ponto P | curva 0.75*x-1 # azul; nome 3x − 4y − 4 = 0 | var k;(3*a-4*b-4)/25 | seg a;b;a-3*k;b+4*k # ouro; grosso | ponto a;b # laranja; grosso; nome P | ponto a-3*k;b+4*k # ouro | fala d = |3 × ({a|1}) − 4 × ({b|1}) − 4| ÷ 5 = {abs(3*a-4*b-4)/5|3}.
? Qual a distância de $(2;\,-1)$ à reta $5x+12y+15=0$?
- Substitua. :: \frac{|10-12+15|}{13}
* 1
! abs(10-12+15)/13 = 1
`;
