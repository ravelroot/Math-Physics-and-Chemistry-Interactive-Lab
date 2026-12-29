export default String.raw`
# Motores elétricos e inversores | avancado
> Metade da eletricidade do mundo vai para eles.

## Campo girante
Três bobinas com correntes defasadas de 120° criam um campo que gira sozinho. O rotor vai atrás.
$ n_s=\frac{120f}{p}
% x -3;3 | y -2.6;2.6 | eq | eixos nao | mover s;0.05;0;0.4;0.01;Escorregamento | tempo t;0;6.2832;5 | circ 0;0;2.3 # cinza; grosso | cada k;0;2 > circ 1.95*cos(k*tau/3+pi/2);1.95*sin(k*tau/3+pi/2);0.32 # cheio; cor cos(3*t-k*tau/3)>0 ? "laranja" : "azul"; luz 0.15+0.8*abs(cos(3*t-k*tau/3)) | circ 0;0;1.3 # escuro; cheio | seta 0;0;1.5*cos(3*t+pi/2);1.5*sin(3*t+pi/2) # ouro; grosso; nome campo | seta 0;0;1.1*cos(3*t*(1-s)+pi/2);1.1*sin(3*t*(1-s)+pi/2) # branco; grosso; nome rotor | fala O campo gira a 1.800 rpm (60 Hz, 4 polos). O rotor vai {100*s|0}% mais devagar: {1800*(1-s)|0} rpm. Sem essa diferença não haveria força.
? Motor de 6 polos em 60 Hz com 3% de escorregamento. Qual a rotação?
- Síncrona 1.200. :: 1200\cdot0,97
* 1.164 rpm
! 120*60/6*0.97 = 1164

## Torque e potência
Potência é torque vezes rotação. Mesmo motor com redutor: menos giro, mais força.
$ P=\tau\omega=\frac{\tau\,n}{9549}\ \ (\text{kW, N m, rpm})
% x 0;1800 | y 0;2.7 | eixos Rotação (rpm);Torque (vezes o nominal) | mover c;1;0.1;2.3;0.05;Carga | curva 2*2.4/((1-x/1800)/0.2+0.2/max(0.0005,(1-x/1800))) # azul; grosso; nome motor | curva c*(0.3+0.7*(x/1740)^2) # laranja; grosso; nome bomba | ponto root(x,1440,1799,c*(0.3+0.7*(x/1740)^2)-2*2.4/((1-x/1800)/0.2+0.2/max(0.0005,(1-x/1800))));c*(0.3+0.7*(root(x,1440,1799,c*(0.3+0.7*(x/1740)^2)-2*2.4/((1-x/1800)/0.2+0.2/max(0.0005,(1-x/1800))))/1740)^2) # ouro; grosso | fala Trabalha onde as curvas se cruzam: {root(x,1440,1799,c*(0.3+0.7*(x/1740)^2)-2*2.4/((1-x/1800)/0.2+0.2/max(0.0005,(1-x/1800))))|0} rpm. {c>2.2 ? "Perto do máximo: qualquer tranco e ele para." : "Mais carga, um pouco mais devagar."}
= Potência de motor | in T;40;0;1000000;Torque;N m | in n;1750;1;100000;Rotação;rpm | in r;90;1;100;Rendimento;% | out Potência no eixo ; T*n/9549 ; kW ; 3 | out Potência em cv ; T*n/9549*1.3596 ; cv ; 2 | out Energia elétrica por hora ; T*n/9549/(r/100) ; kWh ; 3
? Motor de 15 kW a 1.760 rpm. Qual o torque?
- Isole. :: \frac{9549\cdot15}{1760}
* 81,4 N·m
! 9549*15/1760 = 81.4

## Inversor de frequência
Muda a frequência e, com ela, a velocidade. Numa bomba, reduzir 20% da rotação corta **metade** da energia.
$ \frac{P_2}{P_1}=\left(\frac{n_2}{n_1}\right)^3
% x 0;1 | y -1.5;1.5 | eixos Um ciclo de rede;Tensão | mover f;45;10;60;1;Frequência;Hz | mover p;24;8;40;1;Pulsos por ciclo | curva sin(tau*f/60*x)*f/60 # laranja; grosso; nome média | curva sin(tau*f/60*x)*f/60>(2*abs(2*((x*p)%1)-1)-1) ? 1 : -1 # azul; fino; nome pulsos | fala A {f|0} Hz o motor gira a {f/60*1800|0} rpm. Numa bomba, a potência cai para {100*(f/60)^3|0}%.
? Um ventilador passa de 60 para 48 Hz. Quanto cai a potência?
- Cubo da razão. :: 0,8^3=0,512
* 48,8%
! 1-0.8^3 = 0.488
`;
