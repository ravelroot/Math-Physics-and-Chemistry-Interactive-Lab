export default String.raw`
# Ondas e som | intermediario
> Energia que viaja sem levar matéria junto.

## O que é uma onda
Cada ponto só sobe e desce, mas a forma avança. O comprimento de onda é a distância entre duas cristas. A frequência conta quantas passam por segundo.
$ v=\lambda f
% x 0;12 | y -1.8;1.8 | eixos Posição;Altura | mover l;3;1;6;0.1;Comprimento de onda;m | mover f;0.5;0.1;1;0.05;Frequência;Hz | tempo t;0;20;20 | curva sin(tau*(x/l-f*t)) # azul; grosso | ponto 3;sin(tau*(3/l-f*t)) # ouro; grosso | seg 3;-1.3;3;1.3 # cinza; tracejado | seta 6;1.5;6+l;1.5 # laranja; nome um comprimento de onda | fala v = {l|1} × {f|2} = {l*f|2} m/s. O ponto amarelo só sobe e desce.
? Uma rádio FM transmite em 100 MHz. Qual o comprimento de onda?
- Luz a $3\cdot10^8$ m/s. :: \frac{3\cdot10^8}{10^8}
* 3 m
! 3e8/1e8 = 3

## Som: altura, intensidade e decibel
Som é uma onda de compressão no ar, a 340 m/s. Frequência alta é som agudo. A cada 10 decibéis, a intensidade é **10 vezes** maior.
$ \beta=10\log\frac{I}{I_0},\qquad I_0=10^{-12}\ \text{W/m}^2
% x 0;12 | y -1.2;2 | eixos nao | mover b;60;0;130;5;Nível sonoro;dB | tempo t;0;6.2832;1.2 | cada k;0;110 > seg k*0.11+0.045*(b/130)*2*sin(k*0.45-t);-0.9;k*0.11+0.045*(b/130)*2*sin(k*0.45-t);0.7 # azul; fino | texto 6;1.4;{b<10 ? "limite da audição" : b<35 ? "sussurro" : b<65 ? "conversa" : b<85 ? "aspirador de pó" : b<100 ? "moto acelerando" : b<115 ? "show de rock" : "turbina, dói"} # ouro; grosso | fala {b|0} dB têm intensidade 10 elevado a {b/10-12|1} W/m². {b>=85 ? "Acima de 85 dB, exposição longa danifica o ouvido." : ""}
? Uma máquina faz 80 dB. Quantos decibéis fazem duas iguais?
- Dobrar soma $10\log2$. :: 80+3
* 83 dB
! 80+10*log(2) = 83.01

## Ondas estacionárias e instrumentos
Numa corda presa, só cabem ondas com um número inteiro de meias ondas. São os **harmônicos**. A mistura deles é o timbre, o que diferencia um violão de uma flauta na mesma nota.
$ f_n=\frac{nv}{2L}
% x -0.4;6.6832 | y -1.7;1.7 | eixos nao | mover n;3;1;8;1;Harmônico | tempo t;0;6.2832;2 | curva sin(n*x/2)*cos(t*1);0;6.2832 # azul; grosso | curva sin(n*x/2);0;6.2832 # cinza; tracejado | curva -sin(n*x/2);0;6.2832 # cinza; tracejado | cada k;0;n > ponto k*tau/n;0 # ouro; grosso | fala Harmônico {n|0}: {n|0} meias ondas e {n+1|0} pontos parados. Se a corda solta soa em 110 Hz, este soa em {110*n|0} Hz.
? Uma corda de 0,65 m vibra em 330 Hz no modo fundamental. Qual a velocidade da onda nela?
- $\lambda=2L$. :: v=2\cdot0,65\cdot330
* 429 m/s
! 2*0.65*330 = 429

## Efeito Doppler
Quando a fonte vem na sua direção, as cristas chegam mais juntas e o som fica agudo. Depois que passa, fica grave. É assim com a ambulância, com o radar e com as galáxias.
$ f'=f\,\frac{v\pm v_o}{v\mp v_f}
% x -6;6 | y -3;3 | eq | eixos nao | mover m;0.5;0;1.6;0.05;Velocidade da fonte (vezes a do som) | tempo t;0;1;1 | var x0;1.5*m | cada k;0;9 > circ x0-(k+t)*0.55*m*1;0;(k+t)*0.55 # azul; fino | ponto x0;0 # ouro; grosso | seg x0;0;x0-6;6*tan(asin(min(1,1/max(1.001,m)))) # laranja; grosso; se m>1.02 | seg x0;0;x0-6;-6*tan(asin(min(1,1/max(1.001,m)))) # laranja; grosso; se m>1.02 | fala {m<0.03 ? "Parada: o som é igual para todos os lados." : m<0.97 ? "À frente as ondas se apertam e atrás se afastam." : m<1.03 ? "Na velocidade do som, as cristas se empilham: barreira do som." : "Supersônico: as ondas formam um cone, e quem está embaixo ouve um estrondo."} {m<0.97 ? "Uma nota de 440 Hz chega de frente com" : ""} {m<0.97 ? 440/(1-m) : ""|0} {m<0.97 ? "Hz." : ""}
? Uma ambulância a 30 m/s toca 700 Hz. Que frequência ouve quem está à frente? ($v=340$)
- Fonte se aproximando. :: 700\cdot\frac{340}{310}
* 768 Hz
! 700*340/310 = 767.7
`;
