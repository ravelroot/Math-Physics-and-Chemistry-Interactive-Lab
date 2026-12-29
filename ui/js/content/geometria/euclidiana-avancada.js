export default String.raw`
# Geometria euclidiana avançada | avancado
> Os teoremas bonitos que quase ninguém conta.

## Reta de Euler e círculo dos nove pontos
O encontro das medianas, das alturas e das mediatrizes sempre cai na mesma reta. E um só círculo passa por nove pontos especiais do triângulo.
$ \overline{HG}=2\,\overline{GO}
% x -4;4.4 | y -2.6;3.4 | eq | eixos nao | puxe a;-0.6;b;2.8 | tempo t;0;6.2832;5 | var px;a+0.3*sin(t) | var py;b+0.15*sin(2*t) | poli -3;-1.6;3.2;-1.6;px;py # azul; cheio; luz 0.15 | var ox;0.1 | var oy;(px^2+py^2-0.2*px-(9+2.56+0.6))/(2*(py+1.6)) | var gx;(px+0.2)/3 | var gy;(py-3.2)/3 | var hx;px | var hy;py-3.2-2*oy | seg ox-(hx-ox)*0.35;oy-(hy-oy)*0.35;hx+(hx-ox)*0.35;hy+(hy-oy)*0.35 # ouro; grosso; nome reta de Euler | circ (ox+hx)/2;(oy+hy)/2;0.5*hypot(px-ox,py-oy) # laranja | ponto ox;oy # verde; grosso; nome O | ponto gx;gy # rosa; grosso; nome G | ponto hx;hy # branco; grosso; nome H | ponto 0.1;-1.6 # laranja | ponto (px-3)/2;(py-1.6)/2 # laranja | ponto (px+3.2)/2;(py-1.6)/2 # laranja | ponto px;-1.6 # laranja | ponto (hx+px)/2;(hy+py)/2 # laranja | ponto (hx-3)/2;(hy-1.6)/2 # laranja | ponto (hx+3.2)/2;(hy-1.6)/2 # laranja | fala O das mediatrizes, G das medianas, H das alturas: sempre alinhados. Arraste a ponta do triângulo.
? Se $HO=9$, quanto mede $GO$?
- Um terço. :: \frac93
* 3
! 9/3 = 3

## Teoremas de Ceva e Menelau
Três linhas saindo dos vértices se encontram num ponto só se o produto de três razões der 1.
$ \frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}=1
% x -4;4 | y -2.2;3 | eq | eixos nao | puxe a;0.2;b;0 | tempo t;0;6.2832;4 | var px;clamp(a+0.25*cos(t),-1.6,1.6) | var py;clamp(b+0.25*sin(t),-1.2,1.2) | poli -3;-1.7;3;-1.7;0;2.8 # azul; cheio; luz 0.15 | var w3;(py+1.7)/4.5 | var w1;(8.4-4.5*px-3*py)/27 | var w2;1-w1-w3 | seg -3;-1.7;(w2*3+w3*0)/(w2+w3);(w2*-1.7+w3*2.8)/(w2+w3) # laranja; grosso | seg 3;-1.7;(w1*-3+w3*0)/(w1+w3);(w1*-1.7+w3*2.8)/(w1+w3) # ouro; grosso | seg 0;2.8;(w1*-3+w2*3)/(w1+w2);-1.7 # verde; grosso | ponto px;py # branco; grosso | fala Razões {w2/w1|2} × {w3/w2|2} × {w1/w3|2} = {w2/w1*w3/w2*w1/w3|2}, para qualquer ponto de dentro.
? Numa figura de Ceva, duas razões valem 2 e $\frac34$. Qual a terceira?
- O produto é 1. :: \frac{1}{2\cdot0,75}
* $\frac23$
! 1/(2*0.75) = 0.6667

## Ptolomeu e quadriláteros inscritos
Num quadrilátero dentro do círculo, os ângulos opostos somam 180° e as diagonais obedecem a uma regra. Ptolomeu fez assim a primeira tabela de senos.
$ AC\cdot BD=AB\cdot CD+BC\cdot DA
% x -3;3 | y -2.3;2.3 | eq | eixos nao | mover a;60;20;110;1;Posição de B;° | mover b;230;190;300;1;Posição de D;° | circ 0;0;2 # cinza | poli 2;0;2*cosd(a);2*sind(a);2*cosd(160);2*sind(160);2*cosd(b);2*sind(b) # azul; cheio; luz 0.2 | seg 2;0;2*cosd(160);2*sind(160) # laranja; grosso | seg 2*cosd(a);2*sind(a);2*cosd(b);2*sind(b) # ouro; grosso | fala Diagonais: {4*sind(80)*4*sind((b-a)/2)|3}. Lados opostos: {4*sind(a/2)*4*sind((b-160)/2)+4*sind((160-a)/2)*4*sind((360-b)/2)|3}. Sempre iguais.
? Um retângulo 6 × 8 está num círculo. Confira a diagonal por Ptolomeu.
- $d\cdot d=6\cdot6+8\cdot8$. :: d^2=100
* 10
! sqrt(6*6+8*8) = 10

## Construções impossíveis
Só com régua e compasso não dá para trissecar um ângulo qualquer, dobrar um cubo ou quadrar o círculo. Levou 2 mil anos para provar, com álgebra.
$ \text{construtível}\iff\text{grau}=2^k
% x -3;3 | y -1.8;1.8 | eq | eixos nao | mover n;5;3;17;1;Lados do polígono | circ 0;0;1.6 # cinza | regular 0;0;1.6;n;pi/2 # azul; grosso | texto 0;0;{n==7||n==9||n==11||n==13||n==14 ? "não dá" : "dá"} # branco; grosso | fala {n|0} lados: {n==7||n==9||n==11||n==13||n==14 ? "impossível com régua e compasso." : n==17 ? "Gauss descobriu como, aos 19 anos." : "construção possível."}
? Dá para construir com régua e compasso um ângulo de 20°?
- Seria trissecar 60°. O grau é 3. :: 3\ne2^k
* Não
`;
