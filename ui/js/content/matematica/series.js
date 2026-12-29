export default String.raw`
# Séries infinitas | avancado
> Somar infinitos termos e obter um número. Ou descobrir que a soma não existe.

## Convergência e divergência
Os termos precisam ir a zero, mas isso não basta. A série harmônica soma termos cada vez menores e mesmo assim passa de qualquer número.
$ \sum_{n=1}^\infty\frac1n=\infty,\qquad \sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}{6}
% x 0;41 | y 0;5 | eixos Termos somados;Soma | mover N;12;1;40;1;Termos | pontos sum(k,1,n,1/k);1;40 # laranja; fino; nome soma de 1/n | pontos sum(k,1,n,1/k^2);1;40 # azul; fino; nome soma de 1/n² | horiz pi^2/6 # azul; tracejado | ponto N;sum(k,1,N,1/k) # laranja; grosso | ponto N;sum(k,1,N,1/k^2) # azul; grosso | fala Com {N|0} termos: 1/n soma {sum(k,1,N,1/k)|3} e segue subindo devagar. 1/n² soma {sum(k,1,N,1/k^2)|3} e nunca passa de 1,645.
? A série $\sum\frac{1}{n^3}$ converge?
- É uma série $p$, com $p=3>1$. :: \int_1^\infty\frac{dx}{x^3}=\frac12
* Sim, converge

## Testes de convergência
O **teste da razão** compara cada termo com o seguinte: limite menor que 1 converge, maior que 1 diverge, igual a 1 não decide. Séries que alternam o sinal e diminuem até zero sempre convergem.
$ L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|
% x 0;26 | y -0.1;1.2 | eixos Termos;Soma parcial | mover N;5;1;25;1;Termos | pontos sum(k,1,n,(-1)^(k+1)/k);1;25 # azul; nome 1 − 1/2 + 1/3 − 1/4... | horiz ln(2) # ouro; tracejado | ponto N;sum(k,1,N,(-1)^(k+1)/k) # laranja; grosso; nome {sum(k,1,N,(-1)^(k+1)/k)|4} | fala A soma pula por cima e por baixo do alvo, que é ln 2 = 0,6931. O erro é menor que o próximo termo, {1/(N+1)|3}.
? A série $\sum\frac{n}{2^n}$ converge?
- Calcule a razão. :: \frac{n+1}{2^{n+1}}\cdot\frac{2^n}{n}=\frac{n+1}{2n}\to\frac12
* Sim, e a soma vale 2
! sum(k,1,60,k/2^k) = 2

## Série de Taylor
Uma função suave pode ser copiada por um polinômio que acerta a altura, a inclinação, a curvatura e assim por diante, num ponto. É assim que a calculadora obtém seno e exponencial.
$ f(x)=\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n
$ \operatorname{sen}x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots
% x -9;9 | y -2.4;2.4 | mover N;2;1;9;1;Termos | curva sin(x) # azul; nome sen x | curva sum(k,0,N-1,(-1)^k*x^(2*k+1)/fact(2*k+1)) # ouro; nome polinômio de grau {2*N-1|0} | fala Com {N|0} termos, o polinômio acompanha o seno até perto de x = {0.6+0.85*N|1}.
? Aproxime $e^{0,1}$ com três termos.
- Use $1+x+\frac{x^2}{2}$. :: 1+0,1+0,005
* 1,105, contra 1,10517 do valor exato
! exp(0.1) = 1.105

## Série de Fourier
Qualquer sinal periódico é soma de senos e cossenos. Uma onda quadrada, cheia de cantos, sai de ondas lisas somadas.
Perto do salto sobra sempre um pico de uns 9%: é o fenômeno de Gibbs.
~ É a base do MP3, do JPEG, do Wi-Fi e da ressonância magnética.
$ f(x)=\frac{a_0}{2}+\sum_{n=1}^\infty(a_n\cos nx+b_n\operatorname{sen}nx)
$ \text{quadrada}=\frac4\pi\sum_{n\ \text{ímpar}}\frac{\operatorname{sen}nx}{n}
% x -1;13.5 | y -1.6;1.6 | mover N;3;1;25;1;Ondas somadas | curva sin(x)>=0 ? 1 : -1 # cinza; tracejado; nome onda quadrada | curva 4/pi*sum(k,1,N,sin((2*k-1)*x)/(2*k-1)) # azul; nome soma de {N|0} ondas | curva 4/pi*sin((2*N-1)*x)/(2*N-1) # laranja; fino; nome última onda somada | fala Com {N|0} ondas a soma já {N<3 ? "lembra" : N<10 ? "se parece com" : "quase coincide com"} a onda quadrada.
? Qual a amplitude da terceira onda não nula da onda quadrada?
- As ondas são $n=1,3,5$. :: \frac{4}{5\pi}
* $0,255$
! 4/(5*pi) = 0.2546
`;
