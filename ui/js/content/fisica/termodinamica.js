export default String.raw`
# Gases e termodinâmica | intermediario
> Como o calor vira movimento, e por que nunca vira todo.

## Gás ideal
Pressão é o bombardeio das moléculas na parede. Mais quente, batem mais forte. Mais apertado, batem mais vezes.
$ PV=nRT,\qquad\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}
%= gas
? Um pneu tem 2,0 atm a 27 °C. Depois da estrada está a 57 °C. Qual a pressão, com volume fixo?
- Use kelvin. :: \frac{2,0}{300}=\frac{P}{330}
* 2,2 atm
! 2*330/300 = 2.2

## Primeira lei
A energia interna muda pelo calor que entra e pelo trabalho que sai. O trabalho é a **área** no gráfico de pressão por volume.
$ \Delta U=Q-W,\qquad W=\int P\,dV
% x 0;9 | y 0;6.5 | eixos Volume (L);Pressão (atm) | escolha k;1;Transformação;1=Isotérmica,2=Isobárica,3=Adiabática | tempo V;2;8;5 | curva 10/x;1.6;9 # cinza; tracejado | curva k==1 ? 10/x : k==2 ? 5 : 5*(2/x)^1.4;2;8 # azul; grosso | area k==1 ? 10/x : k==2 ? 5 : 5*(2/x)^1.4;2;V # laranja | var P;k==1 ? 10/V : k==2 ? 5 : 5*(2/V)^1.4 | ponto V;P # ouro; grosso | fala {k==1 ? "Temperatura constante: todo o calor vira trabalho." : k==2 ? "Pressão constante: o gás esquenta e trabalha." : "Sem trocar calor: o gás trabalha e esfria."} Trabalho até aqui: {integral(z,2,V,k==1 ? 10/z : k==2 ? 5 : 5*(2/z)^1.4)*101.3|0} J.
? Um gás recebe 500 J de calor e realiza 200 J de trabalho. Quanto varia a energia interna?
- Primeira lei. :: 500-200
* +300 J
! 500-200 = 300

## Segunda lei e máquinas térmicas
Calor não passa sozinho do frio para o quente, e nenhuma máquina transforma todo o calor em trabalho. O limite, de Carnot, só depende das duas temperaturas, em kelvin.
$ \eta=1-\frac{Q_f}{Q_q}\le1-\frac{T_f}{T_q}
% x -1;11 | y -0.5;6 | eixos nao | mover Tq;800;350;1500;10;Fonte quente;K | mover Tf;300;250;340;5;Fonte fria;K | tempo t;0;1;1.5 | var n;1-Tf/Tq | ret 5;5.3;6;1 # laranja; cheio; nome fonte quente, {Tq|0} K | ret 5;0.3;6;1 # azul; cheio; nome fonte fria, {Tf|0} K | circ 5;2.8;0.8 # claro; cheio | ret 5;4.2;1.6;1.2 # laranja; cheio; luz 0.6 | ret 5;1.4;1.6*(1-n);1.2 # azul; cheio; luz 0.6 | seta 5.8;2.8;5.8+4*n+0.4;2.8 # ouro; grosso; nome trabalho {100*n|1}% | cada k;0;2 > ponto 5;4.75-((k+t)%3)*0.38 # branco; fino | fala No máximo {100*n|1}% do calor vira trabalho. O resto, {100*(1-n)|1}%, precisa ir para a fonte fria.
? Uma máquina opera entre 500 K e 300 K. Qual o rendimento máximo?
- Carnot. :: 1-\frac{300}{500}
* 40%
! 1-300/500 = 0.4

## Entropia
Entropia mede de quantos jeitos as partículas podem se arrumar. Sozinho, tudo caminha para o arranjo mais provável: misturado. Há bilhões de jeitos de bagunçar e poucos de arrumar.
$ \Delta S=\frac{Q}{T},\qquad S=k\ln\Omega
% x -0.7;10.7 | y 0;1.25*comb(n,floor(n/2))/2^n | eixos Moléculas do lado esquerdo;Chance | mover n;10;2;10;1;Total de moléculas | cada k;0;n > ret k;comb(n,k)/2^n/2;0.76;comb(n,k)/2^n # azul; cheio | texto n/2;comb(n,floor(n/2))/2^n+0.015;{comb(n,floor(n/2))|0} jeitos # ouro | texto 0;1/2^n+0.012;1 jeito # laranja | fala Com {n|0} moléculas, todas de um lado tem chance {1/2^n|5}. Meio a meio é {comb(n,floor(n/2))|0} vezes mais provável. Com trilhões, ver tudo de um lado é impossível na prática.
? Um lago a 300 K recebe 6.000 J de calor. Quanto cresce a entropia dele?
- Divida. :: \frac{6000}{300}
* 20 J/K
! 6000/300 = 20
`;
