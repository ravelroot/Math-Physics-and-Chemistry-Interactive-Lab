export default String.raw`
# Polinômios | intermediario
> Somas de potências de x. Com elas se aproxima quase qualquer curva.

## Grau, raízes e gráfico
O grau é o maior expoente. Um polinômio de grau $n$ tem no máximo $n$ raízes reais e no máximo $n-1$ curvas.
Raiz repetida um número par de vezes só encosta no eixo. Número ímpar, atravessa.
$ p(x)=a_nx^n+\cdots+a_1x+a_0
% x -4;4 | y -8;8 | mover a;-2;-3.5;3.5;0.1;Raiz a | mover b;1;-3.5;3.5;0.1;Raiz b | mover c;3;-3.5;3.5;0.1;Raiz c | curva (x-a)*(x-b)*(x-c)*0.6 # azul | ponto a;0 # ouro | ponto b;0 # laranja | ponto c;0 # rosa | fala Raízes em {a|1}, {b|1} e {c|1}. {abs(a-b)<0.15 || abs(b-c)<0.15 || abs(a-c)<0.15 ? "Duas se juntaram: ali a curva encosta e volta." : "A curva atravessa o eixo três vezes."}
? Que grau tem $p(x)=(x^2+1)(x-3)^2$ e quantas raízes reais distintas?
- Some os graus. :: 2+2=4
- $x^2+1$ nunca zera nos reais. :: x=3
* Grau 4 e uma raiz real, dupla
! (3^2+1)*(3-3)^2 = 0

## Divisão e teorema do resto
O resto da divisão por $x-a$ é simplesmente $p(a)$. Se o resto for zero, $a$ é raiz e $x-a$ é fator.
O dispositivo de Briot-Ruffini faz a divisão só com os coeficientes.
$ p(x)=(x-a)\,q(x)+p(a)
% x -3;5 | y -12;12 | mover a;1;-1.6;4;0.05;Valor a | curva x^3-4*x^2+x+6 # azul; nome x³ − 4x² + x + 6 | ponto a;a^3-4*a^2+a+6 # ouro; nome resto {a^3-4*a^2+a+6|2} | seg a;0;a;a^3-4*a^2+a+6 # ouro; tracejado | fala Dividindo por x − ({a|2}), o resto é p({a|2}) = {a^3-4*a^2+a+6|2}. {abs(a^3-4*a^2+a+6)<0.05 ? "Deu zero: é raiz." : ""}
? Qual o resto de $x^3-4x^2+x+6$ dividido por $x-2$?
- Calcule $p(2)$. :: 8-16+2+6=0
* Zero, então 2 é raiz
! 2^3-4*2^2+2+6 = 0

## Raízes racionais e relações de Girard
Se os coeficientes são inteiros, uma raiz racional $\frac pq$ tem $p$ divisor do último termo e $q$ divisor do primeiro. São poucos candidatos para testar.
As relações de Girard ligam raízes e coeficientes em qualquer grau.
$ x_1+x_2+x_3=-\frac ba,\quad x_1x_2x_3=-\frac da
% x -4;5 | y -14;14 | mover k;0;0;7;1;Candidato testado | var c;k==0 ? 1 : k==1 ? -1 : k==2 ? 2 : k==3 ? -2 : k==4 ? 3 : k==5 ? -3 : k==6 ? 4 : -4 | curva (x-3)*(x+1)*(x-2) # azul; nome x³ − 4x² + x + 6 | ponto c;clamp((c-3)*(c+1)*(c-2),-13,13) # ouro; nome p({c|0}) = {(c-3)*(c+1)*(c-2)|0} | fala Candidato {c|0}: p({c|0}) = {(c-3)*(c+1)*(c-2)|0}. {(c-3)*(c+1)*(c-2)==0 ? "É raiz." : "Não é raiz."}
? Ache as raízes de $x^3-6x^2+11x-6$.
- Teste os divisores de 6. :: p(1)=1-6+11-6=0
- Divida por $x-1$. :: x^2-5x+6=0
- Resolva. :: x=2,\ x=3
* 1, 2 e 3
! 3^3-6*3^2+11*3-6 = 0

## Teorema fundamental da álgebra
Todo polinômio de grau $n$ tem exatamente $n$ raízes complexas, contando as repetidas. As que não são reais aparecem em pares conjugados quando os coeficientes são reais.
$ p(x)=a_n(x-z_1)(x-z_2)\cdots(x-z_n)
% x -4;4 | y -2.4;2.4 | eq | eixos Real;Imaginário | mover c;2;-3;5;0.05;Termo c em x² − 2x + c | var D;1-c | ponto 1-sqrt(max(0,D));sqrt(max(0,-D)) # ouro; grosso | ponto 1+sqrt(max(0,D));-sqrt(max(0,-D)) # laranja; grosso | vert 1 # cinza; tracejado | fala c = {c|2}. {D>0.01 ? "As duas raízes estão no eixo real." : D<-0.01 ? "As raízes saíram do eixo real e viraram um par conjugado, uma em cima e outra embaixo." : "As duas raízes se encontram em 1."}
? Quais as raízes de $x^2-4x+13=0$?
- Discriminante. :: 16-52=-36
- Raiz de negativo usa $i$. :: x=\frac{4\pm6i}{2}
* $2\pm3i$
! 2^2+3^2 = 13
`;
