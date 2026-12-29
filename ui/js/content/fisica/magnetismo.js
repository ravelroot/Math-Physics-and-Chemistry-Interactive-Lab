export default String.raw`
# Magnetismo e indução | intermediario
> Corrente cria ímã, ímã em movimento cria corrente. Disso vivem motores e usinas.

## Campo magnético
As linhas saem do norte e entram no sul do ímã, sempre fechadas. Não existe polo sozinho: corte um ímã e surgem dois.
Todo fio com corrente cria campo em volta dele.
$ B=\frac{\mu_0i}{2\pi d}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | mover i;5;-10;10;0.5;Corrente no fio;A | tempo t;0;1;9 | campo -i*y/(x^2+y^2+0.05);i*x/(x^2+y^2+0.05) # azul | circ 0;0;0.35 # ouro; cheio | texto 0;-0.12;{i>0 ? "•" : i<0 ? "×" : ""} # branco; grosso | cada k;1;3 > circ 0;0;k*0.75 # cinza; fino | cada k;1;3 > cada j;0;2 > ponto 0.75*k*cos(tau*(j/3+t*sign(i)*6/k));0.75*k*sin(tau*(j/3+t*sign(i)*6/k)) # ouro; luz 0.25+0.075*abs(i); se i!=0 | fala {i>0 ? "Corrente saindo da tela: o campo gira no sentido anti-horário." : i<0 ? "Corrente entrando na tela: o campo gira no sentido horário." : "Sem corrente, sem campo."} A 2 cm: {abs(i)*2e-7/0.02*1e6|1} µT.
? Qual o campo a 5 cm de um fio com 10 A?
- Aplique. :: \frac{2\cdot10^{-7}\cdot10}{0,05}
* 40 µT
! 2e-7*10/0.05*1e6 = 40

## Força magnética
O campo empurra cargas em movimento de lado, sempre em ângulo reto com a velocidade. Por isso ele não acelera, só entorta: a carga anda em círculo.
$ F=qvB\operatorname{sen}\theta,\qquad r=\frac{mv}{qB}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | mover B;1;0.4;2;0.05;Campo magnético;T | mover v;1.2;0.5;2;0.05;Velocidade | tempo t;0;6.2832;4 | cada i;-4;4 > cada j;-2;2 > texto i*1.1;j*1-0.1;× # escuro | var r;v/B | circ 0;0;min(2.3,r) # cinza | ponto min(2.3,r)*cos(t);min(2.3,r)*sin(t) # laranja; grosso | seta min(2.3,r)*cos(t);min(2.3,r)*sin(t);min(2.3,r)*cos(t)-0.9*sin(t);min(2.3,r)*sin(t)+0.9*cos(t) # azul; grosso; nome v | seta min(2.3,r)*cos(t);min(2.3,r)*sin(t);min(2.3,r)*cos(t)*(1-0.7/min(2.3,r));min(2.3,r)*sin(t)*(1-0.7/min(2.3,r)) # ouro; grosso; nome F | fala Mais campo, círculo menor. Mais velocidade, círculo maior. O tempo de cada volta não depende da velocidade.
? Um próton a $2\cdot10^6$ m/s entra em 0,5 T. Qual o raio? ($m=1,67\cdot10^{-27}$, $q=1,6\cdot10^{-19}$)
- Aplique. :: \frac{1,67\cdot10^{-27}\cdot2\cdot10^6}{1,6\cdot10^{-19}\cdot0,5}
* 4,2 cm
! 1.67e-27*2e6/(1.6e-19*0.5) = 0.0418

## Indução: Faraday e Lenz
Quando o fluxo magnético numa espira **muda**, aparece tensão. E a corrente induzida sempre tenta impedir a mudança.
~ Usinas, carregadores sem fio, fogões de indução e captadores de guitarra são a mesma ideia.
$ \varepsilon=-N\frac{\Delta\Phi}{\Delta t},\qquad\Phi=BA\cos\theta
% x -6;6 | y -2;2.6 | eq | eixos nao | tempo t;0;6.2832;4 | mover N;50;10;200;10;Espiras | var x;-1.2+2.6*cos(t) | var e;sin(t)*exp(-((x-0.9)^2)/1.8)*sign(x-0.9)*-1 | cada k;0;6 > elipse 0.3+k*0.35;0;0.18;0.9 # laranja | ret x-0.55;0;1.1;0.5 # azul; cheio; nome S | ret x+0.55;0;1.1;0.5 # rosa; cheio; nome N | arco 4.6;0.6;0.7;0;pi # claro | seta 4.6;0.6;4.6+0.62*sin(e*N/110);0.6+0.62*cos(e*N/110) # ouro; grosso | fala O ponteiro só mexe quando o ímã se move. Entrando, vai para um lado. Saindo, para o outro. Mais espiras, mais tensão.
? O fluxo em 200 espiras cai de 0,05 Wb a zero em 0,1 s. Qual a tensão?
- Faraday. :: 200\cdot\frac{0,05}{0,1}
* 100 V
! 200*0.05/0.1 = 100

## Transformadores
Duas bobinas no mesmo núcleo de ferro: a razão de espiras é a razão das tensões. Sobe-se a tensão para transportar energia com pouca corrente e pouca perda.
$ \frac{U_1}{U_2}=\frac{N_1}{N_2}=\frac{i_2}{i_1}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | mover a;8;2;14;1;Espiras do primário (x100) | mover b;4;2;14;1;Espiras do secundário (x100) | tempo t;0;6.2832;3 | ret 0;0;5;3.6 # cinza; cheio | ret 0;0;2.6;1.8 # preto; cheio; luz 0.9 | cada k;0;a-1 > seg -2.7;-1.1+k*2.2/a;-1.1;-1+k*2.2/a # laranja; grosso | cada k;0;b-1 > seg 1.1;-1.1+k*2.2/b;2.7;-1+k*2.2/b # azul; grosso | texto -3.9;0.1;{127*1|0} V # laranja; grosso | texto 3.9;0.1;{127*b/a|1} V # azul; grosso | seta -0.6*sin(t);1.35;0.6*sin(t);1.35 # ouro; grosso | fala {100*a|0} espiras para {100*b|0}: 127 V viram {127*b/a|1} V. {b<a ? "Abaixador, como o do carregador." : b>a ? "Elevador, como o da usina." : "Isolador."} Só funciona com corrente alternada.
? Um transformador leva 13.800 V a 220 V. Com 3.450 espiras no primário, quantas no secundário?
- Proporção. :: 3450\cdot\frac{220}{13.800}
* 55 espiras
! 3450*220/13800 = 55
`;
