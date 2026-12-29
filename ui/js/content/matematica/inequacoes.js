export default String.raw`
# Outras equações e inequações | intermediario
> Quando a resposta é um pedaço da reta, e não um número.

## Inequação do 2º grau
Ache as raízes e olhe onde a parábola está acima ou abaixo do eixo.
$ x^2-5x+6<0\iff2<x<3
% x -3;6 | y -5;6 | eixos | mover a;-1;-2.5;1.5;0.1;Primeira raiz | mover b;3;1.6;5.5;0.1;Segunda raiz | curva 0.6*(x-a)*(x-b) # azul; grosso | area 0.6*(x-a)*(x-b);a;b # laranja | seg a;0;b;0 # ouro; grosso | ponto a;0 # ouro; grosso; vazio | ponto b;0 # ouro; grosso; vazio | fala Negativa para {a|1} < x < {b|1}. Fora desse trecho, é positiva.
? Resolva $x^2-9\ge0$.
- Raízes ±3, parábola para cima. :: x\le-3\ \text{ou}\ x\ge3
* $x\le-3$ ou $x\ge3$
! 3^2 = 9

## Produto e quociente
Estude o sinal de cada fator e multiplique os sinais. Cuidado com o denominador, que nunca pode ser zero.
$ \frac{x-1}{x+2}\ge0\iff x<-2\ \text{ou}\ x\ge1
% x -6;6 | y -2.6;3.4 | eixos nao | mover a;1;-1.5;4;0.1;Zero de cima | mover b;-2;-5;-1.6;0.1;Zero de baixo | seg -6;2;6;2 # claro | seg -6;0.7;6;0.7 # claro | seg -6;-1.2;6;-1.2 # claro | seg a;2;6;2 # azul; grosso | seg -6;2;a;2 # rosa; grosso | seg b;0.7;6;0.7 # azul; grosso | seg -6;0.7;b;0.7 # rosa; grosso | seg -6;-1.2;b;-1.2 # azul; grosso | seg b;-1.2;a;-1.2 # rosa; grosso | seg a;-1.2;6;-1.2 # azul; grosso | vert a # cinza; tracejado | vert b # cinza; tracejado | texto -5;2.45;de cima # claro | texto -5;1.15;de baixo # claro | texto -5;-0.7;quociente # ouro; grosso | fala Azul é positivo, rosa é negativo. O quociente é positivo quando os dois têm o mesmo sinal: antes de {b|1} e depois de {a|1}.
? Para quais inteiros $\frac{x-3}{x-5}\le0$?
- Sinais contrários entre 3 e 5, sem o 5. :: 3\le x<5
* 3 e 4
! (3-3)/(3-5)+3 = 3

## Módulo
$|x-a|$ é a distância até $a$. A equação tem duas respostas, e a inequação dá um intervalo.
$ |x-a|<r\iff a-r<x<a+r
% x -5;7 | y -0.6;6 | eixos | mover a;1;-2;4;0.1;Centro a | mover r;2;0.3;3.5;0.1;Raio r | curva abs(x-a) # azul; grosso | horiz r # laranja; tracejado | seg a-r;0;a+r;0 # ouro; grosso | ponto a-r;r # ouro; grosso | ponto a+r;r # ouro; grosso | fala |x {-a|+1}| < {r|1} quando x está entre {a-r|1} e {a+r|1}.
? Resolva $|2x-1|=7$.
- Dois casos. :: 2x-1=7\ \text{ou}\ 2x-1=-7
* $x=4$ ou $x=-3$
! abs(2*4-1) = 7
! abs(2*-3-1) = 7

## Equações irracionais e biquadradas
Com raiz, eleve ao quadrado e **confira**, porque podem surgir respostas falsas. Na biquadrada, chame $x^2$ de $y$.
$ \sqrt{x+6}=x\ \Rightarrow\ x^2-x-6=0
% x -7;6 | y -4;6 | eixos | mover k;6;1;12;0.5;Número k | curva sqrt(max(0,x+k));-7;6 # azul; grosso; nome raiz de x + k | curva x # laranja; grosso; nome x | var p;(1+sqrt(1+4*k))/2 | var q;(1-sqrt(1+4*k))/2 | ponto p;p # ouro; grosso; nome vale | ponto q;q # rosa; grosso; nome falsa | fala Elevar ao quadrado dá x = {p|2} e x = {q|2}. Só a primeira está nas duas curvas.
? Resolva $x^4-13x^2+36=0$.
- $y^2-13y+36=0$. :: y=4\ \text{ou}\ y=9
* ±2 e ±3
! 2^4-13*4+37 = 1
`;
