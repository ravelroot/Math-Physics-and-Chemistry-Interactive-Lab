export default String.raw`
# Estatística | intermediario
> Resumir muitos números em poucos, sem mentir sobre eles.

## Média, mediana e moda
A **média** é o ponto de equilíbrio. A **mediana** é o valor do meio na fila ordenada. A **moda** é o que mais se repete.
Um valor extremo arrasta a média, mas quase não mexe na mediana. Por isso salários se descrevem melhor pela mediana.
$ \bar x=\frac{x_1+x_2+\cdots+x_n}{n}
% x 0;21 | y -0.8;1.6 | razao 3 | eixos reta | mover v;8;1;20;0.5;Valor da quinta pessoa | ponto 2;0 # azul | ponto 3;0 # azul | ponto 4;0 # azul | ponto 5;0 # azul | ponto v;0 # laranja; grosso | seta (14+v)/5;1;(14+v)/5;0.15 # ouro; nome média {(14+v)/5|2} | seta max(3,min(4,v));-0.65;max(3,min(4,v));-0.14 # rosa | texto max(3,min(4,v))+1.8;-0.6;mediana {max(3,min(4,v))|1} # rosa | fala Mover um só valor até {v|1} leva a média para {(14+v)/5|2}, mas a mediana fica em {max(3,min(4,v))|1}.
? Ache média e mediana de 4, 8, 6, 5, 27.
- Some e divida por 5. :: \frac{50}{5}=10
- Ordene e pegue o do meio. :: 4,\,5,\,\mathbf{6},\,8,\,27
* Média 10 e mediana 6
! (4+8+6+5+27)/5 = 10

## Variância e desvio padrão
Medem o quanto os dados se espalham em volta da média. Duas turmas com média 7 podem ser muito diferentes.
Eleva-se ao quadrado para as diferenças negativas não cancelarem as positivas, e tira-se a raiz para voltar à unidade original.
$ \sigma^2=\frac1n\sum_{i=1}^n(x_i-\bar x)^2,\qquad \sigma=\sqrt{\sigma^2}
% x -0.5;14.5 | y -0.8;1.8 | razao 3 | eixos reta | mover s;1;0.2;3;0.1;Espalhamento | cada k;-2;2 > ponto 7+k*s;0 # azul; grosso | vert 7 # ouro; tracejado; nome média 7 | seta 7;0.8;7+s*sqrt(2);0.8 # laranja; nome desvio {s*sqrt(2)|2} | seta 7;0.8;7-s*sqrt(2);0.8 # laranja | fala A média continua 7. O desvio padrão passou a {s*sqrt(2)|2}.
? Calcule o desvio padrão de 2, 4, 4, 4, 5, 5, 7, 9.
- A média é 5. Some os quadrados das diferenças. :: 9+1+1+1+0+0+4+16=32
- Divida por 8 e tire a raiz. :: \sqrt4=2
* 2
! sqrt((9+1+1+1+0+0+4+16)/8) = 2

## Distribuição normal
A curva em forma de sino aparece quando muitos efeitos pequenos se somam: alturas, erros de medida, notas. Cerca de 68% dos casos ficam a um desvio da média, 95% a dois e 99,7% a três.
$ f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}
$ z=\frac{x-\mu}{\sigma}
% x -4;4 | y -0.02;0.46 | eixos Desvios em relação à média | mover z;1;0.1;3.5;0.05;Distância da média, em desvios | curva exp(-x^2/2)/sqrt(tau) # azul | area exp(-x^2/2)/sqrt(tau);-z;z # ouro | texto 0;0.16;{100*erf(z/sqrt(2))|1}% # branco; grosso | fala Entre {-z|2} e {z|2} desvios estão {100*erf(z/sqrt(2))|2}% dos casos.
= Probabilidade na curva normal | in m;170;-1000000;1000000;Média | in s;10;0.000001;1000000;Desvio padrão | in x;185;-1000000;1000000;Valor | out Posição z ; (x-m)/s | out Abaixo do valor ; 50*(1+erf((x-m)/s/sqrt(2))) ; % ; 2 | out Acima do valor ; 50*(1-erf((x-m)/s/sqrt(2))) ; % ; 2
? Alturas com média 170 cm e desvio 10 cm. Que fração passa de 190 cm?
- Calcule quantos desvios. :: z=\frac{190-170}{10}=2
- Fora de 2 desvios sobram perto de 5%, metade de cada lado. :: \approx2,3\%
* 2,3%
! (1-erf(2/sqrt(2)))/2 = 0.02275

## Correlação e regressão linear
A reta de mínimos quadrados passa pela nuvem de pontos com o menor erro total. A correlação $r$ vai de −1 a 1 e mede o quanto os pontos seguem a reta.
**Correlação não é causa**: sorvete e afogamento crescem juntos por causa do calor.
$ a=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad b=\bar y-a\bar x
% x 0;10 | y 0;10 | mover r;1;0;2.8;0.1;Ruído nos dados | var s1;0.9*r | var s2;-1.1*r | var s3;0.6*r | var s4;-0.5*r | var s5;1.2*r | var s6;-0.8*r | var s7;-0.3*r | var s8;0.7*r | var sxy;42*0.8+(-3.5*s1-2.5*s2-1.5*s3-0.5*s4+0.5*s5+1.5*s6+2.5*s7+3.5*s8) | var a;sxy/42 | var my;1.5+0.8*4.5+(s1+s2+s3+s4+s5+s6+s7+s8)/8 | ponto 1;2.3+s1 # azul | ponto 2;3.1+s2 # azul | ponto 3;3.9+s3 # azul | ponto 4;4.7+s4 # azul | ponto 5;5.5+s5 # azul | ponto 6;6.3+s6 # azul | ponto 7;7.1+s7 # azul | ponto 8;7.9+s8 # azul | curva my+a*(x-4.5) # laranja; nome y = {a|2}x {my-4.5*a|+2} | fala Mais ruído espalha os pontos, mas a reta ainda acha a tendência: cada unidade de x soma {a|2} em y.
? Ajuste a reta pelos pontos (1; 2), (2; 4), (3; 5).
- Médias. :: \bar x=2,\quad \bar y=\frac{11}{3}
- Inclinação. :: a=\frac{(-1)(2-3,67)+0+(1)(5-3,67)}{2}=1,5
- Altura. :: b=3,67-3=0,67
* $y=1,5x+0,67$
! ((-1)*(2-11/3)+(5-11/3))/2 = 1.5

## Teste de hipóteses e intervalo de confiança
Uma amostra nunca dá o valor exato, dá uma faixa. Quadruplicar a amostra só corta a margem de erro pela metade.
Num teste, supõe-se que nada mudou e calcula-se a chance de ver um resultado tão extremo por puro acaso. Se for muito baixa, a suposição cai.
$ \hat p\pm z\sqrt{\frac{\hat p(1-\hat p)}{n}},\qquad z_{95\%}=1,96
% x 100;4000 | y 0;11 | eixos Entrevistados;Margem de erro (pontos) | mover n;1000;100;4000;50;Entrevistados | curva 196*sqrt(0.25/x);100;4000 # azul | ponto n;196*sqrt(0.25/n) # ouro; nome ± {196*sqrt(0.25/n)|2} pontos | fala Com {n|0} pessoas, um candidato com 50% tem de {50-196*sqrt(0.25/n)|1}% a {50+196*sqrt(0.25/n)|1}%, com 95% de confiança.
? Numa pesquisa com 1.600 pessoas, 40% disseram sim. Qual a margem de erro a 95%?
- Erro padrão. :: \sqrt{\frac{0,4\cdot0,6}{1600}}=0,01225
- Multiplique por 1,96. :: 0,024
* ± 2,4 pontos percentuais
! 1.96*sqrt(0.4*0.6/1600) = 0.024
`;
