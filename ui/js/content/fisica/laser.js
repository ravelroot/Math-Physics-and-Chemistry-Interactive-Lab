export default String.raw`
# Laser, holografia e óptica moderna | avancado
> Luz organizada.

## Como nasce um laser
Um fóton passa por um átomo excitado e sai com um irmão gêmeo: mesma cor, direção e passo. Entre dois espelhos vira avalanche.
$ \frac{N_2}{N_1}>1\ \text{(inversão de população)}
% x -5;5 | y -1.8;1.8 | eixos nao | mover p;0.7;0;1;0.01;Bombeamento | tempo t;0;1;1.4 | ret -4.4;0;0.3;2.6 # claro; cheio; nome espelho | ret 4.4;0;0.15;2.6 # claro; nome semi | ret 0;0;7.6;1.8 # azul; cheio; luz 0.15 | cada k;0;27 > ponto -3.6+(k%14)*0.55;k<14 ? 0.5 : -0.5 # cheio; cor (k*7)%28<28*p ? "ouro" : "escuro" | cada j;-1;1 > curva j*0.35+0.12*sin(6*x-tau*2*t);-4.2;p>0.5 ? 4.2 : -4.2+8*p # rosa; grosso; luz p>0.5 ? 1 : 0.3 | curva 0.1*sin(6*x-tau*2*t);4.5;5 # rosa; grosso; se p>0.5 | fala {p>0.5 ? "Mais átomos excitados (dourados) que parados: amplifica e o feixe sai." : "Menos da metade excitada: a luz é engolida."}
? Um laser de 632,8 nm e 1 mW. Quantos fótons por segundo?
- Energia de cada um: $3,14\cdot10^{-19}$ J. :: \frac{10^{-3}}{3,14\cdot10^{-19}}
* $3,2\cdot10^{15}$
! 1e-3/(6.626e-34*2.998e8/632.8e-9) = 3.186e15

## Foco e pulso
O feixe não fica fino para sempre: quanto mais apertado, mais rápido abre. Pulsos de femtossegundos filmam reações químicas.
$ w(z)=w_0\sqrt{1+\left(\frac{\lambda z}{\pi w_0^2}\right)^2}
% x -6;6 | y -2.4;2.4 | eixos nao | mover w;0.4;0.15;1;0.01;Cintura do feixe | curva w*sqrt(1+(0.25*x/w^2)^2) # rosa; grosso | curva -w*sqrt(1+(0.25*x/w^2)^2) # rosa; grosso | entre w*sqrt(1+(0.25*x/w^2)^2);-w*sqrt(1+(0.25*x/w^2)^2);-6;6 # rosa | seg 0;-w;0;w # ouro; grosso | fala Cintura {w|2}. {w<0.3 ? "Muito focado: abre depressa. Corta aço, mas só no foco." : "Largo: anda longe sem abrir."}
? Dobrar a cintura muda o ângulo de abertura para quanto?
- $\theta=\frac{\lambda}{\pi w_0}$. :: \frac12
* Metade

## Holografia e interferometria
Um **holograma** guarda a fase da luz e devolve a imagem em 3D. O interferômetro mede distâncias menores que um átomo: foi assim que se ouviu ondas gravitacionais.
$ I=I_0\cos^2\left(\frac{2\pi\,\Delta L}{\lambda}\right)
% x -3;3 | y -2.2;2.2 | eq | eixos nao | mover d;0.25;0;1;0.005;Deslocamento do espelho (em comprimentos de onda) | seg -2.6;0;1.8+d*0.3;0 # rosa; grosso | seg 0;0;0;1.8 # rosa; grosso | seg 0;0;0;-1.6 # rosa; grosso; luz cos(2*pi*d)^2 | seg -0.3;-0.3;0.3;0.3 # azul; grosso | seg 1.8+d*0.3;-0.4;1.8+d*0.3;0.4 # claro; grosso | seg -0.4;1.8;0.4;1.8 # claro; grosso | circ 0;-1.85;0.3 # ouro; cheio; luz 0.05+0.95*cos(2*pi*d)^2 | texto -2.3;0.35;laser # rosa | texto 1;-1.85;{100*cos(2*pi*d)^2|0}% # ouro; grosso | fala Mover o espelho {d*633|0} nm (luz de 633 nm) muda o brilho no detector. Um quarto de onda apaga tudo.
? Quantas franjas passam se o espelho anda 1 mm com luz de 500 nm?
- Uma a cada meia onda. :: \frac{10^{-3}}{250\cdot10^{-9}}
* 4.000
! 1e-3/250e-9 = 4000
`;
