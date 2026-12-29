export default String.raw`
# Conjuntos e lógica | intermediario
> A linguagem de toda a Matemática: juntar, separar e concluir sem erro.

## Operações com conjuntos
Um conjunto é uma coleção sem ordem e sem repetição. As operações dizem quem entra: nos dois, em pelo menos um, só no primeiro.
$ n(A\cup B)=n(A)+n(B)-n(A\cap B)
@ \cup | união: está em A, em B ou nos dois
@ \cap | interseção: está nos dois
@ n(A) | quantidade de elementos de A
%= venn | uniao
? Numa turma de 40, 25 gostam de Matemática, 18 de Física e 10 das duas. Quantos não gostam de nenhuma?
- Some e desconte quem foi contado duas vezes. :: 25+18-10=33
- O resto não gosta de nenhuma. :: 40-33=7
* 7 alunos
! 40-(25+18-10) = 7

## Proposições e conectivos
Proposição é uma frase que só pode ser verdadeira ou falsa. Os conectivos **e**, **ou**, **se então** e **se e somente se** combinam frases.
O condicional $p\to q$ só é falso quando a primeira é verdadeira e a segunda é falsa: promessa feita e não cumprida.
$ p\to q\ \equiv\ \lnot p\lor q\ \equiv\ \lnot q\to\lnot p
%= verdade | e,ou,implica,bicond
? Escreva a contrapositiva de "se chove, a rua molha".
- Troque a ordem e negue as duas partes. :: \lnot q\to\lnot p
* Se a rua não molhou, não choveu.

## Quantificadores e negação
**Para todo** pede que a regra valha sempre. **Existe** pede só um caso. Negar um troca pelo outro: para derrubar um "todos", basta um contraexemplo.
$ \lnot(\forall x\ P(x))\equiv\exists x\ \lnot P(x)
% x -3;4 | y -2;8 | mover a;0.5;-2.5;2.8;0.05;Valor de x | curva x^2 # azul; nome x² | curva x # laranja; nome x | entre x;x^2;0;1 # rosa | ponto a;a^2 # azul | ponto a;a # laranja | fala "Para todo x, x² ≥ x" {a^2>=a ? "vale em" : "falha em"} x = {a|2}: {a^2|2} {a^2>=a ? "é maior ou igual a" : "é menor que"} {a|2}. Um só contraexemplo derruba a frase.
? A frase "todo número primo é ímpar" é verdadeira?
- Procure um contraexemplo. :: 2\ \text{é primo e par}
* Falsa, por causa do 2.

## Demonstração por indução
Para provar que algo vale para todos os naturais, prove o primeiro caso e mostre que cada caso derruba o seguinte. É uma fila de dominós.
$ 1+2+\cdots+n=\frac{n(n+1)}{2}
% x -0.4;12.4 | y -0.4;5.6 | eq | eixos nao | mover n;4;1;5;1;Tamanho n | cada i;1;n > cada j;1;i > ret i+2;j-0.5;0.9;0.9 # azul; cheio; fino | cada i;1;n > cada j;i;n > ret i+3;j-0.5+0;0.9;0.9 # laranja; cheio; fino; luz 0.25 | fala Duas escadas iguais formam um retângulo de {n|0} por {n+1|0}. Uma escada tem metade: {n*(n+1)/2|0} {n==1 ? "quadradinho" : "quadradinhos"}.
? Calcule $1+2+3+\cdots+100$.
- Use a fórmula. :: \frac{100\cdot101}{2}=5050
* 5.050
! 100*101/2 = 5050
`;
