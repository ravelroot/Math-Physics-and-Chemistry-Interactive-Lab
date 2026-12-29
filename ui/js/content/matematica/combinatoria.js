export default String.raw`
# Análise combinatória | intermediario
> Contar sem listar. Quantas senhas, quantas filas, quantos grupos.

## Princípio multiplicativo
Se uma escolha tem 3 opções e a seguinte tem 4, há $3\cdot4$ caminhos. Escolhas em sequência se multiplicam.
$ N=n_1\cdot n_2\cdots n_k
% x -0.4;10.4 | y -0.2;5.2 | eixos nao | mover a;3;1;5;1;Camisas | mover b;4;1;5;1;Calças | cada i;1;a > cada j;1;b > seg 2;5*i/(a+1);8;5*j/(b+1) # cinza; fino | cada i;1;a > ponto 2;5*i/(a+1) # azul; grosso | cada j;1;b > ponto 8;5*j/(b+1) # laranja; grosso | texto 0.8;2.5;camisas # azul | texto 9.3;2.5;calças # laranja | fala {a|0} camisas e {b|0} calças formam {a*b|0} combinações. Cada linha é uma roupa.
? Quantas placas têm 3 letras e 4 números, com repetição?
- Multiplique as opções de cada posição. :: 26^3\cdot10^4
- Calcule. :: 175.760.000
* 175.760.000 placas
! 26^3*10^4 = 175760000

## Permutações e fatorial
O número de filas com $n$ pessoas é $n!$: $n$ opções para o primeiro lugar, $n-1$ para o segundo, e assim por diante.
Letras repetidas geram filas iguais, por isso se divide pelo fatorial das repetições.
$ P_n=n!=n(n-1)\cdots2\cdot1
$ P_n^{a,b}=\frac{n!}{a!\,b!}
% x 0;9 | y 0;5200 | eixos Pessoas;Filas possíveis | mover n;4;1;7;1;Pessoas | barras fact(n);1;7 # azul | texto n;fact(n)+260;{fact(n)|0} # ouro; grosso | fala Com {n|0} pessoas há {fact(n)|0} filas diferentes. Uma a mais multiplica tudo por {n+1|0}.
? Quantos anagramas tem a palavra BANANA?
- São 6 letras, com 3 A e 2 N. :: \frac{6!}{3!\,2!}=\frac{720}{12}
* 60
! fact(6)/(fact(3)*fact(2)) = 60

## Arranjos e combinações
No **arranjo** a ordem importa: ouro, prata e bronze. Na **combinação** não: três pessoas numa comissão.
Cada combinação de $k$ elementos vira $k!$ arranjos.
$ A_{n,k}=\frac{n!}{(n-k)!}
$ \binom nk=\frac{n!}{k!\,(n-k)!}
%= pascal | 8
= Contagem | in n;60;0;170;Total de elementos;;inteiro | in k;6;0;170;Escolhidos;;inteiro | out Combinações ; comb(n,k) ;; 0 | out Arranjos ; k>n ? 0 : fact(n)/fact(n-k) ;; 0
? Quantas apostas simples de 6 números existem na Mega-Sena, com 60 números?
- A ordem não importa. :: \binom{60}{6}=\frac{60\cdot59\cdot58\cdot57\cdot56\cdot55}{720}
* 50.063.860
! comb(60,6) = 50063860

## Binômio de Newton
Ao abrir $(a+b)^n$, o coeficiente de cada termo conta de quantos jeitos se escolhem os fatores $b$. São as linhas do triângulo de Pascal.
$ (a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k
% x -0.8;10.8 | y 0;260 | eixos Posição k;Coeficiente | mover n;6;1;10;1;Expoente n | cada k;0;n > ret k;comb(n,k)/2;0.76;comb(n,k) # azul; cheio | texto n/2;comb(n,floor(n/2))+14;{comb(n,floor(n/2))|0} # ouro; grosso | fala Os coeficientes de (a + b) elevado a {n|0} somam 2 elevado a {n|0} = {2^n|0}.
? Qual o coeficiente de $x^3$ em $(x+2)^5$?
- Escolha duas vezes o 2. :: \binom52\cdot2^2=10\cdot4
* 40
! comb(5,2)*2^2 = 40
`;
