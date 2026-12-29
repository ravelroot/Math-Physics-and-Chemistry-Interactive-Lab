export default String.raw`
# Funções | intermediario
> Uma função é uma máquina: entra um número, sai outro, sempre o mesmo para a mesma entrada.

## Domínio, imagem e gráfico
O **domínio** é o conjunto de valores que podem entrar. A **imagem** é o que sai. O gráfico junta os dois: cada ponto $(x;\,f(x))$ mostra uma entrada e a sua saída.
Uma reta vertical corta o gráfico **no máximo uma vez**. Se cortasse duas, a mesma entrada teria duas saídas.
~ O preço de uma corrida em função da distância: para cada distância há um só preço.
$ f: A\to B,\quad y=f(x)
@ A | domínio, os valores de entrada
@ B | contradomínio, onde as saídas moram
% x -4;4 | y -3;5 | mover a;-2;-3;3;0.1;Entrada x | curva x^3/4-x+1 # azul | seg a;0;a;a^3/4-a+1 # ouro; tracejado | seg a;a^3/4-a+1;0;a^3/4-a+1 # ouro; tracejado | ponto a;a^3/4-a+1 # ouro; nome ({a|1}; {a^3/4-a+1|2}) | fala Entra {a|1}, sai {a^3/4-a+1|2}. Cada entrada tem uma única saída.
? Qual é o domínio real de $f(x)=\sqrt{x-3}$?
- A raiz quadrada só aceita número maior ou igual a zero. :: x-3\ge 0
- Isole $x$. :: x\ge 3
* $D=\{x\in\mathbb{R}\mid x\ge 3\}$

## Crescimento, zeros e sinal
A função cresce onde o gráfico sobe e decresce onde desce. Os **zeros** são os pontos em que ela corta o eixo horizontal, e só ali o sinal pode mudar numa curva contínua.
$ f(x)=0\ \Rightarrow\ x\ \text{é zero ou raiz}
% x -4;4 | y -5;5 | mover a;-3;-3.4;3.4;0.05;Posição x | curva x^3/3-2*x # azul | area x^3/3-2*x;-2.449;0 # verde | area x^3/3-2*x;0;2.449 # rosa | tangente x^3/3-2*x;a # ouro | ponto -2.449;0 # branco | ponto 0;0 # branco | ponto 2.449;0 # branco | fala Em x = {a|2} a função está {abs(a^2-2)<0.12 ? "parada, num topo ou num fundo" : a^2>2 ? "crescendo" : "decrescendo"} e vale {a^3/3-2*a|2}.
? Ache os zeros de $f(x)=x^2-5x$.
- Coloque em evidência. :: x(x-5)=0
- Um dos fatores é zero. :: x=0\ \text{ou}\ x=5
* 0 e 5
! 5^2-5*5 = 0

## Composição de funções
Compor é ligar duas máquinas em sequência: a saída da primeira entra na segunda. A ordem importa.
$ (f\circ g)(x)=f(g(x))
% x -4;4 | y -4;9.8 | mover a;1.5;-2;2;0.1;Entrada x | curva x^2 # azul; nome g(x) = x² | curva 2*x+1 # laranja; nome f(x) = 2x + 1 | curva 2*x^2+1 # ouro; nome f(g(x)) = 2x² + 1 | curva (2*x+1)^2 # cinza; tracejado; nome g(f(x)) = (2x + 1)² | ponto a;2*a^2+1 # ouro | ponto a;(2*a+1)^2 # cinza; se (2*a+1)^2<9.5 | fala Com x = {a|1}: f(g(x)) = {2*a^2+1|2}, mas g(f(x)) = {(2*a+1)^2|2}. {abs(2*a^2+4*a)<0.006 ? "Aqui os dois coincidem, mas só em x = 0 e x = −2." : "Trocar a ordem muda o resultado."}
? Se $f(x)=2x+1$ e $g(x)=x^2$, calcule $f(g(3))$.
- Comece por dentro. :: g(3)=9
- Use o resultado na outra. :: f(9)=2\cdot 9+1=19
* 19
! 2*3^2+1 = 19

## Função inversa
A inversa desfaz o que a função fez. Ela só existe se cada saída veio de uma única entrada.
Trocar entrada por saída espelha o gráfico na reta $y=x$.
$ f(f^{-1}(x))=x
% x -2;8 | y -2;6 | eq | mover a;1.2;-1.5;2;0.05;Entrada | curva x # cinza; tracejado; nome y = x | curva 2^x # azul; nome 2 elevado a x | curva log2(x);0.01;8 # laranja; nome log de x na base 2 | ponto a;2^a # azul; nome ({a|2}; {2^a|2}) | ponto 2^a;a # laranja | seg a;2^a;2^a;a # ouro; tracejado | fala A função leva {a|2} para {2^a|2}. A inversa traz {2^a|2} de volta para {a|2}.
? Ache a inversa de $f(x)=3x-6$.
- Troque $x$ por $y$. :: x=3y-6
- Isole $y$. :: y=\frac{x+6}{3}
* $f^{-1}(x)=\frac{x+6}{3}$
! 3*((9+6)/3)-6 = 9

## Transformações do gráfico
Somar fora sobe o gráfico. Somar dentro empurra para o lado contrário. Multiplicar fora estica na vertical, e o sinal de menos espelha.
$ y=a\cdot f(x-h)+k
% x -6;6 | y -4;6 | mover h;2;-4;4;0.1;Deslocamento h | mover k;1;-3;3;0.1;Altura k | mover a;1;-2;2;0.1;Fator a | curva 3*exp(-x^2) # cinza; tracejado; nome original | curva a*3*exp(-(x-h)^2)+k # azul; nome transformada | seta 0;0;h;0 # ouro | seta h;0;h;k # laranja | fala O gráfico andou {h|1} na horizontal, {k|1} na vertical e foi multiplicado por {a|1}.
? O que acontece com $y=x^2$ ao virar $y=(x+3)^2-4$?
- $x+3$ é $x-(-3)$: anda 3 para a esquerda. :: h=-3
- O −4 de fora desce 4. :: k=-4
* O vértice vai para $(-3;\,-4)$.
! (-3+3)^2-4 = -4

## Funções definidas por partes e módulo
Algumas funções mudam de regra conforme a entrada. O **módulo** é a mais famosa: distância até o zero, sempre positiva.
$ |x|=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases}
% x -7;7 | y -1;7 | mover c;2;-4;4;0.5;Centro c | mover r;3;0.5;6;0.5;Limite r | curva abs(x-c) # azul; nome distância de x até c | horiz r # laranja; tracejado | seg c-r;0;c+r;0 # ouro; grosso | ponto c-r;r # ouro; nome {c-r|1} | ponto c+r;r # ouro; nome {c+r|1} | fala Os números a menos de {r|1} de distância de {c|1} vão de {c-r|1} até {c+r|1}.
? Resolva $|x-4|\le 3$.
- A distância até 4 é no máximo 3. :: -3\le x-4\le 3
- Some 4. :: 1\le x\le 7
* $1\le x\le7$
! abs(7-4) = 3
`;
