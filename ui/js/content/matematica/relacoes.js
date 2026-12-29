export default String.raw`
# Relações, ordem e reticulados | avancado
> A lógica por trás de classificar e comparar.

## Relações de equivalência
Refletir, simetrizar e encadear: se vale as três, separa tudo em **classes** que não se misturam. Horas do relógio são um exemplo.
$ a\sim a,\quad a\sim b\Rightarrow b\sim a,\quad a\sim b\sim c\Rightarrow a\sim c
% x -5;5 | y -2.4;2.4 | eixos nao | mover m;3;2;6;1;Módulo | cada k;0;23 > ponto -4.4+(k%m)*8.8/(m-1);1.8-floor(k/m)*0.33 # cheio; cor k%m==0 ? "azul" : k%m==1 ? "laranja" : k%m==2 ? "ouro" : k%m==3 ? "rosa" : k%m==4 ? "verde" : "claro"; grosso; nome {k|0} | fala Dois números são equivalentes se deixam o mesmo resto na divisão por {m|0}. São {m|0} classes, uma por coluna.
? "Mora na mesma rua que" é relação de equivalência?
- Reflexiva, simétrica e transitiva. :: \checkmark
* Sim

## Ordem parcial
Nem tudo se compara: 4 e 6 não dividem um ao outro. O diagrama de **Hasse** desenha quem está acima de quem.
$ a\preceq b\iff a\ \text{divide}\ b
% x -4;4 | y -0.6;5.4 | eixos nao | escolha n;12;Divisores de;12=12,30=30,36=36 | tempo t;0;1;3 | cada i;0;2 > cada j;0;2 > seg (j-i)*1.4;0.3+(i+j)*1.15;(j-i-1)*1.4;0.3+(i+j+1)*1.15 # escuro; grosso; se n==36 ? i<2&&j<=2 : n==12&&i<2&&j<=1 | cada i;0;2 > cada j;0;2 > seg (j-i)*1.4;0.3+(i+j)*1.15;(j+1-i)*1.4;0.3+(i+j+1)*1.15 # escuro; grosso; se n==36 ? j<2 : n==12&&j<1&&i<=2 | cada i;0;2 > cada j;0;2 > circ (j-i)*1.4;0.3+(i+j)*1.15;0.36 # azul; cheio; nome {2^i*3^j|0}; se n==36||(n==12&&j<=1) | cada k;0;2 > seg 0;0.3;(k-1)*2;1.8 # escuro; grosso; se n==30 | cada k;0;2 > seg 0;4.8;(k-1)*2;3.3 # escuro; grosso; se n==30 | seg -2;1.8;-2;3.3 # escuro; grosso; se n==30 | seg -2;1.8;0;3.3 # escuro; grosso; se n==30 | seg 0;1.8;-2;3.3 # escuro; grosso; se n==30 | seg 0;1.8;2;3.3 # escuro; grosso; se n==30 | seg 2;1.8;0;3.3 # escuro; grosso; se n==30 | seg 2;1.8;2;3.3 # escuro; grosso; se n==30 | circ 0;0.3;0.36 # azul; cheio; nome 1; se n==30 | cada k;0;2 > circ (k-1)*2;1.8;0.36 # azul; cheio; nome {k==0 ? 2 : k==1 ? 3 : 5|0}; se n==30 | cada k;0;2 > circ (k-1)*2;3.3;0.36 # azul; cheio; nome {k==0 ? 6 : k==1 ? 10 : 15|0}; se n==30 | circ 0;4.8;0.36 # azul; cheio; nome 30; se n==30 | ponto 0;0.3+0.8*t # ouro | fala Suba pelas linhas: cada número divide os que estão acima. {n==30 ? "Os divisores de 30 formam um cubo." : "Números em ramos diferentes não se comparam."}
? No conjunto dos divisores de 12, quais não se comparam com 4?
- Nem dividem nem são divididos por 4. :: 3,\ 6
* 3 e 6

## Reticulados e álgebras de Boole
Quando todo par tem um maior abaixo e um menor acima, é um **reticulado**. Nos divisores, são o MDC e o MMC. Nos conjuntos, interseção e união.
$ a\wedge b=\text{mdc}(a,b),\qquad a\vee b=\text{mmc}(a,b)
% x -4;4 | y -0.4;4.6 | eixos nao | mover a;12;2;30;1;Número a | mover b;18;2;30;1;Número b | var g;gcd(a,b) | seg 0;0.4;-2;2.1 # claro; grosso | seg 0;0.4;2;2.1 # claro; grosso | seg -2;2.1;0;3.8 # claro; grosso | seg 2;2.1;0;3.8 # claro; grosso | circ -2;2.1;0.5 # azul; cheio; nome {a|0} | circ 2;2.1;0.5 # laranja; cheio; nome {b|0} | circ 0;0.4;0.5 # verde; cheio; nome {g|0} | circ 0;3.8;0.5 # ouro; cheio; nome {a*b/g|0} | fala Embaixo o MDC, {g|0}. Em cima o MMC, {a*b/g|0}. O produto dos dois é sempre {a|0} × {b|0}.
? Se $\text{mdc}(a,b)=6$ e $ab=540$, qual o mmc?
- Produto. :: \frac{540}{6}
* 90
! 540/6 = 90
`;
