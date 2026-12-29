export default String.raw`
# Circuitos elétricos | intermediario
> Cargas em movimento: da tomada ao celular.

## Corrente, tensão e lei de Ohm
Tensão empurra, resistência dificulta, corrente é o que passa. Como água num cano: altura, estreitamento e vazão.
$ U=Ri,\qquad i=\frac{\Delta q}{\Delta t},\qquad R=\rho\frac LA
% x 0;26 | y 0;6.4 | eixos Tensão (V);Corrente (A) | mover R;6;2;20;0.5;Resistência;Ω | mover U;12;0;25;0.5;Tensão;V | curva x/R;0;26 # azul | ponto U;min(6.3,U/R) # ouro; grosso; nome {U/R|2} A | ret U/2;U/R/2;U;U/R # laranja; cheio; luz 0.18 | fala {U|1} V em {R|1} Ω passam {U/R|2} A. A potência é a área: {U^2/R|1} W.
? Um chuveiro de 220 V tem resistência de 11 Ω. Qual a corrente?
- Ohm. :: \frac{220}{11}
* 20 A
! 220/11 = 20

## Associação de resistores
Em **série** só há um caminho: a corrente é a mesma e as resistências se somam. Em **paralelo** há vários: a tensão é a mesma e a resistência total diminui.
$ R_s=R_1+R_2,\qquad\frac1{R_p}=\frac1{R_1}+\frac1{R_2}
%= circuito | serie
? Resistores de 6 Ω e 3 Ω em paralelo, com mais 4 Ω em série, ligados a 12 V. Qual a corrente total?
- Paralelo. :: \frac{18}{9}=2\ \Omega
- Total. :: i=\frac{12}{6}
* 2 A
! 12/(6*3/9+4) = 2

## Potência e consumo
A conta de luz cobra energia: potência vezes tempo. Um quilowatt-hora é usar 1.000 W durante uma hora.
$ P=Ui=Ri^2=\frac{U^2}{R},\qquad E=P\,\Delta t
% x 0;65 | y 0;190 | eixos Minutos por dia;Consumo no mês (kWh) | mover P;5500;60;5500;20;Potência;W | mover m;30;0;60;1;Uso por dia;min | curva P/1000*x/60*30;0;65 # azul | ponto m;P/1000*m/60*30 # ouro; grosso; nome {P/1000*m/60*30|1} kWh | fala {P|0} W por {m|0} minutos ao dia gastam {P/1000*m/60*30|1} kWh por mês. {P>4000 ? "É um chuveiro." : P>900 ? "É um ferro ou micro-ondas." : P<110 ? "É uma lâmpada antiga ou um ventilador." : "É uma TV ou geladeira."}
= Conta de energia | in P;5500;0;100000;Potência;W | in h;0.5;0;24;Horas por dia;h | in t;0.9;0;10;Preço do kWh;reais | out Consumo em 30 dias ; P/1000*h*30 ; kWh ; 2 | out Custo ; P/1000*h*30*t ; reais ; 2 | out Corrente em 127 V ; P/127 ; A ; 1 | out Corrente em 220 V ; P/220 ; A ; 1
? Um chuveiro de 5.500 W fica ligado 30 min por dia. Quanto consome em 30 dias?
- Energia. :: 5,5\cdot0,5\cdot30
* 82,5 kWh
! 5.5*0.5*30 = 82.5

## Leis de Kirchhoff
Nos **nós**, a corrente que entra é a que sai. Nas **malhas**, a soma das tensões na volta completa é zero. Com as duas resolve-se qualquer circuito.
$ \sum i_{\text{entra}}=\sum i_{\text{sai}},\qquad\sum U=0
% x -0.5;12 | y -1;13.6 | eixos nao | mover R;4;1;12;0.5;Resistor do meio;Ω | tempo t;0;1;5 | var i;12/(2+R+3) | var u1;2*i | var u2;R*i | var u3;3*i | seg 0;0;0;12 # verde; grosso | seg 0;12;3;12 # claro; grosso | seg 3;12;4;12-u1 # laranja; grosso; nome 2 Ω | seg 4;12-u1;6;12-u1 # claro; grosso | seg 6;12-u1;7;12-u1-u2 # rosa; grosso; nome {R|1} Ω | seg 7;12-u1-u2;9;12-u1-u2 # claro; grosso | seg 9;u3;10;0 # azul; grosso; nome 3 Ω | seg 0;0;10;0 # cinza | var s;t*10 | ponto s;s<3 ? 12 : s<4 ? 12-u1*(s-3) : s<6 ? 12-u1 : s<7 ? 12-u1-u2*(s-6) : s<9 ? u3 : u3*(10-s) # ouro; grosso | texto 0.4;12.9;bateria 12 V # verde | fala A bateria ergue a carga 12 V. Os resistores descem {u1|2} + {u2|2} + {u3|2} = 12 V. Corrente {i|2} A.
? Entram 5 A num nó e saem 2 A por um ramo. Quanto sai pelo outro?
- Lei dos nós. :: 5=2+i
* 3 A
! 5-2 = 3

## Corrente alternada
A tomada inverte o sentido 60 vezes por segundo. O valor de 127 V é o **eficaz**: o que uma corrente contínua faria de calor. O pico chega a 180 V.
$ U(t)=U_0\operatorname{sen}(2\pi ft),\qquad U_{ef}=\frac{U_0}{\sqrt2}
% x 0;50 | y -360;360 | eixos Tempo (ms);Tensão (V) | mover U;127;100;240;1;Tensão eficaz;V | mover f;60;50;60;10;Frequência;Hz | tempo t;0;50;6 | curva U*sqrt(2)*sin(tau*f*x/1000) # azul; grosso | horiz U # ouro; tracejado; nome eficaz {U|0} V | horiz U*sqrt(2) # laranja; tracejado; nome pico {U*sqrt(2)|0} V | ponto t;U*sqrt(2)*sin(tau*f*t/1000) # rosa; grosso | fala Um ciclo dura {1000/f|1} ms. O pico é {U*sqrt(2)|0} V.
? Qual o pico de uma rede de 220 V?
- Multiplique por $\sqrt2$. :: 220\cdot1,414
* 311 V
! 220*sqrt(2) = 311.1
`;
