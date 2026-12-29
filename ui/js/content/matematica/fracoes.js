export default String.raw`
# Frações, decimais e porcentagem | basico
> Três jeitos de escrever a mesma ideia: uma parte de um todo.

## O que é uma fração
O número de baixo diz em quantas partes iguais o todo foi cortado. O de cima diz quantas partes você pegou.
Se cortar cada parte ao meio, haverá o dobro de partes, cada uma com metade do tamanho. A fração muda de cara, mas não de valor: são **frações equivalentes**.
$ \frac{3}{4}=\frac{3\cdot 2}{4\cdot 2}=\frac{6}{8}
%= fracao | 3/4
? Simplifique $\frac{18}{24}$.
- Divida os dois pelo maior número que cabe em ambos, o 6. :: \frac{18:6}{24:6}=\frac{3}{4}
* $\frac34$
! 18/24 = 3/4

## Somar e subtrair frações
Só dá para somar pedaços do mesmo tamanho. Por isso se procura um **denominador comum** antes de somar.
$ \frac{a}{b}+\frac{c}{d}=\frac{ad+bc}{bd}
%= fracao | 1/2 | 1/3
? Calcule $\frac{2}{3}+\frac{1}{4}$.
- Um denominador comum para 3 e 4 é 12. :: \frac{2}{3}=\frac{8}{12},\quad \frac{1}{4}=\frac{3}{12}
- Some os de cima e repita o de baixo. :: \frac{8+3}{12}=\frac{11}{12}
* $\frac{11}{12}$
! 2/3+1/4 = 11/12

## Multiplicar e dividir frações
Multiplicar por uma fração é pegar uma parte de outra parte: metade de três quartos. Na figura, é a região onde as duas cores se cruzam.
Dividir por uma fração é perguntar quantas vezes ela cabe. Meio cabe 6 vezes em 3, e $3\cdot 2=6$. Daí a regra: multiplique pelo inverso.
$ \frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd}
$ \frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}
% x -0.12;1.12 | y -0.08;1.08 | eq | eixos nao | mover a;3;1;5;1;Partes pintadas na horizontal | mover c;1;1;3;1;Partes pintadas na vertical | var b;5 | var d;3 | ret a/b/2;0.5;a/b;1 # azul; cheio; luz 0.35 | ret 0.5;c/d/2;1;c/d # laranja; cheio; luz 0.35 | ret a/b/2;c/d/2;a/b;c/d # ouro; cheio; luz 0.75 | cada k;0;5 > seg k/5;0;k/5;1 # cinza; fino | cada k;0;3 > seg 0;k/3;1;k/3 # cinza; fino | fala {a|0}/5 de {c|0}/3 = {a*c|0}/15 do quadrado. É a parte onde as cores se cruzam.
? Quanto é $\frac34:\frac25$?
- Troque a divisão pela multiplicação do inverso. :: \frac34\cdot\frac52=\frac{15}{8}
* $\frac{15}{8}$, ou 1,875
! (3/4)/(2/5) = 1.875

## Números decimais
Cada casa depois da vírgula vale dez vezes menos que a anterior: décimos, centésimos, milésimos.
Multiplicar por 10 empurra a vírgula para a direita. Dividir por 10, para a esquerda.
$ 3,47=3+\frac{4}{10}+\frac{7}{100}
% x -0.4;10.4 | y -1;1.2 | razao 3.4 | eixos nao | mover n;3.47;0;9.99;0.01;Número | var z;floor(n*10+1e-9)/10 | seg 0;0.4;10;0.4 # claro | cada k;0;10 > seg k;0.3;k;0.5 # claro | cada k;0;10 > texto k;0.08;{k|0} # claro | ponto n;0.4 # ouro; nome {n|2} | seg 0;-0.6;10;-0.6 # claro | cada k;0;10 > seg k;-0.7;k;-0.5 # claro | cada k;0;10 > texto k;-0.92;{z+k/100|2} # claro; fino | ponto min(10,(n-z)*100);-0.6 # azul | seg n;0.32;0;-0.5 # cinza; fino; tracejado | seg n;0.32;10;-0.5 # cinza; fino; tracejado | fala {n|2} fica entre {z|1} e {z+0.1|1}. A régua de baixo amplia esse trecho dez vezes.
? Escreva 0,375 como fração simplificada.
- Três casas depois da vírgula são milésimos. :: 0,375=\frac{375}{1000}
- Divida os dois por 125. :: \frac{3}{8}
* $\frac38$
! 0.375 = 3/8

## Porcentagem
Por cento significa por cem: 25% é $\frac{25}{100}$, ou 0,25. Para achar uma porcentagem, multiplique.
Aumentar 20% é multiplicar por 1,20. Descontar 20% é multiplicar por 0,80. Aumentar e depois descontar 20% **não** volta ao começo.
~ Um produto de 100 reais que sobe 20% vai a 120. Um desconto de 20% sobre 120 tira 24, e ele fica por 96.
$ V_f=V_i\left(1+\frac{p}{100}\right)
@ V_f | valor final
@ V_i | valor inicial
@ p | porcentagem, negativa se for desconto
% x -0.8;3.8 | y -12;210 | eixos base | mover p;20;-60;60;1;Primeira mudança;% | mover q;-20;-60;60;1;Segunda mudança;% | ret 0;50;0.8;100 # azul; cheio; nome 100 | ret 1.5;(100+p)/2;0.8;100+p # laranja; cheio; nome {100+p|1} | ret 3;(100+p)*(100+q)/200;0.8;(100+p)*(100+q)/100 # ouro; cheio; nome {(100+p)*(100+q)/100|1} | fala De 100 para {100+p|1} e depois {(100+p)*(100+q)/100|2}. No total, mudou {(100+p)*(100+q)/100-100|2}%.
= Porcentagem | in v;250;0;1000000;Valor inicial;R$ | in p;15;-100;1000;Mudança;% | out Valor final ; v*(1+p/100) ; reais ; 2 | out Diferença ; v*p/100 ; reais ; 2
? Uma loja dá 15% de desconto num tênis de 280 reais. Qual o preço final?
- Sobram 85% do preço. :: 280\cdot 0,85
- Faça a conta. :: 238
* 238 reais
! 280*0.85 = 238
? Um salário subiu 10% e depois mais 10%. Qual foi o aumento total?
- Multiplique os dois fatores. :: 1,10\cdot 1,10=1,21
* 21%, e não 20%
! 1.1*1.1 = 1.21
`;
