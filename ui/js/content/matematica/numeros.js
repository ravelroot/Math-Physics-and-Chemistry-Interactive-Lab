export default String.raw`
# Números e operações | basico
> Toda a Matemática começa em contar, juntar e repartir. Aqui estão os tipos de número e as quatro operações, com o porquê de cada regra.

## Conjuntos numéricos
Cada conjunto nasceu de uma conta que o anterior não resolvia. Para fazer $3-5$ surgiram os **inteiros**. Para dividir 1 por 2, os **racionais**. Para medir a diagonal de um quadrado, os **irracionais**.
Juntos, racionais e irracionais formam os **reais**, que preenchem a reta inteira, sem buracos.
~ Andares de um prédio com garagem usam inteiros. O preço da gasolina usa racionais. A volta de uma roda usa pi, que é irracional.
$ \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}
@ \mathbb{N} | naturais: 0, 1, 2, 3...
@ \mathbb{Z} | inteiros: os naturais e os negativos
@ \mathbb{Q} | racionais: tudo que se escreve como fração
@ \mathbb{R} | reais: racionais e irracionais
% x -4;5 | y -1;1 | razao 3.6 | eixos reta | atos p;2.6;Naturais: 0, 1, 2, 3 e assim por diante. Servem para contar.;Inteiros: entram os negativos, para dívidas e temperaturas abaixo de zero.;Racionais: entram as frações, como 1/2 e −7/4.;Irracionais: raiz de 2 e pi ocupam os buracos que sobraram. | cada k;0;4 > ponto k;0 # azul | cada k;1;3 > ponto -k;0 # laranja; se p>=1 | ponto 0.5;0 # ouro; se p>=2; nome 1/2 | ponto -1.75;0 # ouro; se p>=2; nome −7/4 | ponto sqrt(2);0 # rosa; se p>=3; nome √2 | ponto pi;0 # rosa; se p>=3; nome π
? O número $0{,}333\ldots$ é racional ou irracional?
- Chame de $x$ e multiplique por 10. :: 10x=3,333\ldots
- Subtraia a primeira da segunda: a parte infinita some. :: 9x=3
- Isole $x$. :: x=\frac{3}{9}=\frac{1}{3}
* Racional, porque vale $\frac13$.
! 3/9 = 1/3

## Adição e subtração na reta
Somar é andar para a direita. Subtrair é andar para a esquerda. Somar um número negativo também é andar para a esquerda, por isso $5+(-3)=5-3$.
Dois sinais de menos seguidos se cancelam: tirar uma dívida é o mesmo que ganhar.
$ a-(-b)=a+b
% x -13;13 | y -1;1.4 | razao 3.4 | eixos reta | mover a;3;-6;6;1;Começo | mover b;-5;-6;6;1;Passo somado | seta 0;0.35;a;0.35 # azul; grosso; nome {a|0} | seta a;0.75;a+b;0.75 # laranja; grosso; nome {b|0} | ponto a+b;0 # ouro; nome {a+b|0} | fala {a|0} + ({b|0}) = {a+b|0}. {b<0 ? "O segundo passo vai para a esquerda." : "O segundo passo vai para a direita."}
? A temperatura era −4 °C e subiu 11 °C. Quanto ficou?
- Comece em −4 e ande 11 para a direita. :: -4+11=7
* 7 °C
! -4+11 = 7
? Calcule $8-(-6)$.
- Menos com menos vira mais. :: 8-(-6)=8+6
* 14
! 8-(-6) = 14

## Multiplicação é área
Multiplicar 4 por 6 é contar os quadradinhos de um retângulo de 4 por 6. Vire o retângulo e a conta continua igual: por isso a ordem dos fatores não importa.
A figura também mostra a **distributiva**: cortar o retângulo em dois não muda a área total.
$ a\cdot(b+c)=a\cdot b+a\cdot c
% x -0.5;13 | y -0.6;6.6 | eq | eixos nao | mover a;4;1;6;1;Altura a | mover b;5;1;7;1;Parte b | mover c;3;1;5;1;Parte c | cada i;1;b > cada j;1;a > ret i-0.5;j-0.5;0.92;0.92 # azul; cheio; fino | cada i;1;c > cada j;1;a > ret b+i-0.1;j-0.5;0.92;0.92 # laranja; cheio; fino | fala {a|0} × ({b|0} + {c|0}) = {a*b|0} + {c*a|0} = {a*(b+c)|0} quadradinhos.
? Calcule de cabeça $7\cdot 102$.
- Separe 102 em 100 e 2. :: 7\cdot(100+2)=700+14
* 714
! 7*102 = 714

## Divisão e resto
Dividir é formar grupos iguais. O que não completa um grupo é o **resto**, sempre menor que o divisor.
Não existe divisão por zero: nenhum número de grupos vazios soma 12.
$ D=d\cdot q+r,\quad 0\le r<d
@ D | dividendo, o total
@ d | divisor, o tamanho do grupo
@ q | quociente, quantos grupos
@ r | resto
% x -0.6;14 | y -0.8;5.4 | eq | eixos nao | mover D;17;1;40;1;Total | mover d;5;1;12;1;Tamanho do grupo | cada k;0;D-1 > ponto k%d+0.5;4.5-floor(k/d)*0.9 # azul; se k<floor(D/d)*d && k/d<5 | cada k;0;D-1 > ponto k%d+0.5;4.5-floor(k/d)*0.9 # ouro; se k>=floor(D/d)*d && k/d<5 | fala {D|0} = {d|0} × {floor(D/d)|0} + {D%d|0}. São {floor(D/d)|0} grupos completos e sobram {D%d|0}.
? São 50 ovos em caixas de 12. Quantas caixas enchem e quantos ovos sobram?
- Veja quantas vezes 12 cabe em 50. :: 12\cdot 4=48
- O que falta para 50 é o resto. :: 50-48=2
* 4 caixas cheias e 2 ovos
! floor(50/12)*10+50%12 = 42

## Ordem das operações
Quando a conta mistura operações, todos precisam seguir a mesma ordem para chegar ao mesmo resultado: parênteses, potências e raízes, multiplicação e divisão, e por último soma e subtração.
Multiplicação e divisão têm a mesma força: resolva da esquerda para a direita. Soma e subtração também.
$ 2+3\cdot 4^2=2+3\cdot 16=2+48=50
% x 0;10 | y 0;5 | eixos nao | atos p;2;A conta tem quatro operações. Por onde começar?;Primeiro, o que está entre parênteses.;Depois, a potência.;Agora a multiplicação.;Por último, a soma. | texto 5;4;3 + 2 · (6 − 4)³ # branco; grosso | texto 5;3.1;3 + 2 · 2³ # azul; grosso; se p>=1 | texto 5;2.3;3 + 2 · 8 # laranja; grosso; se p>=2 | texto 5;1.5;3 + 16 # rosa; grosso; se p>=3 | texto 5;0.7;19 # ouro; grosso; se p>=4
? Calcule $20-4\cdot(1+2)+6:3$.
- Parênteses primeiro. :: 20-4\cdot 3+6:3
- Multiplicação e divisão. :: 20-12+2
- Soma e subtração, da esquerda para a direita. :: 8+2=10
* 10
! 20-4*(1+2)+6/3 = 10
`;
