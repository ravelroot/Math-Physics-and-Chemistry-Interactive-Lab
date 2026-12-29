export default String.raw`
# Teoria dos números avançada | avancado
> Os mistérios dos inteiros, alguns ainda sem solução.

## Frações contínuas
Todo número vira uma escada de frações, e cada degrau dá a melhor aproximação possível. Do $\pi$ sai $\frac{22}7$ e $\frac{355}{113}$.
$ \varphi=1+\cfrac{1}{1+\cfrac{1}{1+\dots}}
% x 0;9 | y 1;2.1 | eixos Degraus;Valor | mover n;4;0;9;1;Degraus | pontos iter(v,1,n,1+1/v);0;9 # azul | horiz 1.618034 # ouro; tracejado; nome φ | ponto n;iter(v,1,n,1+1/v) # laranja; grosso; nome {iter(v,1,n,1+1/v)|4} | fala Com {n|0} degraus: {iter(v,1,n,1+1/v)|5}. O erro é {abs(iter(v,1,n,1+1/v)-1.618034)|5}. A razão áurea é o número mais difícil de aproximar por frações.
? Desenvolva $\frac{43}{30}$ em fração contínua.
- Partes inteiras sucessivas. :: 1+\cfrac{1}{2+\cfrac{1}{3+\frac14}}
* $[1;2,3,4]$
! 1+1/(2+1/(3+1/4)) = 1.43333

## Resíduos quadráticos
Que números são quadrados num relógio de $p$ horas? Exatamente metade deles. A lei da reciprocidade de Gauss diz quais.
$ \left(\frac ap\right)\equiv a^{(p-1)/2}\pmod p
% x -1.5;1.5 | y -1.4;1.4 | eq | eixos nao | mover p;11;0;5;1;Relógio primo | var q;p==0 ? 5 : p==1 ? 7 : p==2 ? 11 : p==3 ? 13 : p==4 ? 17 : 19 | circ 0;0;1 # escuro | cada a;1;18 > ponto sin(tau*a/q);cos(tau*a/q) # grosso; cor iter(v,1,(q-1)/2,(v*a)%q)==1 ? "ouro" : "azul"; se a<q | cada a;1;18 > texto 1.2*sin(tau*a/q);1.2*cos(tau*a/q);{a|0} # claro; se a<q | fala No relógio de {q|0} horas, os dourados são os quadrados: {(q-1)/2|0} deles.
? 2 é quadrado módulo 7?
- $3^2=9$. :: 9\equiv2\pmod7
* Sim
! 9%7 = 2

## Zeta de Riemann e os primos
Uma soma de todos os inteiros é igual a um produto de todos os primos. Se todos os zeros interessantes estiverem na linha $\frac12$, os primos são tão regulares quanto podem ser. Vale 1 milhão de dólares.
$ \zeta(s)=\sum_{n=1}^\infty\frac{1}{n^s}=\prod_p\frac{1}{1-p^{-s}}
% x 0;50 | y 0;5 | eixos Altura na linha crítica;Tamanho de ζ | mover t;14.1;0.5;49;0.05;Altura | curva 1/hypot(1-sqrt(2)*cos(x*ln(2)),sqrt(2)*sin(x*ln(2)))*hypot(sum(k,1,60,(k%2*2-1)/sqrt(k)*cos(x*ln(k)))+0.5/sqrt(61)*cos(x*ln(61)),sum(k,1,60,(k%2*2-1)/sqrt(k)*sin(x*ln(k)))+0.5/sqrt(61)*sin(x*ln(61)));0.5;50 # azul; grosso | vert 14.1347 # ouro; tracejado | vert 21.022 # ouro; tracejado | vert 25.0109 # ouro; tracejado | vert 30.4249 # ouro; tracejado | vert 32.9351 # ouro; tracejado | vert t # rosa | fala As linhas douradas são os primeiros zeros: 14,13; 21,02; 25,01; 30,42; 32,94. Já se conferiram trilhões deles, todos na linha.
? Quanto vale $\zeta(2)$?
- Problema da Basileia. :: 1+\frac14+\frac19+\dots
* $\frac{\pi^2}{6}\approx1,645$
! pi^2/6 = 1.6449
`;
