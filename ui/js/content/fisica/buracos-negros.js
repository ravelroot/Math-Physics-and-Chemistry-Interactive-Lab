export default String.raw`
# Buracos negros, ondas e o universo escuro | avancado
> Onde o tempo para e o que falta entender.

## Buracos negros
Aperte massa demais num lugar pequeno e nem a luz sai. Na borda, o **horizonte**, o tempo para de vez para quem olha de longe.
$ r_s=\frac{2GM}{c^2},\qquad t'=t\sqrt{1-\frac{r_s}{r}}
% x 1;10 | y 0;1.1 | eixos Distância (raios do buraco negro);Ritmo do relógio | mover r;2;1.001;9.5;0.01;Onde você está | curva sqrt(max(0,1-1/x));1;10 # azul; grosso | vert 1.5 # laranja; tracejado; nome luz em órbita | vert 3 # cinza; tracejado; nome última órbita segura | ponto r;sqrt(max(0,1-1/r)) # ouro; grosso; nome {sqrt(max(0,1-1/r))|3} | fala 1 hora sua são {1/sqrt(max(1e-9,1-1/r))|2} horas longe dali. {r<1.5 ? "Aqui nem a luz consegue dar a volta sem cair." : ""}
? Qual o raio de um buraco negro de 10 massas solares? (Sol: 2,95 km)
- Proporcional à massa. :: 10\cdot2,95
* 29,5 km
! 10*2.95 = 29.5

## Lente gravitacional
A massa entorta a luz. Uma galáxia na frente de outra faz arcos, anéis e imagens duplas: um telescópio de graça.
$ \theta_E=\sqrt{\frac{4GM}{c^2}\frac{D_{LS}}{D_LD_S}}
% x -4;4 | y -2.4;2.4 | eq | eixos nao | puxe b;0.8;c;0 | mover e;1.1;0.5;1.6;0.02;Massa da lente | tempo t;0;6.2832;5 | var X;b*cos(t)+0.0 | var Y;c+0.35*sin(t) | circ 0;0;e # escuro; tracejado | param (hypot(X+0.18*cos(u),Y+0.18*sin(u))+sqrt((X+0.18*cos(u))^2+(Y+0.18*sin(u))^2+4*e^2))/2*(X+0.18*cos(u))/max(0.001,hypot(X+0.18*cos(u),Y+0.18*sin(u)));(hypot(X+0.18*cos(u),Y+0.18*sin(u))+sqrt((X+0.18*cos(u))^2+(Y+0.18*sin(u))^2+4*e^2))/2*(Y+0.18*sin(u))/max(0.001,hypot(X+0.18*cos(u),Y+0.18*sin(u)));0;tau # azul; grosso | param (hypot(X+0.18*cos(u),Y+0.18*sin(u))-sqrt((X+0.18*cos(u))^2+(Y+0.18*sin(u))^2+4*e^2))/2*(X+0.18*cos(u))/max(0.001,hypot(X+0.18*cos(u),Y+0.18*sin(u)));(hypot(X+0.18*cos(u),Y+0.18*sin(u))-sqrt((X+0.18*cos(u))^2+(Y+0.18*sin(u))^2+4*e^2))/2*(Y+0.18*sin(u))/max(0.001,hypot(X+0.18*cos(u),Y+0.18*sin(u)));0;tau # azul; grosso | circ X;Y;0.18 # cinza; tracejado | ponto 0;0 # laranja; grosso; nome lente | fala O tracejado cinza é onde a galáxia está. Os azuis são as imagens que vemos. {hypot(X,Y)<0.25 ? "Alinhou: vira um anel de Einstein." : ""}
? Quadruplicar a massa muda o anel em quanto?
- Raiz da massa. :: \sqrt4
* Dobra
! sqrt(4) = 2

## Ondas gravitacionais
Dois buracos negros girando sacodem o espaço. Em 2015 um detector sentiu uma variação mil vezes menor que um próton. O som é um "piu" que sobe.
$ h=\frac{\Delta L}{L}\sim10^{-21}
% x 0;1 | y -1.3;1.3 | eixos Tempo;Deformação | mover m;30;10;60;1;Massas (sóis) | tempo t;0;1;4 | curva x<0.9 ? 0.28*(1.02-x)^-0.25*(x<0.9 ? 1 : 0)*sin(-(1450/m)*(0.92-x)^0.625*2.2) : 0.9*exp(-(x-0.9)*60)*sin((x-0.9)*300+1);0;t+0.001 # azul | vert 0.9 # ouro; tracejado; nome fusão | fala {t<0.85 ? "Giram cada vez mais perto e mais rápido." : t<0.93 ? "Fundiram." : "O buraco novo se acomoda."} Massas maiores: som mais grave e mais curto.
? Num braço de 4 km, $h=10^{-21}$. Qual a variação?
- Multiplique. :: 4.000\cdot10^{-21}
* $4\cdot10^{-18}$ m
! 4000*1e-21 = 4e-18

## Matéria escura e energia escura
As estrelas da borda das galáxias giram rápido demais: falta massa que não vemos. E o universo acelera. O que conhecemos é só **5%** de tudo.
$ v(r)=\sqrt{\frac{GM(<r)}{r}}
% x 0.3;20 | y 0;320 | eixos Distância do centro (mil parsecs);Velocidade (km/s) | mover h;1;0;1.6;0.02;Matéria escura | curva sqrt(80000*(1-exp(-x/2.2)*(1+x/2.2))*2.2/x) # laranja; nome só o que se vê | curva sqrt(80000*(1-exp(-x/2.2)*(1+x/2.2))*2.2/x+h*40000*(1-atan(x/3)/(x/3))) # azul; grosso; nome total | cada k;1;9 > ponto 2*k;sqrt(80000*(1-exp(-2*k/2.2)*(1+2*k/2.2))*2.2/(2*k)+40000*(1-atan(2*k/3)/(2*k/3)))+5*sin(k*5) # ouro; grosso | fala {abs(h-1)<0.12 ? "Com o halo escuro, a curva passa pelas medidas." : h<0.3 ? "Sem matéria escura, as estrelas de fora deveriam ser lentas." : "Ajuste até passar pelos pontos."}
? O universo tem 5% de matéria comum e 27% de matéria escura. Quanto sobra de energia escura?
- Complete. :: 100-5-27
* 68%
! 100-5-27 = 68
`;
