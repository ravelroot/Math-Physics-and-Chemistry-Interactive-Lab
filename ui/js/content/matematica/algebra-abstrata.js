export default String.raw`
# Álgebra abstrata | avancado
> Esqueça os números e olhe só para as regras. Relógio, cubo mágico e criptografia obedecem à mesma estrutura.

## Grupos
Um grupo é um conjunto com uma operação que obedece a quatro regras: o resultado fica no conjunto, vale a associativa, existe um neutro e todo elemento tem um inverso.
Um relógio de 6 horas, com a soma, é um grupo.
$ (G,\ast):\quad a\ast(b\ast c)=(a\ast b)\ast c,\quad a\ast e=a,\quad a\ast a^{-1}=e
%= cayley | soma | 6
? Qual é o inverso de 4 no grupo da soma módulo 6?
- Procure quem soma 6 com 4. :: 4+2=6\equiv0
* 2
! (4+2)%6 = 0

## Simetrias e grupos não comutativos
Os movimentos que deixam um triângulo no lugar formam um grupo com 6 elementos: 3 giros e 3 espelhamentos. Aqui a ordem importa: girar e espelhar não é o mesmo que espelhar e girar.
$ r^3=e,\quad s^2=e,\quad sr=r^{-1}s
%= cayley | triangulo
? Quantas simetrias tem um quadrado?
- Giros de 0°, 90°, 180° e 270°. :: 4
- Espelhamentos: dois pelos lados e dois pelas diagonais. :: 4
* 8

## Subgrupos e teorema de Lagrange
Um subgrupo é um grupo dentro do outro. O tamanho dele sempre **divide** o tamanho do grupo. Por isso um grupo com número primo de elementos não tem subgrupos escondidos.
$ |H|\ \text{divide}\ |G|
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover k;3;1;11;1;Passo k | var o;12/gcd(12,k) | circ 0;0;1.2 # cinza; fino | cada j;0;o-1 > seg 1.2*sin(j*k*tau/12);1.2*cos(j*k*tau/12);1.2*sin((j+1)*k*tau/12);1.2*cos((j+1)*k*tau/12) # azul | cada j;0;11 > ponto 1.2*sin(j*tau/12);1.2*cos(j*tau/12) # cinza | cada j;0;o-1 > ponto 1.2*sin(j*k*tau/12);1.2*cos(j*k*tau/12) # ouro; grosso | cada j;0;11 > texto 1.42*sin(j*tau/12);1.42*cos(j*tau/12)-0.04;{j|0} # claro | fala Somando {k|0} de cada vez num relógio de 12, passa-se por {o|0} horas. {o==12 ? "O 'passo' gera o grupo inteiro." : "É um subgrupo, e o tamanho divide 12."}
? Quais tamanhos podem ter os subgrupos de um grupo com 15 elementos?
- Liste os divisores de 15. :: 1,\ 3,\ 5,\ 15
* 1, 3, 5 ou 15
! 15/5 = 3

## Anéis e corpos
Um **anel** tem soma e multiplicação, como os inteiros. Um **corpo** também permite dividir por qualquer elemento que não seja zero, como os racionais e os reais.
Os inteiros módulo $n$ só formam um corpo quando $n$ é primo. Com 6, por exemplo, $2\cdot3=0$ e a divisão quebra.
$ \mathbb{Z}_p\ \text{é corpo}\iff p\ \text{é primo}
%= cayley | produto | 7
? Qual o inverso multiplicativo de 3 em $\mathbb{Z}_7$?
- Procure $3x\equiv1\pmod7$. :: 3\cdot5=15=2\cdot7+1
* 5
! (3*5)%7 = 1

## Homomorfismos e teoria de Galois
Um **homomorfismo** é uma tradução entre estruturas que respeita as operações. O logaritmo é um: transforma multiplicação em soma.
Galois ligou cada equação ao grupo de simetrias das suas raízes e mostrou por que não existe fórmula geral com radicais do 5º grau em diante.
$ \varphi(a\ast b)=\varphi(a)\cdot\varphi(b)
% x -2.6;2.6 | y -1.4;1.4 | eq | eixos Real;Imaginário | mover n;5;3;9;1;Grau n | tempo t;0;1;4 | circ 0;0;1 # escuro | regular 0;0;1;n;0 # azul; cheio | cada k;0;n-1 > ponto cos((k+t)*tau/n);sin((k+t)*tau/n) # ouro; grosso | fala As raízes de z elevado a {n|0} = 1 trocam de lugar em ciclo. Esse grupo de trocas tem estrutura simples, e a equação se resolve com radicais.
? O logaritmo é homomorfismo de quais grupos?
- Compare as operações. :: \log(xy)=\log x+\log y
* Dos reais positivos com a multiplicação para os reais com a soma.
! ln(6) = ln(2)+ln(3)
`;
