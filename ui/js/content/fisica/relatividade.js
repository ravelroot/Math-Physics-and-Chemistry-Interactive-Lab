export default String.raw`
# Relatividade | avancado
> O tempo não é igual para todos. A luz é.

## Dilatação do tempo e contração do espaço
A velocidade da luz é a mesma para qualquer observador. Para isso ser verdade, o relógio em movimento anda mais devagar e a régua em movimento encolhe.
~ O GPS corrige 38 microssegundos por dia. Sem isso erraria quilômetros.
$ \gamma=\frac{1}{\sqrt{1-v^2/c^2}},\qquad\Delta t=\gamma\,\Delta t_0,\qquad L=\frac{L_0}\gamma
% x 0;1.02 | y 0;9 | eixos Velocidade (vezes a da luz);Fator γ | mover v;0.87;0;0.993;0.001;Velocidade (vezes c) | curva 1/sqrt(1-min(0.99999,x^2));0;0.999 # azul; grosso | vert 1 # rosa; tracejado; nome c | ponto v;1/sqrt(1-v^2) # ouro; grosso; nome γ = {1/sqrt(1-v^2)|2} | fala Numa nave a {100*v|1}% da luz, 1 ano a bordo são {1/sqrt(1-v^2)|2} anos na Terra. Uma nave de 100 m parece ter {100*sqrt(1-v^2)|1} m.
= Relatividade restrita | in v;0.8;0;0.99999999;Velocidade em frações de c | in t;10;0;1000000;Tempo a bordo;anos | in L;100;0;1000000000;Comprimento em repouso;m | out Fator γ ; 1/sqrt(1-v^2) ;; 4 | out Tempo na Terra ; t/sqrt(1-v^2) ; anos ; 3 | out Comprimento visto da Terra ; L*sqrt(1-v^2) ; m ; 3
? Uma nave a $0,6c$ viaja 8 anos no relógio de bordo. Quanto passou na Terra?
- $\gamma=\frac{1}{\sqrt{1-0,36}}=1,25$. :: 8\cdot1,25
* 10 anos
! 8/sqrt(1-0.36) = 10

## Espaço-tempo e simultaneidade
Dois eventos ao mesmo tempo para você podem não ser para quem passa. O que todos concordam é o **intervalo**. No diagrama, a luz anda sempre a 45°.
$ s^2=(c\Delta t)^2-\Delta x^2
$ x'=\gamma(x-vt),\quad t'=\gamma\left(t-\frac{vx}{c^2}\right)
% x -5;5 | y -1;4.4 | eq | eixos Espaço;Tempo | mover v;0.4;-0.9;0.9;0.02;Velocidade do outro observador (vezes c) | curva abs(x) # ouro; tracejado; nome luz | seg -4*v;-4;4.4*v;4.4 # azul; grosso; nome tempo dele | curva v*x # laranja; nome agora dele | var g;1/sqrt(1-v^2) | ponto 1.5;2 # rosa; grosso | ponto -1.5;2 # rosa; grosso | seg -5;2;5;2 # cinza; tracejado | fala Para quem está parado, os dois eventos são simultâneos. Para o outro, o da direita ocorre em t' = {g*(2-v*1.5)|2} e o da esquerda em {g*(2+v*1.5)|2}.
? Dois eventos têm $c\Delta t=5$ e $\Delta x=3$. Qual o intervalo próprio?
- Calcule. :: \sqrt{25-9}
* 4
! sqrt(25-9) = 4

## Massa e energia
Massa é energia parada. Um grama tem a energia de 21 mil toneladas de TNT. No Sol, 4 milhões de toneladas viram luz a cada segundo.
$ E=mc^2,\qquad E^2=(pc)^2+(mc^2)^2
% x 0;1.02 | y 0;5 | eixos Velocidade (vezes c);Energia cinética (vezes mc²) | mover v;0.7;0;0.98;0.005;Velocidade (vezes c) | curva x^2/2 # cinza; tracejado; nome Newton | curva 1/sqrt(1-min(0.9999,x^2))-1;0;0.999 # laranja; grosso; nome Einstein | ponto v;1/sqrt(1-v^2)-1 # ouro; grosso; nome {1/sqrt(1-v^2)-1|3} | fala A {100*v|1}% da luz, Newton prevê {v^2/2|3} e o valor certo é {1/sqrt(1-v^2)-1|3}. Chegar à velocidade da luz pediria energia infinita.
? Quanta energia há em 1 g de massa?
- $E=mc^2$. :: 10^{-3}\cdot9\cdot10^{16}
* $9\cdot10^{13}$ J, ou 25 milhões de kWh
! 1e-3*9e16/3.6e6 = 2.5e7

## Relatividade geral
A gravidade não é uma força, é a curvatura do espaço-tempo. A massa curva o espaço, e o espaço diz à massa como andar. Prevê buracos negros, lentes e ondas gravitacionais.
$ G_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu},\qquad r_s=\frac{2GM}{c^2}
%% alcance 9 | cam 0.8;0.42 | mover M;1.2;0.1;2.4;0.05;Massa no centro | tempo t;0;6.2832;5 | graf -1.4*M/sqrt(x^2+y^2+0.35);-3;3;-3;3;44 # azul; luz 0.8 | bola 0;0;-1.4*M/sqrt(0.35)+0.35;0.36 # ouro | bola 2*cos(t);2*sin(t);-1.4*M/sqrt(4.35)+0.13;0.13 # laranja | curva 2*cos(u);2*sin(u);-1.4*M/sqrt(4.35)+0.03;0;tau # laranja | fala Mais massa, poço mais fundo. A bolinha não é puxada por um fio: segue o caminho mais reto possível numa superfície curva.
? Qual o raio de Schwarzschild do Sol? ($GM=1,327\cdot10^{20}$)
- Aplique. :: \frac{2\cdot1,327\cdot10^{20}}{9\cdot10^{16}}
* 2,95 km
! 2*1.327e20/(2.998e8)^2/1000 = 2.953
`;
