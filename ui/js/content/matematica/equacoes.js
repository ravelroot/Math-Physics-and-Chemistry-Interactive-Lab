export default String.raw`
# Equações, inequações e sistemas do 1º grau | basico
> Uma equação é uma balança em equilíbrio. O que se faz de um lado, faz-se do outro.

## Equação do 1º grau
Resolver é descobrir o valor que equilibra os dois lados. Tire o mesmo peso dos dois pratos, ou divida os dois pela mesma quantidade, e o equilíbrio continua.
$ ax+b=c\quad\Rightarrow\quad x=\frac{c-b}{a}
% x -6;6 | y -1;5.4 | eixos nao | atos p;2.4;A balança está equilibrada: 2x + 3 = 11.;Tire 3 dos dois pratos: 2x = 8.;Divida os dois lados por 2: x = 4. | poli -0.6;0;0.6;0;0;3 # cinza; cheio | seg -4.4;3;4.4;3 # claro; grosso | ret -3.9;3.6;1;1 # azul; cheio; nome x | ret -2.7;3.6;1;1 # azul; cheio; nome x; se p<2 | cada k;0;2 > ret -4+0.6*k;4.5;0.5;0.5 # laranja; cheio; nome 1; se p<1 | cada k;0;3 > ret 2.2+0.6*k;3.4;0.5;0.5 # laranja; cheio; nome 1 | cada k;0;3 > ret 2.2+0.6*k;4;0.5;0.5 # laranja; cheio; nome 1; se p<2 | cada k;0;2 > ret 2.2+0.6*k;4.6;0.5;0.5 # laranja; cheio; nome 1; se p<1
? Resolva $5x-4=3x+10$.
- Junte as letras de um lado. :: 5x-3x=10+4
- Some. :: 2x=14
- Divida por 2. :: x=7
* $x=7$
! 5*7-4 = 3*7+10
? A soma de um número com o seu triplo é 48. Que número é esse?
- Escreva a frase com letras. :: x+3x=48
- Resolva. :: 4x=48\Rightarrow x=12
* 12
! 12+3*12 = 48

## Inequação do 1º grau
Aqui a resposta não é um número, e sim uma faixa inteira. Resolve-se como equação, com um cuidado: **multiplicar ou dividir por negativo inverte o sinal**.
Veja o motivo: $2<5$, mas $-2>-5$.
$ -2x<6\quad\Rightarrow\quad x>-3
% x -6;6 | y -8;8 | mover a;2;-3;3;0.5;Inclinação a | mover b;-2;-6;6;1;Termo b | curva a*x+b # azul; nome {a|1}x {b|+0} | entre max(0,a*x+b);0;-6;6 # verde | ponto -b/a;0 # ouro; se abs(a)>0.1; nome x = {-b/a|2} | fala {abs(a)<0.1 ? "Sem x, a desigualdade vale sempre ou nunca." : a>0 ? "A expressão é positiva para x maior que" : "Com a negativo, o lado se inverte: positiva para x menor que"} {abs(a)<0.1 ? "" : -b/a}
? Resolva $3-2x\ge 11$.
- Passe o 3. :: -2x\ge 8
- Divida por −2 e inverta. :: x\le -4
* $x\le-4$
! 3-2*(-4) = 11

## Sistemas de duas equações
Cada equação é uma reta. A solução é o ponto onde elas se cruzam, o único que serve às duas.
Retas paralelas não têm solução. Retas iguais têm infinitas.
$ \begin{cases}x+y=S\\ x-y=D\end{cases}\Rightarrow x=\frac{S+D}{2}
% x -2;10 | y -4;8 | mover S;7;0;10;0.5;Soma x + y | mover D;3;-3;8;0.5;Diferença x − y | curva S-x # azul; nome x + y = {S|1} | curva x-D # laranja; nome x − y = {D|1} | ponto (S+D)/2;(S-D)/2 # ouro; nome ({(S+D)/2|2}; {(S-D)/2|2}) | fala As retas se cruzam em x = {(S+D)/2|2} e y = {(S-D)/2|2}. É o único par que cumpre as duas condições.
= Sistema 2 por 2 | in a;2;-1000;1000;a em ax + by = e | in b;1;-1000;1000;b | in f;11;-1000;1000;e | in c;1;-1000;1000;c em cx + dy = g | in d;-1;-1000;1000;d | in g;1;-1000;1000;g | out Determinante ; a*d-b*c | out x ; a*d-b*c==0 ? "sem solução única" : (f*d-b*g)/(a*d-b*c) | out y ; a*d-b*c==0 ? "sem solução única" : (a*g-f*c)/(a*d-b*c)
? Num estacionamento há 20 veículos, entre carros e motos, e 64 rodas. Quantos carros?
- Monte as equações. :: c+m=20,\quad 4c+2m=64
- Multiplique a primeira por 2 e subtraia. :: 2c=24
- Divida. :: c=12
* 12 carros e 8 motos
! 4*12+2*8 = 64

## Problemas com equações
O caminho é sempre o mesmo: dê uma letra ao que você procura, traduza a frase, resolva e confira na frase original.
$ \text{idade daqui a } n \text{ anos}=\text{idade hoje}+n
% x 0;40 | y 0;80 | eixos Anos que passam;Idade | mover f;8;1;20;1;Idade do filho hoje | mover g;38;25;50;1;Idade do pai hoje | curva g+x;0;40 # azul; nome pai | curva 2*(f+x);0;40 # laranja; nome dobro da idade do filho | ponto g-2*f;2*g-2*f # ouro; se g-2*f>=0; nome daqui a {g-2*f|0} anos | fala {g-2*f>=0 ? "O pai terá o dobro da idade do filho daqui a" : "O pai teve o dobro da idade do filho há"} {abs(g-2*f)|0} anos.
? Um pai tem 38 anos e o filho 8. Daqui a quantos anos o pai terá o dobro da idade do filho?
- Escreva as idades daqui a $n$ anos. :: 38+n=2(8+n)
- Resolva. :: 38+n=16+2n\Rightarrow n=22
* 22 anos
! 38+22 = 2*(8+22)
`;
