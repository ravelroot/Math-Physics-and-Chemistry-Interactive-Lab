export default String.raw`
# Quadriláteros e polígonos | basico
> De quatro lados em diante, tudo se resolve cortando em triângulos.

## Quadriláteros notáveis
Todo quadrado é retângulo e losango. Todo retângulo é paralelogramo. As famílias se encaixam conforme a figura ganha regras: lados paralelos, ângulos retos, lados iguais.
$ \text{quadrado}=\text{retângulo}\cap\text{losango}
% x -4;5 | y -0.7;2.8 | eq | eixos nao | mover t;60;30;90;1;Ângulo do canto;° | mover b;3;1.5;3.5;0.1;Base | var l;2.2 | poli -1.5;0;-1.5+b;0;-1.5+b+l*cosd(t);l*sind(t);-1.5+l*cosd(t);l*sind(t) # azul; cheio | seg -1.5;0;-1.5+b+l*cosd(t);l*sind(t) # laranja; tracejado | seg -1.5+b;0;-1.5+l*cosd(t);l*sind(t) # ouro; tracejado | arco -1.5;0;0.4;0;t*pi/180 # ouro | fala {t>89 && abs(b-l)<0.06 ? "Quadrado: ângulos retos e lados iguais." : t>89 ? "Retângulo: ângulos retos, diagonais iguais." : abs(b-l)<0.06 ? "Losango: lados iguais, diagonais perpendiculares." : "Paralelogramo: lados opostos paralelos, diagonais que se cortam no meio."}
? As diagonais de um losango medem 10 e 24. Quanto mede o lado?
- Elas se cortam no meio, em ângulo reto. :: l=\sqrt{5^2+12^2}
* 13
! sqrt(5^2+12^2) = 13

## Soma dos ângulos de um polígono
De um vértice, trace as diagonais: o polígono de $n$ lados vira $n-2$ triângulos.
$ S_i=(n-2)\cdot180°
$ a_i=\frac{(n-2)\cdot180°}{n}\ \text{(regular)}
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover n;6;3;12;1;Lados | regular 0;0;1.3;n;pi/2 # azul; cheio | cada k;2;n-2 > seg 0;1.3;1.3*cos(pi/2+k*tau/n);1.3*sin(pi/2+k*tau/n) # ouro | cada k;0;n-1 > ponto 1.3*cos(pi/2+k*tau/n);1.3*sin(pi/2+k*tau/n) # laranja | fala {n|0} lados formam {n-2|0} triângulos. A soma dos ângulos é {(n-2)*180|0}°, e cada um mede {(n-2)*180/n|2}° no regular.
? Quanto mede cada ângulo interno de um decágono regular?
- Soma. :: 8\cdot180=1440
- Divida por 10. :: 144°
* 144°
! 8*180/10 = 144

## Diagonais
Cada vértice se liga a todos os outros, menos a ele mesmo e aos dois vizinhos. Como cada diagonal tem duas pontas, divida por 2.
$ d=\frac{n(n-3)}{2}
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover n;7;4;14;1;Lados | regular 0;0;1.3;n;pi/2 # azul; grosso | cada i;0;n-1 > cada j;0;n-1 > seg 1.3*cos(pi/2+i*tau/n);1.3*sin(pi/2+i*tau/n);1.3*cos(pi/2+j*tau/n);1.3*sin(pi/2+j*tau/n) # ouro; fino; se j>i+1 && !(i==0 && j==n-1) | fala {n|0} lados: {n|0} × {n-3|0} ÷ 2 = {n*(n-3)/2|0} diagonais.
? Um polígono tem 35 diagonais. Quantos lados?
- Monte a equação. :: n^2-3n-70=0
- Resolva. :: n=10
* 10 lados
! 10*7/2 = 35

## Mosaicos
Para cobrir o chão sem frestas, os ângulos em volta de cada ponto precisam somar 360°. Entre os regulares iguais, só servem triângulo, quadrado e hexágono.
~ As abelhas usam hexágonos: é a forma que fecha o plano gastando menos cera por área.
$ k\cdot\frac{(n-2)\,180°}{n}=360°
%= mosaico
? Por que octógonos regulares sozinhos não cobrem o plano?
- O ângulo interno é 135°. :: 360:135\approx2,67
* Porque 360 não é múltiplo de 135
`;
