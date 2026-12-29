export default String.raw`
# Divisibilidade e números primos | basico
> Os primos são os átomos da multiplicação: todo número é feito deles, de um único jeito.

## Critérios de divisibilidade
Dá para saber se a divisão é exata sem fazer a conta. Par divide por 2. Soma dos algarismos múltipla de 3 divide por 3. Final 0 ou 5 divide por 5.
A regra do 3 funciona porque $10=9+1$: cada casa deixa como resto o próprio algarismo.
$ 100a+10b+c=\underbrace{99a+9b}_{\text{múltiplo de 3}}+(a+b+c)
% x -0.5;12.5 | y -0.5;4.5 | eixos nao | mover n;126;10;300;1;Número | var a;floor(n/100) | var b;floor(n/10)%10 | var c;n%10 | texto 6;3.8;{n|0} # branco; grosso | ret 1.5;1.8;2.2;1.6 # verde; cheio; se n%2==0 | ret 1.5;1.8;2.2;1.6 # cinza; se n%2!=0 | texto 1.5;1.65;por 2 # branco | ret 4.5;1.8;2.2;1.6 # verde; cheio; se n%3==0 | ret 4.5;1.8;2.2;1.6 # cinza; se n%3!=0 | texto 4.5;1.65;por 3 # branco | ret 7.5;1.8;2.2;1.6 # verde; cheio; se n%5==0 | ret 7.5;1.8;2.2;1.6 # cinza; se n%5!=0 | texto 7.5;1.65;por 5 # branco | ret 10.5;1.8;2.2;1.6 # verde; cheio; se n%9==0 | ret 10.5;1.8;2.2;1.6 # cinza; se n%9!=0 | texto 10.5;1.65;por 9 # branco | fala Soma dos algarismos: {a|0} + {b|0} + {c|0} = {a+b+c|0}. {n%3==0 ? "É múltiplo de 3." : "Não é múltiplo de 3."}
? 4.725 é divisível por 9?
- Some os algarismos. :: 4+7+2+5=18
- 18 é múltiplo de 9, então o número também é. :: 4725=9\cdot 525
* Sim
! 4725/9 = 525

## Números primos
Primo é o número maior que 1 que só divide por 1 e por ele mesmo. O 2 é o único par.
O crivo de Eratóstenes risca os múltiplos de cada primo. Basta ir até a raiz do limite: se um número não tem divisor até lá, não tem nenhum.
$ n\ \text{é primo}\iff \nexists\, p\le\sqrt n\ \text{primo com}\ p\mid n
%= crivo | 100
? 91 é primo?
- Teste os primos até $\sqrt{91}\approx 9,5$: 2, 3, 5 e 7. :: 91=7\cdot 13
* Não é primo
! 7*13 = 91

## Fatoração em primos
Todo número maior que 1 se escreve como produto de primos de um único jeito. É o **teorema fundamental da aritmética**.
Os expoentes contam os divisores: some 1 a cada expoente e multiplique.
$ n=p_1^{a_1}p_2^{a_2}\cdots p_k^{a_k}
$ d(n)=(a_1+1)(a_2+1)\cdots(a_k+1)
% x 0;10 | y 0;6 | eixos nao | atos p;1.7;Comece com 360.;Divida por 2: 180.;De novo por 2: 90.;De novo por 2: 45.;Agora por 3: 15.;Por 3 de novo: 5.;Sobrou 5, que é primo. | texto 2;5.4;360 # branco; grosso | texto 3.6;4.6;2 × 180 # azul; se p>=1 | texto 4.4;3.9;2 × 90 # azul; se p>=2 | texto 5.2;3.2;2 × 45 # azul; se p>=3 | texto 6;2.5;3 × 15 # laranja; se p>=4 | texto 6.8;1.8;3 × 5 # laranja; se p>=5 | texto 5;0.6;360 = 2³ · 3² · 5 # ouro; grosso; se p>=6
? Quantos divisores positivos tem 360?
- Fatore. :: 360=2^3\cdot3^2\cdot5^1
- Some 1 aos expoentes e multiplique. :: 4\cdot3\cdot2=24
* 24 divisores
! 2^3*3^2*5 = 360
! 4*3*2 = 24

## MDC e algoritmo de Euclides
O maior divisor comum é o maior quadrado que ladrilha um retângulo sem sobrar. Euclides viu que dá para trocar o par $(a;b)$ por $(b;r)$, onde $r$ é o resto, até o resto ser zero.
$ \operatorname{mdc}(a;b)=\operatorname{mdc}(b;\ a\bmod b)
%= euclides | 48 | 18
? Um salão de 360 cm por 280 cm vai receber ladrilhos quadrados iguais, os maiores possíveis. Qual o lado?
- Aplique Euclides. :: 360=1\cdot280+80
- Continue até o resto zero. :: 280=3\cdot80+40,\quad 80=2\cdot40+0
* 40 cm
! gcd(360,280) = 40

## MMC
O menor múltiplo comum diz quando dois ciclos se encontram de novo. Ele e o MDC se completam: multiplicados, dão o produto dos dois números.
~ Dois ônibus saem juntos, um a cada 12 minutos e outro a cada 18. Eles se encontram a cada 36.
$ \operatorname{mmc}(a;b)=\frac{a\cdot b}{\operatorname{mdc}(a;b)}
% x 0;80 | y -0.6;3 | razao 3.2 | eixos reta | mover a;12;3;20;1;Primeiro ciclo;min | mover b;18;3;20;1;Segundo ciclo;min | tempo T;0;80;10 | var m;a*b/gcd(a,b) | cada k;0;floor(80/a) > ponto a*k;1.9 # azul; se a*k<=T+0.01 | cada k;0;floor(80/b) > ponto b*k;1.1 # laranja; se b*k<=T+0.01 | cada k;0;floor(80/m) > vert m*k # ouro; tracejado; se m*k<=T+0.01 | vert T # cinza; fino | fala Os dois ciclos coincidem a cada {m|0} minutos, o MMC de {a|0} e {b|0}.
? Calcule o MMC de 24 e 36.
- Ache o MDC. :: \operatorname{mdc}(24;36)=12
- Use a relação. :: \frac{24\cdot36}{12}=72
* 72
! 24*36/gcd(24,36) = 72
`;
