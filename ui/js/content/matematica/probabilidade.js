export default String.raw`
# Probabilidade | intermediario
> A medida da incerteza, de 0 (impossível) a 1 (certo).

## Espaço amostral e eventos
Quando todos os resultados têm a mesma chance, a probabilidade é a fração: casos favoráveis sobre casos possíveis.
$ P(A)=\frac{n(A)}{n(\Omega)}
% x 0;8.4 | y 0;7.2 | eq | eixos nao | mover s;7;2;12;1;Soma dos dados | cada i;1;6 > cada j;1;6 > ret i;j;0.9;0.9 # escuro; cheio | cada i;1;6 > cada j;1;6 > ret i;j;0.9;0.9 # ouro; cheio; luz 0.8; se i+j==s | cada i;1;6 > cada j;1;6 > texto i;j-0.12;{i+j|0} # branco | fala Dos 36 pares possíveis, {6-abs(s-7)|0} somam {s|0}. A chance é {100*(6-abs(s-7))/36|1}%.
? Lançando dois dados, qual a chance de a soma ser 7?
- Conte os pares. :: (1;6),(2;5),(3;4),(4;3),(5;2),(6;1)
- Divida. :: \frac{6}{36}=\frac16
* $\frac16\approx16,7\%$
! 6/36 = 1/6

## União e eventos independentes
Para **ou**, some e desconte o que foi contado duas vezes. Para **e** com eventos independentes, multiplique.
A chance de algo acontecer pelo menos uma vez é 1 menos a chance de nunca acontecer.
$ P(A\cup B)=P(A)+P(B)-P(A\cap B)
$ P(\text{ao menos um})=1-(1-p)^n
% x 0;30 | y 0;1.08 | eixos Tentativas;Chance de ao menos um | mover p;0.17;0.02;0.6;0.01;Chance em cada tentativa | mover n;4;1;30;1;Tentativas | pontos 1-(1-p)^n;1;30 # azul | ponto n;1-(1-p)^n # ouro; nome {100*(1-(1-p)^n)|1}% | horiz 1 # cinza; tracejado | fala Em {n|0} tentativas, a chance de acontecer pelo menos uma vez é {100*(1-(1-p)^n)|1}%.
? Qual a chance de sair ao menos um 6 em quatro lançamentos de um dado?
- Chance de não sair nenhum. :: \left(\frac56\right)^4\approx0,482
- Complemento. :: 1-0,482=0,518
* 51,8%
! 1-(5/6)^4 = 0.5177

## Probabilidade condicional e Bayes
Saber que algo aconteceu muda o espaço amostral. Um teste que acerta 95% das vezes pode errar a maioria dos positivos, se a doença for rara: os poucos erros sobre muita gente saudável superam os acertos.
$ P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}
% x 0;10 | y 0;5.4 | eixos nao | mover d;2;0.5;50;0.5;Pessoas doentes;% | mover s;95;60;99;1;Acerto do teste;% | var vp;d*s/100 | var fp;(100-d)*(100-s)/100 | ret 1.4;0.6+vp/24;1.4;vp/12 # verde; cheio; nome {vp|2}% | ret 4.4;0.6+fp/24;1.4;fp/12 # rosa; cheio; nome {fp|2}% | texto 1.4;0.15;doentes e positivos # claro | texto 4.4;0.15;sadios e positivos # claro | texto 8;3.2;{100*vp/(vp+fp)|1}% # ouro; grosso | texto 8;2.4;dos positivos têm a doença # claro | fala Com {d|1}% de doentes e um teste que acerta {s|0}%, um resultado positivo significa doença em {100*vp/(vp+fp)|1}% dos casos.
? Uma doença atinge 1% das pessoas. O teste acerta 95% dos doentes e dos sadios. Se deu positivo, qual a chance de ter a doença?
- Positivos verdadeiros. :: 0,01\cdot0,95=0,0095
- Positivos falsos. :: 0,99\cdot0,05=0,0495
- Divida. :: \frac{0,0095}{0,0590}\approx0,161
* 16,1%
! 0.0095/(0.0095+0.0495) = 0.161

## Distribuição binomial
Conta os sucessos em $n$ tentativas iguais e independentes, como caras em lançamentos de moeda ou peças com defeito num lote.
$ P(X=k)=\binom nk p^k(1-p)^{n-k}
$ E(X)=np
% x -0.8;20.8 | y 0;max(0.25,1.2*comb(N,g)*p^g*(1-p)^(N-g)) | eixos Sucessos k;Probabilidade | mover N;20;1;20;1;Tentativas n | mover p;0.5;0.05;0.95;0.05;Chance p | var g;min(N,floor((N+1)*p)) | barras comb(N,n)*p^n*(1-p)^(N-n);0;20 # azul | vert N*p # ouro; tracejado; nome média {N*p|1} | fala Com {N|0} tentativas e chance {100*p|0}%, o número esperado de sucessos é {N*p|1}, com desvio de {sqrt(N*p*(1-p))|2}.
? Numa prova de 5 testes com 4 opções, qual a chance de acertar exatamente 2 no chute?
- Escolha quais. :: \binom52=10
- Multiplique as chances. :: 10\cdot0,25^2\cdot0,75^3\approx0,264
* 26,4%
! comb(5,2)*0.25^2*0.75^3 = 0.2637

## Lei dos grandes números
Um lançamento é imprevisível, mas a média de muitos não é. A frequência observada se aproxima da probabilidade à medida que as repetições aumentam.
$ \frac{X_1+X_2+\cdots+X_n}{n}\ \xrightarrow{\ n\to\infty\ }\ \mu
%= galton
? Uma moeda honesta deu 10 caras seguidas. Qual a chance de cara no próximo lançamento?
- A moeda não tem memória. :: P=\frac12
* 50%
`;
