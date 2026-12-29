export default String.raw`
# Exponencial e logaritmo | intermediario
> Exponencial é crescer sempre na mesma proporção. Logaritmo é perguntar quanto tempo isso levou.

## Função exponencial
A cada passo, o valor é **multiplicado** pela mesma base. Com base maior que 1, dispara. Com base entre 0 e 1, encolhe sem nunca chegar a zero.
$ f(x)=C\cdot a^{x},\quad a>0,\ a\ne1
% x -4;5 | y -1;12 | mover a;2;0.2;4;0.05;Base a | curva a^x # azul; nome {a|2} elevado a x | ponto 0;1 # ouro; nome sempre passa em 1 | ponto 1;a # laranja; nome a | horiz 0 # cinza | fala {a>1.02 ? "Cresce: cada passo multiplica por" : a<0.98 ? "Decai: cada passo multiplica por" : "Fica parada: multiplica por"} {a|2}.
? Uma cultura de 500 bactérias dobra a cada 3 horas. Quantas haverá em 12 horas?
- Conte as dobras. :: 12:3=4
- Multiplique por $2^4$. :: 500\cdot16=8000
* 8.000 bactérias
! 500*2^4 = 8000

## O número e
Capitalizar 100% ao ano de uma vez dobra o dinheiro. Dividindo em parcelas cada vez menores, o resultado cresce, mas para num teto: 2,71828...
É a base natural porque a curva $e^x$ tem, em cada ponto, inclinação igual à própria altura.
$ e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2,71828
% x 0;60 | y 1.8;2.9 | eixos Divisões no ano;Resultado | mover n;4;1;60;1;Divisões no ano | pontos (1+1/n)^n;1;60 # azul; fino | horiz e # ouro; tracejado; nome e | ponto n;(1+1/n)^n # laranja; nome {(1+1/n)^n|4} | fala Com {n|0} capitalizações, 1 real vira {(1+1/n)^n|4}. O teto é e = 2,7183.
? Quanto vale $\left(1+\frac{1}{100}\right)^{100}$, com três casas?
- Calcule a potência. :: 1,01^{100}\approx2,705
* 2,705, já bem perto de $e$
! 1.01^100 = 2.705

## Logaritmo
$\log_a b$ é o expoente que se põe em $a$ para dar $b$. Como $2^5=32$, então $\log_2 32=5$.
$ \log_a b=x\iff a^x=b
@ a | base, positiva e diferente de 1
@ b | logaritmando, sempre positivo
% x -1;17 | y -3;5 | mover b;8;0.3;16;0.1;Número b | curva log2(x);0.01;17 # azul; nome log na base 2 | curva ln(x);0.01;17 # laranja; nome log natural (base e) | curva log(x);0.001;17 # rosa; nome log na base 10 | ponto b;log2(b) # ouro; nome {log2(b)|3} | seg b;0;b;log2(b) # ouro; tracejado | fala 2 elevado a {log2(b)|3} dá {b|1}.
= Logaritmo em qualquer base | in b;1000;0.000001;1000000000;Número | in a;10;0.01;1000;Base | out Logaritmo ; a==1 ? "a base não pode ser 1" : ln(b)/ln(a) ; ; 5 | out Log natural ; ln(b) ; ; 5
? Calcule $\log_3 81$.
- Escreva 81 como potência de 3. :: 81=3^4
* 4
! ln(81)/ln(3) = 4

## Propriedades dos logaritmos
O logaritmo transforma multiplicação em soma, divisão em subtração e potência em multiplicação. Antes das calculadoras, isso poupava dias de conta.
$ \log(xy)=\log x+\log y
$ \log\frac xy=\log x-\log y
$ \log x^n=n\log x
$ \log_a b=\frac{\log_c b}{\log_c a}
% x -0.05;2.1 | y -1;1.4 | razao 3.4 | eixos nao | mover x;3;1;10;0.1;Número x | mover w;5;1;10;0.1;Número y | seg 0;0;2;0 # claro | cada k;1;10 > seg log(k);-0.08;log(k);0.08 # claro | cada k;1;10 > texto log(k);-0.32;{k|0} # claro | cada k;2;10 > seg 1+log(k);-0.08;1+log(k);0.08 # claro | texto 1.301;-0.32;20 # claro | texto 1.699;-0.32;50 # claro | texto 2;-0.32;100 # claro | seta 0;0.35;log(x);0.35 # azul; grosso; nome log {x|1} | seta log(x);0.35;log(x)+log(w);0.35 # laranja; grosso; nome log {w|1} | ponto log(x*w);0 # ouro; nome {x*w|1} | fala Numa régua logarítmica, somar comprimentos multiplica os números: {x|1} × {w|1} = {x*w|1}.
? Se $\log2\approx0,301$ e $\log3\approx0,477$, quanto é $\log12$?
- Fatore. :: 12=2^2\cdot3
- Aplique as propriedades. :: 2\cdot0,301+0,477=1,079
* 1,079
! log(12) = 1.079

## Equações exponenciais e escalas
Quando a incógnita está no expoente, tire o logaritmo dos dois lados. É assim que se acha o tempo de um investimento ou de um decaimento.
Decibéis, pH e magnitude de terremotos usam escala logarítmica para caber em números pequenos.
$ a^t=b\ \Rightarrow\ t=\frac{\ln b}{\ln a}
% x 0;40 | y 0;5 | eixos Tempo;Quantas vezes o inicial | mover i;6;1;20;0.5;Crescimento por período;% | mover M;2;1.2;4.8;0.1;Meta: vezes o inicial | curva (1+i/100)^x # azul | horiz M # laranja; tracejado | ponto ln(M)/ln(1+i/100);M # ouro; se ln(M)/ln(1+i/100)<40; nome {ln(M)/ln(1+i/100)|1} períodos | fala A {i|1}% por período, leva {ln(M)/ln(1+i/100)|1} períodos para chegar a {M|1} vezes o começo.
? Em quantos anos um capital dobra a 8% ao ano?
- Monte a equação. :: 1,08^t=2
- Aplique o log. :: t=\frac{\ln2}{\ln1,08}\approx9,0
* 9 anos
! ln(2)/ln(1.08) = 9.006
`;
