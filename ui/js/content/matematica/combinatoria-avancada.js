export default String.raw`
# Combinatória avançada | avancado
> Contar sem listar, mesmo quando as regras complicam.

## Repetição e círculo
Letras repetidas não contam de novo. Em roda, girar não muda nada, então se divide pelo número de lugares.
$ \frac{n!}{a!\,b!\dots}\qquad PC_n=(n-1)!
% x -2.6;2.6 | y -2.2;2.2 | eq | eixos nao | mover n;5;3;9;1;Pessoas na mesa | tempo t;0;6.2832;9 | circ 0;0;1.2 # cinza; cheio | cada k;0;8 > circ 1.7*cos(tau*k/n+t);1.7*sin(tau*k/n+t);0.26 # cheio; cor k==0 ? "ouro" : "azul"; nome {k+1|0}; se k<n | fala Em fila seriam {fact(n)|0} jeitos. Na roda, girar não conta: {fact(n-1)|0}.
? Quantos anagramas tem BANANA?
- 6 letras, 3 A e 2 N. :: \frac{6!}{3!\,2!}
* 60
! fact(6)/(fact(3)*fact(2)) = 60

## Inclusão e exclusão
Some tudo, tire o que contou duas vezes, devolva o que tirou demais.
$ |A\cup B\cup C|=\sum|A|-\sum|A\cap B|+|A\cap B\cap C|
%= venn
? De 1 a 100, quantos são múltiplos de 2 ou de 3?
- Some e tire os múltiplos de 6. :: 50+33-16
* 67
! 50+33-16 = 67

## Casa dos pombos
Com 13 pessoas, duas fazem aniversário no mesmo mês. Parece bobo e prova coisas incríveis.
$ n+1\ \text{pombos em}\ n\ \text{casas}\Rightarrow\text{alguma casa tem}\ge2
% x -0.6;7.6 | y -0.6;4.6 | eixos nao | mover p;9;1;24;1;Pombos | cada i;0;6 > ret i+0.5;0.4;0.9;0.8 # claro | cada k;0;23 > ponto k%7+0.5;0.35+floor(k/7)*0.55+(floor(k/7)>0 ? 0.35 : 0) # cheio; grosso; cor k<7 ? "azul" : "laranja"; se k<p | texto 3.5;4;alguma casa tem pelo menos {ceil(p/7)|0} # branco; grosso | fala {p|0} pombos em 7 casas. {p>7 ? "Não há como evitar que dividam." : "Ainda dá para cada um ter a sua."}
? Quantas meias tirar no escuro, com 4 cores, para garantir um par?
- Uma a mais que as cores. :: 4+1
* 5
! 4+1 = 5

## Números de Catalan e partições
O mesmo número conta parênteses bem fechados, árvores, caminhos sem cruzar a diagonal e cortes de polígonos em triângulos.
$ C_n=\frac{1}{n+1}\binom{2n}{n}:\ 1,1,2,5,14,42,\dots
% x -0.4;6.4 | y -0.4;6.4 | eq | eixos nao | mover n;5;1;6;1;Tamanho n | tempo t;0;1;5 | cada i;0;6 > seg i;0;i;n # escuro; se i<=n | cada i;0;6 > seg 0;i;n;i # escuro; se i<=n | seg 0;0;n;n # laranja; tracejado | cada k;0;11 > seg k%2==0 ? floor(k/2) : floor(k/2)+1;floor(k/2);k%2==0 ? floor(k/2)+1 : floor(k/2)+1;k%2==0 ? floor(k/2) : floor(k/2)+1 # azul; grosso; se k<2*n*t | fala Caminhos de um canto ao outro sem passar acima da diagonal, com n = {n|0}: {comb(2*n,n)/(n+1)|0}. O desenho mostra um deles.
? De quantas formas se divide um hexágono em triângulos por diagonais?
- Catalan com $n=4$. :: \frac{1}{5}\binom84
* 14
! comb(8,4)/5 = 14
`;
