export default String.raw`
# Métodos numéricos | avancado
> Quando não existe fórmula, o computador chega perto quanto você quiser.

## Bisseção e Newton
A bisseção corta o intervalo ao meio e nunca falha, mas ganha um dígito a cada 3 ou 4 passos. Newton usa a tangente e dobra os dígitos certos a cada passo, mas pode fugir se o chute for ruim.
$ e_{n+1}\approx\frac{e_n}{2}\ \text{(bisseção)},\qquad e_{n+1}\approx C\,e_n^2\ \text{(Newton)}
% x 0;11 | y -14;1 | eixos Passo;Dígitos do erro (log) | mover n;3;1;10;1;Passo | pontos log(1/2^n);1;10 # laranja; nome bisseção | pontos max(-14,-0.3*2^n);1;10 # azul; nome Newton | ponto n;log(1/2^n) # laranja; grosso | ponto n;max(-14,-0.3*2^n) # azul; grosso | fala No passo {n|0}, a bisseção tem erro perto de 10 elevado a {log(1/2^n)|1}. Newton já está em 10 elevado a {max(-14,-0.3*2^n)|1}.
? Quantos passos de bisseção reduzem um intervalo de tamanho 1 para menos de 0,001?
- Cada passo divide por 2. :: 2^n>1000
- Aplique o log. :: n>9,97
* 10 passos
! ceil(log2(1000)) = 10

## Interpolação
Por $n+1$ pontos passa um único polinômio de grau até $n$. Com muitos pontos igualmente espaçados ele balança nas pontas, e por isso se preferem pedaços suaves, os **splines**.
$ P(x)=\sum_{i=0}^{n}y_i\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}
% x -0.5;4.5 | y -3;5 | puxe a;1;h1;3 | puxe b;3;h2;-1 | mover h0;1;-2;4;0.1;Altura do primeiro ponto | var a1;1 | curva h0*(x-1)*(x-3)/3+h1*x*(x-3)/(-2)+h2*x*(x-1)/6 # azul; nome polinômio | ponto 0;h0 # laranja; grosso | ponto 1;h1 # laranja; grosso | ponto 3;h2 # laranja; grosso | fala A parábola passa pelos três pontos: ({0|0}; {h0|1}), (1; {h1|1}) e (3; {h2|1}). Arraste os dois da direita para cima e para baixo.
? Ache o polinômio por $(0,1)$, $(1,3)$ e $(2,7)$.
- Use $ax^2+bx+1$. :: a+b=2,\quad 4a+2b=6
- Resolva. :: a=1,\ b=1
* $x^2+x+1$
! 2^2+2+1 = 7

## Integração numérica
Trapézios usam retas entre os pontos. **Simpson** usa parábolas e, com o mesmo trabalho, erra muito menos.
$ \int_a^bf\approx\frac h2\,[f_0+2f_1+\cdots+2f_{n-1}+f_n]
$ \int_a^bf\approx\frac h3\,[f_0+4f_1+2f_2+\cdots+4f_{n-1}+f_n]
% x -0.2;3.4 | y -0.2;1.3 | mover n;2;1;16;1;Trapézios | cada k;0;n-1 > poli k*pi/n;0;k*pi/n;sin(k*pi/n);(k+1)*pi/n;sin((k+1)*pi/n);(k+1)*pi/n;0 # ouro; cheio | curva sin(x);0;pi # azul | fala Com {n|0} trapézios a área dá {sum(k,0,n-1,(sin(k*pi/n)+sin((k+1)*pi/n))/2*pi/n)|5}. O exato é 2.
? Aplique Simpson a $\int_0^2x^3dx$ com $n=2$.
- Alturas em 0, 1 e 2. :: 0,\ 1,\ 8
- Fórmula com $h=1$. :: \frac13(0+4+8)=4
* 4, que é o valor exato
! (0+4*1+8)/3 = 4

## Euler e Runge-Kutta
Para resolver uma equação diferencial, ande um passo na direção da inclinação e recalcule. **Euler** usa só a inclinação do começo. **Runge-Kutta** de 4ª ordem testa quatro inclinações e faz a média.
$ y_{n+1}=y_n+h\,f(t_n,y_n)
$ y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)
% x 0;4 | y 0;20 | eixos Tempo;Valor | mover n;4;1;24;1;Passos | var h;3/n | curva exp(x);0;3 # azul; nome solução exata | cada k;0;n-1 > seg k*h;(1+h)^k;(k+1)*h;(1+h)^(k+1) # laranja | ponto 3;(1+h)^n # laranja; grosso; nome Euler {(1+h)^n|2} | ponto 3;exp(3) # azul; nome 20,09 | fala Com {n|0} passos de tamanho {h|3}, Euler chega a {(1+h)^n|3}. O exato é 20,086. Metade do passo, metade do erro.
? Dê um passo de Euler em $y'=y$, $y(0)=1$, com $h=0,1$.
- Some a inclinação vezes o passo. :: 1+0,1\cdot1
* 1,1, contra 1,10517 do valor exato
! exp(0.1) = 1.105

## Erro de arredondamento
O computador guarda uns 16 dígitos. Diminuir demais o passo piora o resultado, porque a subtração de números quase iguais joga dígitos fora.
$ \varepsilon_{\text{máq}}\approx2,2\cdot10^{-16}
$ E(h)\approx\frac h2|f''|+\frac{2\varepsilon}{h}
% x -16;0 | y -9;1 | eixos Tamanho do passo (log);Erro (log) | mover s;-8;-15;-1;0.1;Passo, em potência de 10 | curva log(10^x/2+4e-16/10^x) # azul; nome erro total | curva log(10^x/2) # cinza; tracejado; nome erro do método | curva log(4e-16/10^x) # laranja; tracejado; nome arredondamento | ponto s;log(10^s/2+4e-16/10^s) # ouro; grosso | fala Com h = 10 elevado a {s|1}, o erro fica perto de 10 elevado a {log(10^s/2+4e-16/10^s)|1}. O melhor passo fica perto de 10 elevado a −8.
? Por que $0,1+0,2$ não dá exatamente 0,3 no computador?
- Em binário, 0,1 é uma dízima. :: 0,1_{10}=0,0001100110011\ldots_2
* Porque a dízima é cortada e sobra um resto minúsculo
! 0.1+0.2 = 0.3
`;
