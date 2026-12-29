export default String.raw`
# Nomenclatura inorgânica | basico
> Cada nome conta a fórmula, se você souber ler.

## Ácidos
Sem oxigênio: **ídrico**. Com oxigênio: **ico** é o principal, **oso** tem um a menos, **per…ico** um a mais, **hipo…oso** dois a menos.
$ \text{HClO}_4,\ \text{HClO}_3,\ \text{HClO}_2,\ \text{HClO},\ \text{HCl}
% x -5;5 | y -2.4;2.6 | eq | eixos nao | mover n;3;0;4;1;Oxigênios no ácido do cloro | circ 0;0;0.6 # verde; cheio; nome Cl | cada k;0;3 > circ 1.35*cos(k*tau/4+0.5);1.35*sin(k*tau/4+0.5);0.42 # rosa; cheio; nome O; se k<n | circ n==0 ? 1.1 : 2.15*cos(0.5);n==0 ? 0 : 2.15*sin(0.5);0.26 # branco; cheio; luz 0.6; nome H | texto 0;2.3;{n==0 ? "ácido clorídrico" : n==1 ? "ácido hipocloroso" : n==2 ? "ácido cloroso" : n==3 ? "ácido clórico" : "ácido perclórico"} # ouro; grosso | texto 0;-2.2;{n==0 ? "HCl" : n==1 ? "HClO" : n==2 ? "HClO₂" : n==3 ? "HClO₃" : "HClO₄"} # branco; grosso | fala Nox do cloro: {n==0 ? "−1" : "+" + num(2*n-1,0)}. Mais oxigênio, ácido mais forte.
? Qual a fórmula do ácido nitroso, sabendo que o nítrico é HNO₃?
- Um oxigênio a menos. :: \text{HNO}_2
* HNO₂

## Bases e óxidos
**Base**: hidróxido de + metal. Se o metal tem duas cargas, diga qual: ferro(II), ferro(III). **Óxido**: óxido de + metal, ou prefixos mono, di, tri para não metais.
$ \text{Fe(OH)}_2,\quad\text{Fe(OH)}_3,\quad\text{N}_2\text O_5
%= molar | Fe(OH)3
? Dê o nome de Cu₂O.
- O é −2, cada Cu é +1. :: 2x-2=0
* Óxido de cobre(I)
! 2/2 = 1

## Sais
O fim do ácido vira o fim do sal: **ídrico → eto**, **ico → ato**, **oso → ito**. Ácido sulfúrico dá sulfato, nitroso dá nitrito.
$ \text{ídrico}\to\text{eto},\quad\text{ico}\to\text{ato},\quad\text{oso}\to\text{ito}
% x -5;5 | y -2.2;2.4 | eixos nao | escolha a;2;Fim do ácido;1=ídrico,2=ico,3=oso | tempo t;0;1;2.6 | texto -3.2;0.9;{a==1 ? "clorídrico" : a==2 ? "nítrico" : "sulfuroso"} # laranja; grosso | texto -3.2;-0.6;{a==1 ? "HCl" : a==2 ? "HNO₃" : "H₂SO₃"} # claro; grosso | seta -1.4;0.2;-1.4+2.6*t;0.2 # ouro; grosso | texto 3;0.9;{a==1 ? "cloreto" : a==2 ? "nitrato" : "sulfito"} # azul; grosso; luz t | texto 3;-0.6;{a==1 ? "NaCl" : a==2 ? "KNO₃" : "Na₂SO₃"} # claro; grosso | fala {a==1 ? "ídrico vira eto." : a==2 ? "ico vira ato." : "oso vira ito."} O metal entra no lugar do hidrogênio.
? Qual o nome de CaCO₃?
- Vem do ácido carbônico. :: \text{ico}\to\text{ato}
* Carbonato de cálcio
`;
