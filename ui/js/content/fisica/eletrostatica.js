export default String.raw`
# Eletrostática | intermediario
> Cargas paradas: atraem, repelem e enchem o espaço de campo.

## Carga e lei de Coulomb
Cargas iguais se repelem, diferentes se atraem. A força tem a mesma forma da gravidade, mas é imensamente mais forte.
$ F=k\,\frac{|q_1q_2|}{d^2},\qquad k=9\cdot10^9
% x -5;5 | y -1.6;1.8 | eq | eixos nao | mover d;3;1;7;0.1;Distância;cm | escolha s;1;Cargas;1=Opostas,-1=Iguais | var F;9e9*2e-6*2e-6/(d/100)^2 | var l;min(1.6,8/d^2) | circ -d/2;0;0.35 # laranja; cheio; nome + | circ d/2;0;0.35 # azul; cheio; se s==1; nome − | circ d/2;0;0.35 # laranja; cheio; se s==-1; nome + | seta -d/2+0.4*s;0;-d/2+(0.4+min(l,d/2-0.45)*(s>0 ? 1 : 1))*s;0 # ouro; grosso | seta d/2-0.4*s;0;d/2-(0.4+min(l,d/2-0.45))*s;0 # ouro; grosso | fala Duas cargas de 2 µC a {d|1} cm: {F|1} N. {s>0 ? "Atração." : "Repulsão."} No dobro da distância, um quarto da força.
? Qual a força entre cargas de 3 µC e 5 µC a 30 cm no vácuo?
- Coulomb. :: 9\cdot10^9\cdot\frac{15\cdot10^{-12}}{0,09}
* 1,5 N
! 9e9*15e-12/0.09 = 1.5

## Campo elétrico
O campo diz a força que cada ponto do espaço faria numa carga de teste. As linhas saem das positivas e entram nas negativas. Onde estão juntas, o campo é forte.
$ \vec E=\frac{\vec F}{q},\qquad E=\frac{kQ}{d^2}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | mover q;-1;-2;2;0.1;Carga da direita | campo (x+1.5)/((x+1.5)^2+y^2+0.05)^1.5+q*(x-1.5)/((x-1.5)^2+y^2+0.05)^1.5;y/((x+1.5)^2+y^2+0.05)^1.5+q*y/((x-1.5)^2+y^2+0.05)^1.5 # azul | circ -1.5;0;0.3 # laranja; cheio; nome + | circ 1.5;0;0.12+0.12*sqrt(abs(q)) # laranja; cheio; se q>0.05 | circ 1.5;0;0.12+0.12*sqrt(abs(q)) # rosa; cheio; se q<-0.05 | fala {q<-0.05 ? "Dipolo: as linhas saem de uma e entram na outra." : q>0.05 ? "Cargas iguais: entre elas há um ponto em que o campo se anula." : "Uma carga só: o campo é radial."}
? Qual o campo a 2 m de uma carga de 8 nC?
- Aplique. :: \frac{9\cdot10^9\cdot8\cdot10^{-9}}{4}
* 18 N/C
! 9e9*8e-9/4 = 18

## Potencial e energia
Potencial é a altura de um relevo elétrico. Cargas positivas descem a ladeira. Um volt é um joule por coulomb.
$ V=\frac{kQ}{d},\qquad W=q\,(V_A-V_B),\qquad E=\frac{V}{d}
%% alcance 9 | cam 0.9;0.5 | mover q;-1;-1.5;1.5;0.1;Carga da direita | graf clamp(0.7/hypot(x+1.1,y,0.28)+0.7*q/hypot(x-1.1,y,0.28),-2.4,2.4);-2.8;2.8;-2.2;2.2;50 | fala Cada carga positiva é um pico e cada negativa é um poço. O campo aponta ladeira abaixo.
? Que trabalho move 2 mC entre pontos com 12 V de diferença?
- Aplique. :: 0,002\cdot12
* 24 mJ
! 0.002*12 = 0.024

## Capacitores
Duas placas próximas guardam cargas opostas e energia. Placas maiores e mais juntas guardam mais. Carregam devagar através de um resistor e soltam tudo num instante, como no flash.
$ C=\frac QV=\varepsilon\frac Ad,\qquad E=\frac{CV^2}{2}
% x 0;6 | y 0;13 | eixos Tempo (s);Tensão (V) | mover R;10;2;30;1;Resistência;kΩ | mover C;100;20;300;10;Capacitância;µF | var T;R*C/1000 | curva 12*(1-exp(-x/T));0;6 # azul; nome carga | curva 12*exp(-x/T);0;6 # laranja; nome descarga | vert T # ouro; tracejado; nome RC = {T|2} s | horiz 12 # cinza; tracejado | fala Em um tempo RC, {T|2} s, chega a 63%. Em cinco, está cheio. Energia guardada: {C*1e-6*144/2*1000|1} mJ.
? Um capacitor de 470 µF está a 200 V. Quanta energia guarda?
- Aplique. :: \frac{470\cdot10^{-6}\cdot40.000}{2}
* 9,4 J
! 470e-6*200^2/2 = 9.4
`;
