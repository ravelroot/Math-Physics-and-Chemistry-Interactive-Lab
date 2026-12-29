export default String.raw`
# Sequências e progressões | intermediario
> Números em fila que seguem uma regra. Descubra a regra e você sabe o milésimo termo sem escrever os outros.

## Progressão aritmética
Cada termo é o anterior mais uma **razão** fixa. O gráfico é uma fila de pontos em linha reta.
$ a_n=a_1+(n-1)r
$ S_n=\frac{(a_1+a_n)\,n}{2}
% x 0;13 | y min(-4,a+11*r-4);max(16,a+11*r+4,a+4) | eixos Posição n;Valor | mover r;3;-2;5;0.5;Razão r | mover a;2;0;10;1;Primeiro termo | mover k;6;1;12;1;Posição | barras a+(n-1)*r;1;12 # escuro | cada j;1;k > ret j;(a+(j-1)*r)/2;0.76;a+(j-1)*r # azul; cheio | ponto k;a+(k-1)*r # ouro; nome {a+(k-1)*r|1} | fala O termo {k|0} vale {a+(k-1)*r|1}. A soma dos {k|0} primeiros é {(2*a+(k-1)*r)*k/2|1}.
? Um teatro tem 20 cadeiras na primeira fila e 2 a mais em cada fila seguinte. Quantas há nas 15 filas?
- Última fila. :: a_{15}=20+14\cdot2=48
- Soma. :: \frac{(20+48)\cdot15}{2}=510
* 510 cadeiras
! (20+48)*15/2 = 510

## Progressão geométrica
Cada termo é o anterior **vezes** uma razão fixa. Razão maior que 1 explode, menor que 1 encolhe.
$ a_n=a_1\cdot q^{\,n-1}
$ S_n=a_1\cdot\frac{q^n-1}{q-1}
% x 0;11 | y 0;max(4,3.5*q^9) | eixos Posição n;Valor | mover q;1.4;0.5;2;0.05;Razão q | mover k;6;1;10;1;Posição | barras 3*q^(n-1);1;10 # azul | ponto k;3*q^(k-1) # ouro; nome {3*q^(k-1)|2} | fala Começando em 3 e multiplicando por {q|2}, o termo {k|0} vale {3*q^(k-1)|2}.
? Qual é o 8º termo da progressão 5, 10, 20, ...?
- A razão é 2. :: a_8=5\cdot2^7
- Calcule. :: 5\cdot128=640
* 640
! 5*2^7 = 640

## Soma infinita
Se a razão fica entre −1 e 1, somar infinitos termos dá um número finito. Meio mais um quarto mais um oitavo enche exatamente um quadrado.
$ S=\frac{a_1}{1-q},\quad |q|<1
% x -1.1;2.1 | y -0.06;1.06 | eq | eixos nao | mover n;4;1;8;1;Quantos termos | ret 0.25;0.5;0.5;1 # azul; cheio; nome 1/2 | ret 0.75;0.25;0.5;0.5 # laranja; cheio; se n>=2; nome 1/4 | ret 0.625;0.75;0.25;0.5 # rosa; cheio; se n>=3; nome 1/8 | ret 0.875;0.625;0.25;0.25 # ouro; cheio; se n>=4 | ret 0.8125;0.875;0.125;0.25 # verde; cheio; se n>=5 | ret 0.9375;0.8125;0.125;0.125 # azul; cheio; se n>=6 | ret 0.90625;0.9375;0.0625;0.125 # laranja; cheio; se n>=7 | ret 0.96875;0.90625;0.0625;0.0625 # rosa; cheio; se n>=8 | ret 0.5;0.5;1;1 # branco | fala Com {n|0} termos, a soma é {1-0.5^n|5}. Falta {0.5^n|5} para fechar o quadrado.
? Quanto vale $9+3+1+\frac13+\cdots$?
- A razão é $\frac13$. :: S=\frac{9}{1-\frac13}
- Calcule. :: \frac{9}{2/3}=13,5
* 13,5
! 9/(1-1/3) = 13.5

## Fibonacci e a razão áurea
Cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13. Dividindo um termo pelo anterior, o resultado se aproxima de 1,618, a razão áurea.
$ F_n=F_{n-1}+F_{n-2}
$ \varphi=\frac{1+\sqrt5}{2}\approx1,618
% x 0;14 | y 0.8;2.2 | eixos Posição;Razão entre vizinhos | mover k;5;2;13;1;Posição | var f;(1+sqrt(5))/2 | pontos ((f^(n+1)-(-1/f)^(n+1))/(f^n-(-1/f)^n));1;13 # azul | horiz f # ouro; tracejado; nome 1,618 | ponto k;(f^(k+1)-(-1/f)^(k+1))/(f^k-(-1/f)^k) # laranja; nome {(f^(k+1)-(-1/f)^(k+1))/(f^k-(-1/f)^k)|4} | fala {round((f^(k+1)-(-1/f)^(k+1))/sqrt(5))|0} dividido por {round((f^k-(-1/f)^k)/sqrt(5))|0} dá {(f^(k+1)-(-1/f)^(k+1))/(f^k-(-1/f)^k)|5}.
? Qual é o 10º número de Fibonacci?
- Some até lá. :: 1,\,1,\,2,\,3,\,5,\,8,\,13,\,21,\,34,\,55
* 55
! round(((1+sqrt(5))/2)^10/sqrt(5)) = 55
`;
