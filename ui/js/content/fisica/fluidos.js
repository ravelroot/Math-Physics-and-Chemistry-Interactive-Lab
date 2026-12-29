export default String.raw`
# Mecânica dos fluidos | avancado
> Água, ar e sangue em movimento.

## Continuidade
O que entra sai. Onde o cano estreita, o fluido corre mais. Por isso o dedo na ponta da mangueira faz o jato ir longe.
$ A_1v_1=A_2v_2
% x -5;5 | y -2;2 | eixos nao | mover r;0.5;0.25;1;0.01;Estreitamento | tempo t;0;1;1.5 | curva 1.3-(1.3-1.3*r)*exp(-x^2/1.6) # azul; grosso | curva -1.3+(1.3-1.3*r)*exp(-x^2/1.6) # azul; grosso | entre 1.3-(1.3-1.3*r)*exp(-x^2/1.6);-1.3+(1.3-1.3*r)*exp(-x^2/1.6);-5;5 # azul | cada i;0;9 > cada j;-2;2 > seta -5+(i+t);j*0.45*(1-(1-r)*exp(-(-5+i+t)^2/1.6));-5+(i+t)+0.35/(1-(1-r)*exp(-(-5+i+t)^2/1.6));j*0.45*(1-(1-r)*exp(-(-5+i+t)^2/1.6)) # ouro; fino | fala Com a área reduzida a {100*r|0}%, a velocidade no meio é {1/r|2} vezes maior.
? A água corre a 2 m/s num cano de 4 cm de diâmetro. E num trecho de 2 cm?
- A área cai a um quarto. :: v=2\cdot4
* 8 m/s
! 2*(4/2)^2 = 8

## Equação de Bernoulli
É a conservação de energia para fluidos: onde a velocidade é maior, a pressão é menor. Ajuda a sustentar asas, destelha casas no vendaval e mede vazão em canos.
$ p+\frac{\rho v^2}{2}+\rho gh=\text{constante}
% x 0;60 | y 0;22 | eixos Velocidade do ar (m/s);Queda de pressão (x100 Pa) | mover v;35;0;58;1;Vento;m/s | curva 0.5*1.2*x^2/100 # azul | ponto v;0.6*v^2/100 # ouro; grosso; nome {0.6*v^2|0} Pa | fala Vento de {v*3.6|0} km/h sobre um telhado de 100 m²: a diferença de pressão puxa para cima com {0.6*v^2*100/9800|1} toneladas-força.
? A água sai por um furo 1,8 m abaixo da superfície do tanque. Com que velocidade? ($g=10$)
- Torricelli sai de Bernoulli. :: v=\sqrt{2gh}
* 6 m/s
! sqrt(2*10*1.8) = 6

## Viscosidade e número de Reynolds
Viscosidade é o atrito interno. O número de Reynolds compara inércia e viscosidade: baixo, o fluxo é liso (laminar). Alto, vira redemoinho (turbulento).
$ Re=\frac{\rho vD}{\mu},\qquad Q=\frac{\pi r^4\Delta p}{8\mu L}
% x -5;5 | y -1.6;1.6 | eixos nao | mover R;1000;100;6000;100;Número de Reynolds | tempo t;0;6.2832;4 | var k;clamp((R-2000)/2500,0,1) | seg -5;1.3;5;1.3 # claro; grosso | seg -5;-1.3;5;-1.3 # claro; grosso | cada j;-4;4 > curva j*0.27+k*0.2*sin(3*x-4*t+j*2)*cos(1.7*x+j*3+2*t);-5;1.2 # azul; fino | cada j;-4;4 > cada i;0;2 > ponto (-5+6.2*((i/3+(3-floor(abs(j)/1.6))*t/tau)%1));j*0.27+k*0.2*sin(3*(-5+6.2*((i/3+(3-floor(abs(j)/1.6))*t/tau)%1))-4*t+j*2)*cos(1.7*(-5+6.2*((i/3+(3-floor(abs(j)/1.6))*t/tau)%1))+j*3+2*t) # branco; fino | param -1+3.6*(1-(u/1.2)^2)*(1-k*0.4)*(1);u;-1.2;1.2 # ouro; grosso | fala Re = {R|0}. {R<2000 ? "Laminar: camadas que deslizam sem se misturar." : R<4000 ? "Transição: começa a oscilar." : "Turbulento: mistura forte e mais perda de carga."}
? Água ($\rho=1000$, $\mu=0,001$) a 1 m/s num cano de 2 cm. Laminar ou turbulento?
- Reynolds. :: \frac{1000\cdot1\cdot0,02}{0,001}=20.000
* Turbulento
! 1000*1*0.02/0.001 = 20000

## Sustentação, arrasto e Navier-Stokes
A asa desvia o ar para baixo, e o ar empurra a asa para cima. O arrasto cresce com o quadrado da velocidade. Tudo sai da equação de Navier-Stokes, cuja solução geral ainda é um problema em aberto com prêmio de 1 milhão de dólares.
$ F=\frac12\rho v^2C\,A
$ \rho\left(\frac{\partial\vec v}{\partial t}+\vec v\cdot\nabla\vec v\right)=-\nabla p+\mu\nabla^2\vec v+\vec f
% x -4;5 | y -2;2.2 | eq | eixos nao | mover a;6;-4;20;0.5;Ângulo de ataque;° | tempo t;0;1;3 | var s;a>15 ? 1 : 0 | cada j;-5;5 > curva j*0.36+(0.9*exp(-(x+0.2)^2/1.4)*(j>0 ? 1 : -0.35)/(1+0.5*abs(j)))-(x>0 ? 0.03*a*(1-exp(-x))*(1-s) : 0)+s*(j>0&&x>0 ? 0.12*sin(4*x-8*tau*t+j) : 0) # azul; fino | cada j;-5;5 > cada i;0;2 > ponto (-4+9*((i/3+(j>0 ? 2 : 1)*t)%1));j*0.36+(0.9*exp(-((-4+9*((i/3+(j>0 ? 2 : 1)*t)%1))+0.2)^2/1.4)*(j>0 ? 1 : -0.35)/(1+0.5*abs(j)))-((-4+9*((i/3+(j>0 ? 2 : 1)*t)%1))>0 ? 0.03*a*(1-exp(-(-4+9*((i/3+(j>0 ? 2 : 1)*t)%1))))*(1-s) : 0)+s*(j>0&&(-4+9*((i/3+(j>0 ? 2 : 1)*t)%1))>0 ? 0.12*sin(4*(-4+9*((i/3+(j>0 ? 2 : 1)*t)%1))-8*tau*t+j) : 0) # branco; fino | elipse 0;0;1.2;0.16;-a*pi/180 # claro; cheio; luz 0.95 | var L;a>15 ? 0.6 : 0.25+0.1*a | seta 0;0;0;L*1.1 # ouro; grosso; nome sustentação | seta 0;0;0.25+0.004*a^2+0.6*s;0 # laranja; grosso | fala {a>15 ? "Passou do limite: o ar descola, a sustentação some. É o estol." : "Mais ângulo, mais sustentação e mais arrasto."}
? Um carro com $C\,A=0,7$ m² a 30 m/s. Qual o arrasto? ($\rho=1,2$)
- Aplique. :: \frac{1,2\cdot900\cdot0,7}{2}
* 378 N
! 0.5*1.2*30^2*0.7 = 378
`;
