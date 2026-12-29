export default String.raw`
# Triângulos | basico
> A única figura que não deforma. Por isso está em pontes, telhados e guindastes.

## Soma dos ângulos
Corte os três cantos de um triângulo de papel e junte: eles formam uma linha reta. A prova usa uma paralela à base.
$ \hat A+\hat B+\hat C=180°
% x -3.4;3.4 | y -0.6;2.9 | eq | eixos nao | puxe a;0.5;h;2 | tempo a;-1.5;1.5;6;volta | var h2;max(0.3,h) | poli -2;0;2;0;a;h2 # azul; cheio | fatia -2;0;0.45;0;atan2(h2,a+2) # ouro; nome {atan2(h2,a+2)*180/pi|0}° | fatia 2;0;0.45;atan2(h2,a-2);pi # laranja; nome {180-atan2(h2,a-2)*180/pi|0}° | fatia a;h2;0.4;atan2(-h2,-2-a);atan2(-h2,2-a) # rosa; nome {(atan2(-h2,2-a)-atan2(-h2,-2-a))*180/pi|0}° | fatia a;h2;0.75;atan2(-h2,2-a);0 # laranja; luz 0.55 | fatia a;h2;0.75;-pi;atan2(-h2,-2-a) # ouro; luz 0.55 | seg -3.2;h2;3.2;h2 # cinza; tracejado | fala Arraste o vértice de cima. Os ângulos mudam, mas a soma continua 180°: cada um da base tem um igual ao lado da reta tracejada.
? Os ângulos de um triângulo são proporcionais a 2, 3 e 4. Quanto mede o maior?
- Some as partes. :: 9x=180\Rightarrow x=20
- Multiplique por 4. :: 80°
* 80°
! 180/9*4 = 80

## Classificação e desigualdade triangular
Pelos lados: equilátero, isósceles, escaleno. Pelos ângulos: acutângulo, retângulo, obtusângulo.
Nem toda medida fecha um triângulo: cada lado precisa ser **menor que a soma** dos outros dois.
$ |b-c|<a<b+c
% x -1;9 | y -1;4.2 | eq | eixos nao | mover b;3.4;1;5;0.1;Segundo lado | mover c;3;1;5;0.1;Terceiro lado | var cx;(b^2-c^2+36)/12 | var q;b^2-cx^2 | seg 1;0;7;0 # branco; grosso; nome 6 | arco 1;0;b;0;pi/2.2 # azul; tracejado | arco 7;0;c;pi-pi/2.2;pi # laranja; tracejado | seg 1;0;1+cx;sqrt(max(0,q)) # azul; grosso; se q>0; nome {b|1} | seg 7;0;1+cx;sqrt(max(0,q)) # laranja; grosso; se q>0; nome {c|1} | fala {q>0.01 ? "Fecha:" : "Não fecha:"} {b|1} + {c|1} = {b+c|1}, e o lado de baixo mede 6.
? Dá para montar um triângulo com lados 3, 5 e 9?
- Some os dois menores. :: 3+5=8<9
* Não

## Congruência
Dois triângulos são iguais em tudo se combinam em: três lados (LLL), dois lados e o ângulo entre eles (LAL), ou dois ângulos e o lado entre eles (ALA). Três ângulos iguais não bastam: só garantem a mesma forma.
$ \triangle ABC\cong\triangle DEF
% x -4.4;4.4 | y -0.7;2.6 | eq | eixos nao | tempo t;0;1;4 | var k;t*t*(3-2*t) | poli -3.6;0;-1;0;-2.8;1.8 # azul; cheio | poli 1+2.6*k*0+(1-k)*0.6-0*k;(1-k)*0.3;3.6-(1-k)*0.4;(1-k)*1.1;1.8*k+(1-k)*1.05;1.8*k+(1-k)*2.05 # laranja; cheio | poli 1-4.6*k;0;3.6-4.6*k;0;1.8-4.6*k;1.8 # ouro; se k>0.98 | fala O segundo triângulo gira e desliza até cobrir o primeiro. Se coincidem por inteiro, são congruentes.
? Dois triângulos têm lados 5 e 7 formando 40°. São congruentes?
- Lado, ângulo entre eles, lado. :: \text{LAL}
* Sim

## Pontos notáveis
**Baricentro**: encontro das medianas, o ponto de equilíbrio. **Incentro**: das bissetrizes, centro do círculo de dentro. **Circuncentro**: das mediatrizes, centro do círculo de fora. **Ortocentro**: das alturas.
O baricentro, o circuncentro e o ortocentro ficam sempre na mesma reta, a **reta de Euler**.
$ G=\frac{A+B+C}{3},\qquad \overline{HG}=2\,\overline{GO}
% x -4;4 | y -1.6;3.2 | eq | eixos nao | puxe a;0.8;h;2.4 | var h2;max(0.5,h) | poli -2;0;2;0;a;h2 # azul; cheio | var oy;(a^2+h2^2-4)/(2*h2) | var hy;(4-a^2)/h2 | seg 0;0;a;h2 # escuro | circ 0;oy;hypot(2,oy) # cinza; fino | seg 0;oy;a;hy # ouro; grosso | ponto a/3;h2/3 # laranja; nome G | ponto 0;oy # rosa; nome O | ponto a;hy # verde; nome H | tempo k;0;1;4 | ponto k*a;oy+k*(hy-oy) # ouro; fino | fala Arraste o vértice. G, O e H mudam de lugar, mas nunca saem da reta amarela.
? Ache o baricentro do triângulo $(0;0)$, $(6;0)$, $(3;9)$.
- Faça a média das coordenadas. :: \left(\frac{9}{3};\,\frac93\right)
* $(3;\,3)$
! (0+6+3)/3 = 3
`;
