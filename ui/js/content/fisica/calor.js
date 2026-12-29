export default String.raw`
# Temperatura e calor | intermediario
> Temperatura é agitação. Calor é energia que passa do mais quente para o mais frio.

## Escalas e dilatação
No zero absoluto, −273,15 °C, a agitação chega ao mínimo. Ao esquentar, as partículas vibram mais e se afastam: o corpo cresce. Por isso trilhos e pontes têm folgas.
$ T_K=T_C+273,15,\qquad T_F=1,8\,T_C+32
$ \Delta L=\alpha L_0\,\Delta T
% x -1;13 | y -1;3.4 | eixos nao | tempo t;0;6.2832;1.2 | mover T;60;-40;300;5;Temperatura;°C | var A;0.02+0.0009*(T+60) | cada i;0;8 > cada j;0;2 > ponto 1+i*(1.1+0.0006*(T-20))+A*sin(t*6+i*2.1+j);0.6+j*0.95+A*cos(t*5+j*1.7+i) # laranja; grosso | seg 1;-0.5;1+8*(1.1+0.0006*(T-20));-0.5 # ouro; grosso | seg 9.8;-0.8;9.8;3 # cinza; tracejado | fala A {T|0} °C ({T+273.15|0} K, {1.8*T+32|0} °F), um trilho de aço de 100 m muda {1.2*(T-20)|1} mm em relação a 20 °C. Na figura o efeito está exagerado.
? Uma ponte de aço de 500 m vai de 5 °C a 45 °C. Quanto cresce? ($\alpha=1,2\cdot10^{-5}$)
- Aplique. :: 1,2\cdot10^{-5}\cdot500\cdot40
* 24 cm
! 1.2e-5*500*40 = 0.24

## Calor sensível e calor latente
Aquecer muda a temperatura. Derreter e ferver **não**: a energia vai toda para separar as partículas. São os patamares do gráfico.
$ Q=mc\,\Delta T,\qquad Q=mL
% x 0;760 | y -30;135 | eixos Calor recebido por 1 g de gelo (cal);Temperatura (°C) | mover q;60;0;745;1;Calor recebido;cal | var T;q<10 ? -20+2*q : q<90 ? 0 : q<190 ? q-90 : q<730 ? 100 : 100+(q-730)*2 | curva x<10 ? -20+2*x : x<90 ? 0 : x<190 ? x-90 : x<730 ? 100 : 100+(x-730)*2;0;760 # azul | ponto q;T # ouro; grosso; nome {T|0} °C | fala {q<10 ? "Gelo esquentando." : q<90 ? "Derretendo: a temperatura fica em 0 °C." : q<190 ? "Água esquentando." : q<730 ? "Fervendo: a temperatura fica em 100 °C. É o trecho que mais gasta energia." : "Vapor esquentando."}
? Quanto calor transforma 100 g de gelo a 0 °C em água a 20 °C?
- Derreter. :: 100\cdot80=8000
- Aquecer. :: 100\cdot1\cdot20=2000
* 10.000 cal, ou 41,8 kJ
! 100*80+100*20 = 10000

## Trocas de calor
Num recipiente isolado, o que um perde o outro ganha. A temperatura final fica entre as duas, mais perto de quem tem mais massa e calor específico.
$ m_1c_1(T_f-T_1)+m_2c_2(T_f-T_2)=0
% x 0;10 | y 0;100 | eixos Tempo;Temperatura (°C) | mover m1;200;50;500;10;Água quente a 90 °C;g | mover m2;300;50;500;10;Água fria a 20 °C;g | var Tf;(90*m1+20*m2)/(m1+m2) | curva Tf+(90-Tf)*exp(-x*0.7);0;10 # laranja; nome quente | curva Tf-(Tf-20)*exp(-x*0.7);0;10 # azul; nome fria | horiz Tf # ouro; tracejado; nome {Tf|1} °C | fala {m1|0} g a 90 °C com {m2|0} g a 20 °C terminam em {Tf|1} °C.
? Um bloco de 500 g de alumínio (0,22 cal/g°C) a 100 °C cai em 1.000 g de água a 20 °C. Qual a temperatura final?
- Equilíbrio. :: 110(T-100)+1000(T-20)=0
* 27,9 °C
! (110*100+1000*20)/1110 = 27.93

## Condução, convecção e radiação
O calor passa de vizinho para vizinho (condução), carregado pelo fluido que sobe (convecção) ou por ondas, até no vácuo (radiação). A radiação cresce com a **quarta potência** da temperatura.
$ \Phi=\frac{kA\,\Delta T}{L},\qquad P=\varepsilon\sigma AT^4
% x 0;10 | y -8;34 | eixos Posição na parede;Temperatura (°C) | mover L;4;1;8;0.5;Espessura do isolante;cm | mover k;0.04;0.02;0.8;0.02;Condutividade;W/m·K | ret 1+L/2;13;L;42 # laranja; cheio; luz 0.25 | seg 0;24;1;24 # azul | seg 1;24;1+L;-2 # azul; grosso | seg 1+L;-2;10;-2 # azul | cada i;0;3 > seta 1.1;3+i*5.5;1+L-0.1;3+i*5.5 # ouro; fino | texto 1+L/2;30;{k*26/(L/100)|1} W por m² # ouro; grosso | fala Dobrar a espessura corta a perda pela metade. {k<0.06 ? "Lã de vidro e isopor." : k<0.25 ? "Madeira." : "Tijolo e concreto."}
? Uma janela de vidro ($k=0,8$) de 2 m² e 4 mm separa 25 °C de 15 °C nas faces. Qual o fluxo?
- Aplique. :: \frac{0,8\cdot2\cdot10}{0,004}
* 4.000 W
! 0.8*2*10/0.004 = 4000
`;
