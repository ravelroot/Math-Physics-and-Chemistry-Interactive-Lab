export default String.raw`
# Inferência e modelos estatísticos | avancado
> Tirar conclusões grandes de dados pequenos.

## Tamanho da amostra
Para saber o que pensa um país bastam umas 1.000 pessoas bem sorteadas. O erro cai com a raiz: para metade do erro, quatro vezes mais gente.
$ E=1,96\sqrt{\frac{p(1-p)}{n}}
% x 50;3000 | y 0;15 | eixos Pessoas ouvidas;Margem de erro (pontos) | mover n;1000;60;2950;10;Amostra | mover p;50;5;95;1;Resultado;% | curva 196*sqrt(p/100*(1-p/100)/x) # azul; grosso | ponto n;196*sqrt(p/100*(1-p/100)/n) # ouro; grosso; nome {196*sqrt(p/100*(1-p/100)/n)|1} | fala Com {n|0} pessoas: {p|0}% mais ou menos {196*sqrt(p/100*(1-p/100)/n)|1} pontos, em 95% das pesquisas.
? Quantas pessoas para margem de 2 pontos com $p=0,5$?
- Isole $n$. :: \left(\frac{1,96\cdot0,5}{0,02}\right)^2
* 2.401
! (1.96*0.5/0.02)^2 = 2401

## Inferência bayesiana
Comece com um palpite, veja os dados, atualize. Cada nova evidência afina a curva.
$ P(\theta|\text{dados})\propto P(\text{dados}|\theta)\,P(\theta)
% x 0;1 | y 0;9 | eixos Chance de cara;Quanto acredito | mover h;7;0;40;1;Caras | mover c;3;0;40;1;Coroas | curva x^h*(1-x)^c*gamma(h+c+2)/(gamma(h+1)*gamma(c+1)) # azul; grosso | area x^h*(1-x)^c*gamma(h+c+2)/(gamma(h+1)*gamma(c+1));0;1 # azul | vert (h+1)/(h+c+2) # ouro; tracejado; nome {(h+1)/(h+c+2)|2} | fala {h+c==0 ? "Sem dados, tudo é possível." : h+c<8 ? "Poucos dados: ainda muita dúvida." : "Mais dados, curva mais fina."} Estimativa: {100*(h+1)/(h+c+2)|0}% de chance de cara.
? Começando do zero (uniforme), saem 3 caras em 3. Qual a estimativa de cara na próxima?
- Regra de Laplace. :: \frac{3+1}{3+2}
* 80%
! (3+1)/(3+2) = 0.8

## Regressão múltipla e ajuste
Muitas causas ao mesmo tempo. Cuidado com o **sobreajuste**: o modelo que decora os dados erra no futuro.
$ \hat\beta=(X^TX)^{-1}X^Ty,\qquad R^2=1-\frac{SS_{res}}{SS_{tot}}
% x 0;10 | y -1;11 | eixos Entrada;Saída | mover g;1;1;9;1;Complexidade do modelo | cada k;0;9 > ponto k+0.5;1.5+0.7*(k+0.5)+1.3*sin(k*k*2.1+1) # laranja; grosso | curva 1.5+0.7*x+(g-1)/8*1.3*sum(k,0,9,sin(k*k*2.1+1)*(abs(x-k-0.5)<0.0001 ? 1 : sin(pi*(x-k-0.5))/(pi*(x-k-0.5)))) # azul; grosso | fala {g<3 ? "Reta simples: não passa em todos, mas prevê bem." : g<7 ? "Mais curva, começa a seguir o ruído." : "Passa em todos os pontos e decorou o acaso: vai errar no próximo."}
? $SS_{res}=20$ e $SS_{tot}=100$. Qual o $R^2$?
- Aplique. :: 1-\frac{20}{100}
* 0,8
! 1-20/100 = 0.8

## Séries temporais
Dados no tempo têm tendência, estação e ruído. A média móvel alisa. Prever é sempre com incerteza que cresce.
$ y_t=T_t+S_t+\varepsilon_t
% x 0;48 | y 0;14 | eixos Mês;Vendas | mover w;1;1;13;2;Janela da média | curva 3+0.12*x+1.6*sin(tau*x/12)+0.9*sin(x*2.7)*cos(x*1.3) # cinza | curva 3+0.12*x+1/w*sum(j,0,w-1,1.6*sin(tau*(x+j-(w-1)/2)/12)+0.9*sin((x+j-(w-1)/2)*2.7)*cos((x+j-(w-1)/2)*1.3)) # azul; grosso | fala {w==1 ? "Dados crus." : w<8 ? "O ruído some e a estação aparece." : "Janela de um ano: some também a estação e fica a tendência."}
? Qual a média móvel de 3 em 10, 14, 12?
- Some e divida. :: \frac{36}{3}
* 12
! (10+14+12)/3 = 12
`;
